
import { useState } from "react";
import { Message, SensorData } from "@/types/chat";

export interface UseChatStateReturn {
  messages: Message[];
  setMessages: React.Dispatch<React.SetStateAction<Message[]>>;
  inputMessage: string;
  setInputMessage: React.Dispatch<React.SetStateAction<string>>;
  isTyping: boolean;
  setIsTyping: React.Dispatch<React.SetStateAction<boolean>>;
  error: string | null;
  setError: React.Dispatch<React.SetStateAction<string | null>>;
  missingApiKey: boolean;
  setMissingApiKey: React.Dispatch<React.SetStateAction<boolean>>;
  requestPending: boolean;
  setRequestPending: React.Dispatch<React.SetStateAction<boolean>>;
  selectedImage: string | null;
  setSelectedImage: React.Dispatch<React.SetStateAction<string | null>>;
  sensorData: SensorData | null;
  setSensorData: React.Dispatch<React.SetStateAction<SensorData | null>>;
}

export function useChatState(): UseChatStateReturn {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      content:
        "Hello! I'm your NutriTech AI assistant. How can I help you with your farming needs today? You can now upload images for crop disease identification or add sensor data for personalized recommendations.",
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

  return {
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
  };
}
