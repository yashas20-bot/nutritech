
import { useState } from "react";
import { Message, SensorData } from "@/types/chat";
import { supabase } from "@/lib/supabase";
import { useToast } from "@/hooks/use-toast";

/**
 * Util: Get/set OpenAI API Key to localStorage
 */
const API_KEY_KEY = "openai_api_key_nutritech";
function getOpenAIApiKey() {
  return localStorage.getItem(API_KEY_KEY) || "";
}
function setOpenAIApiKey(key: string) {
  localStorage.setItem(API_KEY_KEY, key);
}
function removeOpenAIApiKey() {
  localStorage.removeItem(API_KEY_KEY);
}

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
  const [openAIApiKey, setOpenAIApiKeyState] = useState<string>(getOpenAIApiKey());
  const { toast } = useToast();

  const saveApiKey = (key: string) => {
    setOpenAIApiKey(key);
    setOpenAIApiKeyState(key);
    toast({
      title: "API Key Saved",
      description: "Your OpenAI API key is now saved!",
    });
  };

  const clearApiKey = () => {
    removeOpenAIApiKey();
    setOpenAIApiKeyState("");
    toast({
      title: "API Key Removed",
      description: "OpenAI API key removed from this browser.",
    });
  };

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
      // Primary: If API key exists, use OpenAI directly. Fallback to Supabase Edge Function.
      if (openAIApiKey) {
        // Build OpenAI request
        const systemPrompt = `You are NutriTech, an AI assistant specializing in agricultural technology and farming. 
Your expertise includes soil health, crop management, irrigation systems, and sustainable farming practices.

When analyzing issues or data, always provide:
1. A clear summary of the issue or data analysis
2. A section titled "RECOMMENDATION" with specific actionable advice
3. Clear steps farmers should take to implement your suggestions

When analyzing crop images, identify diseases, nutrient deficiencies, or pest damage, and provide specific treatment recommendations.

When given sensor data, analyze it to recommend optimal actions for soil management, irrigation, and fertilization.

Structure your responses with clear sections and bullet points for readability.
Always provide practical, actionable advice while maintaining a helpful and professional tone.
Always include a "RECOMMENDATION" section with clear steps for implementation.`;

        // Build the content array for the OpenAI API
        const contentArray = [];
        
        // Add text message if it exists
        if (inputMessage.trim()) {
          contentArray.push({
            type: "text",
            text: inputMessage.trim()
          });
        }
        
        // Add image if it exists
        if (selectedImage) {
          contentArray.push({
            type: "image_url",
            image_url: { url: selectedImage }
          });
        }
        
        // Add sensor data if it exists
        if (sensorData) {
          contentArray.push({
            type: "text",
            text: `Sensor data: ${JSON.stringify(sensorData)}`
          });
        }

        // Define the messages array
        let openAIMessages;
        
        // If we only have text content with no images or other data types
        if (contentArray.length === 1 && contentArray[0].type === "text") {
          openAIMessages = [
            { role: "system", content: systemPrompt },
            { role: "user", content: contentArray[0].text }
          ];
        } else {
          // For multimodal content (text + images, etc)
          openAIMessages = [
            { role: "system", content: systemPrompt },
            { role: "user", content: contentArray }
          ];
        }

        // Make API call
        const res = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${openAIApiKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            model: 'gpt-4o',
            messages: openAIMessages,
            temperature: 0.7,
            max_tokens: 800,
          }),
        });

        if (!res.ok) {
          let errorText = await res.text();
          let errorMsg = "OpenAI API error: " + errorText;
          if (errorText.toLowerCase().includes("invalid api key")) {
            setMissingApiKey(true);
            throw new Error("OpenAI API key is invalid.");
          }
          throw new Error(errorMsg);
        }
        const responseData = await res.json();

        // Find "content" in the reply
        const aiReply = responseData?.choices?.[0]?.message?.content;
        if (!aiReply) {
          throw new Error("Did not get a valid response from OpenAI API.");
        }
        const isRecommendation = containsRecommendation(aiReply);

        const aiResponse: Message = {
          id: (Date.now() + 1).toString(),
          content: aiReply,
          sender: "assistant",
          timestamp: new Date(),
          isRecommendation: isRecommendation
        };

        setMessages((prev) => [...prev, aiResponse]);
        setSelectedImage(null);
        setSensorData(null);

      } else {
        // Fallback: Old method using Supabase Edge Function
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
      }
    } catch (error: any) {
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
    openAIApiKey,
    saveApiKey,
    clearApiKey,
  };
}
