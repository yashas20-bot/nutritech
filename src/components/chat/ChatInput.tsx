
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send } from "lucide-react";

interface ChatInputProps {
  inputMessage: string;
  setInputMessage: (message: string) => void;
  handleSendMessage: (e: React.FormEvent) => void;
  isTyping: boolean;
}

export function ChatInput({
  inputMessage,
  setInputMessage,
  handleSendMessage,
  isTyping,
}: ChatInputProps) {
  return (
    <form className="flex w-full items-center space-x-2" onSubmit={handleSendMessage}>
      <Input
        placeholder="Type your message..."
        value={inputMessage}
        onChange={(e) => setInputMessage(e.target.value)}
        className="flex-1"
      />
      <Button type="submit" disabled={!inputMessage.trim() || isTyping}>
        <Send className="h-4 w-4 mr-2" />
        Send
      </Button>
    </form>
  );
}
