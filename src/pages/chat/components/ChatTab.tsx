
import { useRef } from "react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ChatMessageList } from "@/components/chat/ChatMessageList";
import { ChatInput } from "@/components/chat/ChatInput";
import { SuggestedQuestions } from "@/components/chat/SuggestedQuestions";
import { Message, SensorData } from "@/types/chat";

interface ChatTabProps {
  messages: Message[];
  formatTime: (date: Date) => string;
  inputMessage: string;
  setInputMessage: (msg: string) => void;
  isTyping: boolean;
  handleSendMessage: (e: React.FormEvent) => void;
  selectedImage: string | null;
  setSelectedImage: (img: string | null) => void;
  sensorData: SensorData | null;
  setSensorData: (data: SensorData | null) => void;
}

export function ChatTab({
  messages,
  formatTime,
  inputMessage,
  setInputMessage,
  isTyping,
  handleSendMessage,
  selectedImage,
  setSelectedImage,
  sensorData,
  setSensorData,
}: ChatTabProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  return (
    <>
      <Card className="border-0 shadow-sm">
        <CardHeader className="pb-4">
          <div className="flex items-center space-x-4">
            <Avatar className="h-10 w-10 bg-primary-green">
              <AvatarFallback>NT</AvatarFallback>
            </Avatar>
            <div>
              <CardTitle className="text-lg">NutriTech Assistant</CardTitle>
              <CardDescription>Powered by agricultural AI</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <ChatMessageList
            messages={messages}
            formatTime={formatTime}
            isTyping={isTyping}
            ref={messagesEndRef}
          />
        </CardContent>
        <CardFooter className="border-t p-4">
          <ChatInput
            inputMessage={inputMessage}
            setInputMessage={setInputMessage}
            handleSendMessage={handleSendMessage}
            isTyping={isTyping}
            selectedImage={selectedImage}
            onImageSelect={setSelectedImage}
            sensorData={sensorData}
            onSensorDataSelect={setSensorData}
          />
        </CardFooter>
      </Card>
      <SuggestedQuestions onQuestionClick={setInputMessage} />
    </>
  );
}

