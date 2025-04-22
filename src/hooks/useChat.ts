
import { useState } from "react";
import { Message, SensorData } from "@/types/chat";
import { supabase } from "@/lib/supabase";
import { useToast } from "@/hooks/use-toast";

export function useChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      content: "Hello! I'm your NutriTech AI assistant. How can I help you with your farming needs today? You can now upload images for crop disease identification or add sensor data for personalized recommendations.",
      sender: "assistant",
      timestamp: new Date(),
    },
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [missingApiKey, setMissingApiKey] = useState(false);
  const [requestPending, setRequestPending] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [sensorData, setSensorData] = useState<SensorData | null>(null);
  const { toast } = useToast();

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if ((!inputMessage.trim() && !selectedImage) || requestPending) return;
    
    setError(null);
    setMissingApiKey(false);
    
    let userContent = inputMessage.trim();
    if (selectedImage) {
      userContent = inputMessage.trim() ? 
        `${inputMessage.trim()}\n[Image attached for analysis]` : 
        "Please analyze this crop image";
    }
    
    const userMessage: Message = {
      id: Date.now().toString(),
      content: userContent,
      sender: "user",
      timestamp: new Date(),
      imageUrl: selectedImage || undefined,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputMessage("");
    setIsTyping(true);
    setRequestPending(true);

    try {
      console.log('Sending message to Supabase function:', inputMessage);
      console.log('Image included:', selectedImage ? 'Yes' : 'No');
      console.log('Sensor data included:', sensorData ? 'Yes' : 'No');
      
      const { data: response, error: supabaseError } = await supabase.functions.invoke("chat", {
        body: { 
          message: inputMessage.trim() || "Please analyze this crop image",
          imageUrl: selectedImage,
          sensorData
        },
      });

      console.log('Supabase function response:', response);
      
      if (supabaseError) {
        console.error('Supabase function error:', supabaseError);
        throw new Error(`Failed to connect to the Edge Function: ${supabaseError.message || 'Please check your network connection and try again.'}`);
      }

      if (!response) {
        console.error('Empty response from AI service');
        throw new Error('No response received from AI service. Please try again later.');
      }
      
      if (response.error) {
        console.error('AI service error:', response.error, response.details);
        
        const errorMessage = (response.error || '') + (response.details ? ': ' + response.details : '');
        if (errorMessage.toLowerCase().includes('api key')) {
          setMissingApiKey(true);
          throw new Error('OpenAI API key not configured. Please add your API key to Supabase Edge Function Secrets.');
        }
        
        throw new Error(response.details || response.error || 'Failed to get AI response');
      }

      if (!response.reply) {
        console.error('Invalid response format:', response);
        throw new Error('Invalid response format from AI service');
      }

      // Parse response to check if it contains a recommendation
      const isRecommendation = containsRecommendation(response.reply);

      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        content: response.reply,
        sender: "assistant",
        timestamp: new Date(),
        isRecommendation: isRecommendation
      };

      setMessages((prev) => [...prev, aiResponse]);
      setSelectedImage(null);
      setSensorData(null);
    } catch (error) {
      console.error("Chat error:", error);
      setError(error.message || 'Failed to get AI response. Please try again.');
      toast({
        title: "Error",
        description: error.message || "Failed to get AI response. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsTyping(false);
      setRequestPending(false);
    }
  };

  // Helper function to detect if a response contains a recommendation
  const containsRecommendation = (text: string): boolean => {
    const recommendationKeywords = [
      "recommend", "recommendation", "suggest", "solution", 
      "action plan", "steps to take", "treatment", "application",
      "you should", "optimal solution", "RECOMMENDATION"
    ];
    
    return recommendationKeywords.some(keyword => 
      text.toLowerCase().includes(keyword.toLowerCase())
    );
  };

  return {
    messages,
    inputMessage,
    setInputMessage,
    isTyping,
    error,
    missingApiKey,
    requestPending,
    selectedImage,
    setSelectedImage,
    sensorData,
    setSensorData,
    handleSendMessage,
  };
}
