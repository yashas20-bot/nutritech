
import { Message, SensorData } from "@/types/chat";
import { sendOpenAIMessage } from "@/utils/openaiChat";
import { sendSupabaseMessage } from "@/utils/supabaseChat";
import { sendPerplexityMessage } from "@/utils/perplexityChat";
import { sendDeepSeekMessage } from "@/utils/deepseekChat";
import { useToast } from "@/hooks/use-toast";
import { useDeepSeekApiKey } from "./useDeepSeekApiKey";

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
  const { deepSeekApiKey } = useDeepSeekApiKey();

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
    if (
      (!inputMessage.trim() && !selectedImage) ||
      (messages.length && messages[messages.length - 1].sender === "pending")
    )
      return;

    setError(null);
    setMissingApiKey(false);

    let userContent = inputMessage.trim();
    if (selectedImage) {
      userContent = inputMessage.trim()
        ? `${inputMessage.trim()}\n[Image attached for analysis]`
        : "Please analyze this crop image";
    }

    const userMessage = {
      id: Date.now().toString(),
      content: userContent,
      sender: "user" as const,
      timestamp: new Date(),
      imageUrl: selectedImage || undefined,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputMessage("");
    setIsTyping(true);
    setRequestPending(true);

    // Add pending message to show loading state
    const pendingMessageId = (Date.now() + 1).toString();
    setMessages((prev) => [
      ...prev,
      {
        id: pendingMessageId,
        content: "...",
        sender: "pending" as const,
        timestamp: new Date(),
      },
    ]);

    try {
      let aiResponse: Message;

      // Prioritize DeepSeek if API key is available
      if (deepSeekApiKey) {
        console.log("Using DeepSeek API for chat");
        try {
          const { content, isRecommendation } = await sendDeepSeekMessage({
            messages,
            inputMessage,
            selectedImage,
            sensorData,
            deepSeekApiKey,
          });

          aiResponse = {
            id: pendingMessageId,
            content,
            sender: "assistant" as const,
            timestamp: new Date(),
            isRecommendation,
          };
        } catch (dsError: any) {
          console.error("DeepSeek API error:", dsError);
          throw new Error(`DeepSeek API error: ${dsError.message || "Failed to get response from DeepSeek"}`);
        }
      } else if (openAIApiKey) {
        // Only use OpenAI if DeepSeek is not available but OpenAI key is set
        console.log("Using OpenAI API for chat");
        try {
          const { content, isRecommendation } = await sendOpenAIMessage({
            messages,
            inputMessage,
            selectedImage,
            sensorData,
            openAIApiKey,
          });

          aiResponse = {
            id: pendingMessageId,
            content,
            sender: "assistant" as const,
            timestamp: new Date(),
            isRecommendation,
          };
        } catch (openAIError: any) {
          console.error("OpenAI API error:", openAIError);
          throw new Error(`OpenAI API error: ${openAIError.message || "Failed to get response from OpenAI"}`);
        }
      } else {
        // Fallback to Perplexity if neither DeepSeek nor OpenAI is available
        console.log("Using Perplexity API for chat");
        try {
          const { content, isRecommendation } = await sendPerplexityMessage({
            inputMessage,
            selectedImage,
            sensorData,
          });

          aiResponse = {
            id: pendingMessageId,
            content,
            sender: "assistant" as const,
            timestamp: new Date(),
            isRecommendation,
          };
        } catch (perplexityError: any) {
          console.error("Perplexity API error:", perplexityError);
          setMessages((prev) => prev.filter((msg) => msg.id !== pendingMessageId));
          throw new Error(perplexityError.message || "Could not connect to Perplexity API");
        }
      }

      setMessages((prev) => 
        prev.map((msg) => 
          msg.id === pendingMessageId ? aiResponse : msg
        )
      );

      setSelectedImage(null);
      setSensorData(null);
    } catch (error: any) {
      console.error("Error in chat message handling:", error);

      setMessages((prev) => prev.filter((msg) => msg.id !== pendingMessageId));

      if (
        error.message &&
        error.message.toLowerCase().includes("api key")
      ) {
        setMissingApiKey(true);
      }

      setError(error.message || "Failed to get AI response. Please try again.");
      toast({
        title: "Error",
        description:
          error.message || "Failed to get AI response. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsTyping(false);
      setRequestPending(false);
    }
  };

  return { handleSendMessage };
}
