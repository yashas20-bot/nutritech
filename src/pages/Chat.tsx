
import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PageLayout } from "@/components/layout/PageLayout";
import { ChatErrors } from "@/components/chat/ChatErrors";
import { useChat } from "@/hooks/useChat";
import { faqs } from "@/data/faqs";
import { ChatTab } from "./chat/components/ChatTab";
import { FaqTab } from "./chat/components/FaqTab";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useDeepSeekApiKey } from "@/hooks/useDeepSeekApiKey";

// Add a local formatTime function to fix the build error
function formatTime(date: Date) {
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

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
    openAIApiKey,
    saveApiKey,
    clearApiKey,
  } = useChat();

  const {
    deepSeekApiKey,
    saveDeepSeekKey,
    clearDeepSeekKey,
  } = useDeepSeekApiKey();

  const [tempKey, setTempKey] = useState("");
  const [tempDSKey, setTempDSKey] = useState("");

  return (
    <PageLayout title="Ask NutriTech">
      <div className="max-w-4xl mx-auto">
        <div className="mb-2 flex gap-2 items-center bg-yellow-50 border border-yellow-100 rounded-lg p-3">
          <span className="font-medium text-yellow-800">OpenAI key:</span>
          {!openAIApiKey ? (
            <>
              <Input
                type="password"
                placeholder="Paste your OpenAI API key here..."
                className="w-72"
                value={tempKey}
                onChange={(e) => setTempKey(e.target.value)}
                data-testid="openai-key-input"
              />
              <Button
                onClick={() => {
                  saveApiKey(tempKey.trim());
                  setTempKey("");
                }}
                disabled={!tempKey.trim()}
                variant="outline"
                size="sm"
                data-testid="save-api-key"
              >
                Save
              </Button>
              <span className="text-xs ml-1 text-yellow-600">
                (Only stored in this browser and never sent anywhere else)
              </span>
            </>
          ) : (
            <>
              <span className="text-green-800 font-semibold">Key set!</span>
              <Button
                onClick={clearApiKey}
                variant="destructive"
                size="sm"
                data-testid="remove-api-key"
              >
                Remove Key
              </Button>
            </>
          )}
        </div>
        <div className="mb-6 flex gap-2 items-center bg-blue-50 border border-blue-100 rounded-lg p-3">
          <span className="font-medium text-blue-800">DeepSeek key:</span>
          {!deepSeekApiKey ? (
            <>
              <Input
                type="password"
                placeholder="Paste your DeepSeek API key here..."
                className="w-72"
                value={tempDSKey}
                onChange={(e) => setTempDSKey(e.target.value)}
                data-testid="deepseek-key-input"
              />
              <Button
                onClick={() => {
                  saveDeepSeekKey(tempDSKey.trim());
                  setTempDSKey("");
                }}
                disabled={!tempDSKey.trim()}
                variant="outline"
                size="sm"
                data-testid="save-deepseek-key"
              >
                Save
              </Button>
              <span className="text-xs ml-1 text-blue-600">
                (Only stored in this browser and never sent anywhere else)
              </span>
            </>
          ) : (
            <>
              <span className="text-green-800 font-semibold">Key set!</span>
              <Button
                onClick={clearDeepSeekKey}
                variant="destructive"
                size="sm"
                data-testid="remove-deepseek-key"
              >
                Remove Key
              </Button>
            </>
          )}
        </div>
        <Tabs defaultValue="chat">
          <TabsList className="grid w-full grid-cols-2 mb-4">
            <TabsTrigger value="chat">Chat Assistant</TabsTrigger>
            <TabsTrigger value="faq">FAQs</TabsTrigger>
          </TabsList>
          <TabsContent value="chat" className="space-y-4">
            {/* Show API key error only if both keys are missing */}
            <ChatErrors 
              error={error} 
              missingApiKey={missingApiKey && !deepSeekApiKey} 
            />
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
