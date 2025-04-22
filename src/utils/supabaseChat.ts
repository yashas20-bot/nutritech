
import { supabase } from "@/lib/supabase";
import { containsRecommendation } from "./chatHelpers";
import { Message, SensorData } from "@/types/chat";

export async function sendSupabaseMessage({
  inputMessage,
  selectedImage,
  sensorData,
}: {
  inputMessage: string;
  selectedImage: string | null;
  sensorData: SensorData | null;
}) {
  const { data: response, error: supabaseError } = await supabase.functions.invoke("chat", {
    body: { 
      message: inputMessage.trim() || "Please analyze this crop image",
      imageUrl: selectedImage,
      sensorData
    },
  });

  if (supabaseError) {
    throw new Error(`Failed to connect to the Edge Function: ${supabaseError.message || 'Please check your network connection and try again.'}`);
  }

  if (!response) {
    throw new Error('No response received from AI service. Please try again later.');
  }
  
  if (response.error) {
    const errorMessage = (response.error || '') + (response.details ? ': ' + response.details : '');
    if (errorMessage.toLowerCase().includes('api key')) {
      throw new Error('OpenAI API key not configured. Please add your API key to Supabase Edge Function Secrets.');
    }
    throw new Error(response.details || response.error || 'Failed to get AI response');
  }

  if (!response.reply) {
    throw new Error('Invalid response format from AI service');
  }

  const isRecommendation = containsRecommendation(response.reply);

  return {
    content: response.reply,
    isRecommendation,
  };
}
