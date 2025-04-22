
import { Message } from "@/types/chat";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { AlertCircle, Lightbulb } from "lucide-react";

interface ChatMessageProps {
  message: Message;
  formatTime: (date: Date) => string;
}

export function ChatMessage({ message, formatTime }: ChatMessageProps) {
  const isRecommendation = message.isRecommendation && message.sender === "assistant";

  return (
    <div
      className={`flex ${
        message.sender === "assistant" ? "justify-start" : "justify-end"
      }`}
    >
      <div
        className={`flex max-w-[80%] ${
          message.sender === "assistant" ? "items-start" : "items-end"
        }`}
      >
        {message.sender === "assistant" && (
          <Avatar className="h-8 w-8 mr-2 mt-1 bg-primary-green flex-shrink-0">
            <AvatarFallback>NT</AvatarFallback>
          </Avatar>
        )}
        <div>
          <div
            className={`p-3 rounded-lg ${
              isRecommendation
                ? "bg-amber-50 border border-amber-200 text-foreground"
                : message.sender === "assistant"
                ? "bg-muted text-foreground"
                : "bg-primary-green text-primary-foreground"
            }`}
          >
            {isRecommendation && (
              <div className="flex items-center mb-2 text-amber-700">
                <Lightbulb className="h-4 w-4 mr-1" />
                <span className="font-medium text-sm">Recommendation</span>
              </div>
            )}
            <p className="text-sm whitespace-pre-line">{message.content}</p>
            {message.imageUrl && (
              <div className="mt-2 rounded-md overflow-hidden">
                <img 
                  src={message.imageUrl} 
                  alt="Crop image" 
                  className="max-h-40 w-auto object-contain"
                />
              </div>
            )}
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            {formatTime(message.timestamp)}
          </p>
        </div>
      </div>
    </div>
  );
}
