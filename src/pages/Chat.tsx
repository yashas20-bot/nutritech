
import { useRef } from "react";
import { PageLayout } from "@/components/layout/PageLayout";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ChatMessageList } from "@/components/chat/ChatMessageList";
import { ChatInput } from "@/components/chat/ChatInput";
import { FAQSection } from "@/components/chat/FAQSection";
import { ChatErrors } from "@/components/chat/ChatErrors";
import { SuggestedQuestions } from "@/components/chat/SuggestedQuestions";
import { useChat } from "@/hooks/useChat";
import { faqs } from "@/data/faqs";

export default function Chat() {
  const {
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
  } = useChat();
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  return (
    <PageLayout title="Ask NutriTech">
      <div className="max-w-4xl mx-auto">
        <Tabs defaultValue="chat">
          <TabsList className="grid w-full grid-cols-2 mb-4">
            <TabsTrigger value="chat">Chat Assistant</TabsTrigger>
            <TabsTrigger value="faq">FAQs</TabsTrigger>
          </TabsList>

          <TabsContent value="chat" className="space-y-4">
            <ChatErrors error={error} missingApiKey={missingApiKey} />
            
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
                  isTyping={isTyping || requestPending}
                  selectedImage={selectedImage}
                  onImageSelect={setSelectedImage}
                  sensorData={sensorData}
                  onSensorDataSelect={setSensorData}
                />
              </CardFooter>
            </Card>

            <SuggestedQuestions onQuestionClick={setInputMessage} />
          </TabsContent>

          <TabsContent value="faq">
            <FAQSection faqs={faqs} />
          </TabsContent>
        </Tabs>
      </div>
    </PageLayout>
  );
}
