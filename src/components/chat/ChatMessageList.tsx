
import { Message } from "@/types/chat";
import { ChatMessage } from "./ChatMessage";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { forwardRef } from "react";

interface ChatMessageListProps {
  messages: Message[];
  formatTime: (date: Date) => string;
  isTyping: boolean;
}

export const ChatMessageList = forwardRef<HTMLDivElement, ChatMessageListProps>(
  ({ messages, formatTime, isTyping }, ref) => {
    return (
      <ScrollArea className="h-[500px] px-6">
        <div className="space-y-4 pt-4 pb-6">
          {messages.map((message) => (
            <ChatMessage
              key={message.id}
              message={message}
              formatTime={formatTime}
            />
          ))}
          {isTyping && (
            <div className="flex justify-start">
              <div className="flex max-w-[80%] items-start">
                <Avatar className="h-8 w-8 mr-2 mt-1 bg-primary-green flex-shrink-0">
                  <AvatarFallback>NT</AvatarFallback>
                </Avatar>
                <div className="p-3 rounded-lg bg-muted text-foreground">
                  <div className="flex space-x-1">
                    <div
                      className="w-2 h-2 bg-primary-green rounded-full animate-bounce"
                      style={{ animationDelay: "0ms" }}
                    ></div>
                    <div
                      className="w-2 h-2 bg-primary-green rounded-full animate-bounce"
                      style={{ animationDelay: "150ms" }}
                    ></div>
                    <div
                      className="w-2 h-2 bg-primary-green rounded-full animate-bounce"
                      style={{ animationDelay: "300ms" }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          )}
          <div ref={ref} />
        </div>
      </ScrollArea>
    );
  }
);

ChatMessageList.displayName = "ChatMessageList";
