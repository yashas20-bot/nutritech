
import { useState } from "react";
import { Message, SensorData } from "@/types/chat";
import { useToast } from "@/hooks/use-toast";
import { getOpenAIApiKey, setOpenAIApiKey, removeOpenAIApiKey } from "@/utils/openaiApiKey";
import { sendOpenAIMessage } from "@/utils/openaiChat";
import { sendSupabaseMessage } from "@/utils/supabaseChat";

/**
 * useChat hook: handles chat state and sending logic.
 */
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
      if (openAIApiKey) {
        // Use OpenAI API Directly
        const { content, isRecommendation } = await sendOpenAIMessage({
          messages,
          inputMessage,
          selectedImage,
          sensorData,
          openAIApiKey,
        });

        const aiResponse: Message = {
          id: (Date.now() + 1).toString(),
          content,
          sender: "assistant",
          timestamp: new Date(),
          isRecommendation,
        };

        setMessages((prev) => [...prev, aiResponse]);
        setSelectedImage(null);
        setSensorData(null);

      } else {
        // Use Supabase Edge Function
        const { content, isRecommendation } = await sendSupabaseMessage({
          inputMessage,
          selectedImage,
          sensorData,
        });

        const aiResponse: Message = {
          id: (Date.now() + 1).toString(),
          content,
          sender: "assistant",
          timestamp: new Date(),
          isRecommendation,
        };

        setMessages((prev) => [...prev, aiResponse]);
        setSelectedImage(null);
        setSensorData(null);
      }
    } catch (error: any) {
      if (error.message && error.message.toLowerCase().includes("api key")) {
        setMissingApiKey(true);
      }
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
