
import { Message, SensorData } from "@/types/chat";
import { sendOpenAIMessage } from "@/utils/openaiChat";
import { sendSupabaseMessage } from "@/utils/supabaseChat";
import { useToast } from "@/hooks/use-toast";

interface SendChatMessageParams {
  messages: Message[];
  inputMessage: string;
  selectedImage: string | null;
  sensorData: SensorData | null;
  openAIApiKey: string;
  setMessages: React.Dispatch<React.SetStateAction<Message[]>>;
  setInputMessage: React.Dispatch<React.SetStateAction<string>>;
  setIsTyping: React.Dispatch<React.SetStateAction<boolean>>;
  setRequestPending: React.Dispatch<React.SetStateAction<boolean>>;
  setSelectedImage: React.Dispatch<React.SetStateAction<string | null>>;
  setSensorData: React.Dispatch<React.SetStateAction<SensorData | null>>;
  setError: React.Dispatch<React.SetStateAction<string | null>>;
  setMissingApiKey: React.Dispatch<React.SetStateAction<boolean>>;
}

export function useSendChatMessage() {
  const { toast } = useToast();

  const handleSendMessage = async ({
    messages,
    inputMessage,
    selectedImage,
    sensorData,
    openAIApiKey,
    setMessages,
    setInputMessage,
    setIsTyping,
    setRequestPending,
    setSelectedImage,
    setSensorData,
    setError,
    setMissingApiKey,
  }: SendChatMessageParams, e: React.FormEvent) => {
    e.preventDefault();
    if ((!inputMessage.trim() && !selectedImage) || (messages.length && messages[messages.length - 1].sender === "pending")) return;

    setError(null);
    setMissingApiKey(false);

    let userContent = inputMessage.trim();
    if (selectedImage) {
      userContent = inputMessage.trim()
        ? `${inputMessage.trim()}\n[Image attached for analysis]`
        : "Please analyze this crop image";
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
      let aiResponse: Message;

      if (openAIApiKey) {
        // Use OpenAI API Directly
        const { content, isRecommendation } = await sendOpenAIMessage({
          messages,
          inputMessage,
          selectedImage,
          sensorData,
          openAIApiKey,
        });

        aiResponse = {
          id: (Date.now() + 1).toString(),
          content,
          sender: "assistant",
          timestamp: new Date(),
          isRecommendation,
        };
      } else {
        // Use Supabase Edge Function
        const { content, isRecommendation } = await sendSupabaseMessage({
          inputMessage,
          selectedImage,
          sensorData,
        });

        aiResponse = {
          id: (Date.now() + 1).toString(),
          content,
          sender: "assistant",
          timestamp: new Date(),
          isRecommendation,
        };
      }

      setMessages((prev) => [...prev, aiResponse]);
      setSelectedImage(null);
      setSensorData(null);
    } catch (error: any) {
      if (error.message?.toLowerCase().includes("api key")) {
        setMissingApiKey(true);
      }
      setError(error.message || "Failed to get AI response. Please try again.");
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

  return { handleSendMessage };
}
