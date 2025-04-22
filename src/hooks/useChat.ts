
import { useChatState } from "./useChatState";
import { useOpenAIApiKey } from "./useOpenAIApiKey";
import { useSendChatMessage } from "./useSendChatMessage";

export function useChat() {
  const {
    messages,
    setMessages,
    inputMessage,
    setInputMessage,
    isTyping,
    setIsTyping,
    error,
    setError,
    missingApiKey,
    setMissingApiKey,
    requestPending,
    setRequestPending,
    selectedImage,
    setSelectedImage,
    sensorData,
    setSensorData,
  } = useChatState();

  const { openAIApiKey, saveApiKey, clearApiKey } = useOpenAIApiKey();
  const { handleSendMessage } = useSendChatMessage();

  const handleSendMessageWrapper = (e: React.FormEvent) =>
    handleSendMessage(
      {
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
      },
      e
    );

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
    handleSendMessage: handleSendMessageWrapper,
    openAIApiKey,
    saveApiKey,
    clearApiKey,
  };
}
