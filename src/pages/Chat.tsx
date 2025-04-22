
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PageLayout } from "@/components/layout/PageLayout";
import { ChatErrors } from "@/components/chat/ChatErrors";
import { useChat } from "@/hooks/useChat";
import { faqs } from "@/data/faqs";

import { ChatTab } from "./chat/components/ChatTab";
import { FaqTab } from "./chat/components/FaqTab";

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

            <ChatTab
              messages={messages}
              formatTime={formatTime}
              inputMessage={inputMessage}
              setInputMessage={setInputMessage}
              isTyping={isTyping || requestPending}
              handleSendMessage={handleSendMessage}
              selectedImage={selectedImage}
              setSelectedImage={setSelectedImage}
              sensorData={sensorData}
              setSensorData={setSensorData}
            />
          </TabsContent>

          <TabsContent value="faq">
            <FaqTab faqs={faqs} />
          </TabsContent>
        </Tabs>
      </div>
    </PageLayout>
  );
}

