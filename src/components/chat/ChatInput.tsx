
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send } from "lucide-react";
import { ImageUpload } from "./ImageUpload";
import { SensorDataSelector } from "./SensorDataSelector";
import { SensorData } from "@/types/chat";

interface ChatInputProps {
  inputMessage: string;
  setInputMessage: (message: string) => void;
  handleSendMessage: (e: React.FormEvent) => void;
  isTyping: boolean;
  selectedImage: string | null;
  onImageSelect: (imageUrl: string | null) => void;
  sensorData: SensorData | null;
  onSensorDataSelect: (data: SensorData | null) => void;
}

export function ChatInput({
  inputMessage,
  setInputMessage,
  handleSendMessage,
  isTyping,
  selectedImage,
  onImageSelect,
  sensorData,
  onSensorDataSelect,
}: ChatInputProps) {
  return (
    <div className="space-y-4 w-full">
      <ImageUpload 
        selectedImage={selectedImage} 
        onImageSelect={onImageSelect} 
      />
      
      <form className="flex flex-col w-full space-y-2" onSubmit={handleSendMessage}>
        <div className="flex items-center space-x-2">
          <Input
            placeholder="Type your message..."
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            className="flex-1"
          />
          <Button type="submit" disabled={(!inputMessage.trim() && !selectedImage) || isTyping}>
            <Send className="h-4 w-4 mr-2" />
            Send
          </Button>
        </div>
        
        <div className="flex justify-start">
          <SensorDataSelector 
            sensorData={sensorData} 
            onSensorDataSelect={onSensorDataSelect}
          />
        </div>
      </form>
    </div>
  );
}
