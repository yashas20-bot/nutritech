
import { useState, useRef, useEffect } from "react";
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
import { Button } from "@/components/ui/button";
import { Leaf, AlertCircle, InfoIcon, MessageSquare } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useToast } from "@/hooks/use-toast";
import { ChatMessageList } from "@/components/chat/ChatMessageList";
import { ChatInput } from "@/components/chat/ChatInput";
import { FAQSection } from "@/components/chat/FAQSection";
import { Message, FAQ } from "@/types/chat";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const faqs: FAQ[] = [
  {
    question: "How often should I check soil moisture?",
    answer: "For most crops, checking soil moisture 2-3 times per week is recommended. However, during hot, dry periods, daily monitoring may be necessary."
  },
  {
    question: "What's the optimal pH range for growing tomatoes?",
    answer: "Tomatoes prefer slightly acidic soil with a pH between 6.0 and 6.8. This range allows for optimal nutrient absorption."
  },
  {
    question: "How do I interpret the nitrogen levels in my soil report?",
    answer: "Nitrogen levels below 40 ppm are considered low, 40-80 ppm is moderate, and above 80 ppm is high. Most crops perform best with moderate to high nitrogen levels."
  },
  {
    question: "When is the best time to apply fertilizer?",
    answer: "The optimal time is usually early morning or late afternoon when temperatures are cooler. Avoid applying during the hottest part of the day to prevent nutrient loss and plant stress."
  },
  {
    question: "How can I improve water retention in sandy soil?",
    answer: "Adding organic matter like compost, using mulch to reduce evaporation, and incorporating water-retaining polymers can all help improve water retention in sandy soils."
  }
];

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      content: "Hello! I'm your NutriTech AI assistant. How can I help you with your farming needs today?",
      sender: "assistant",
      timestamp: new Date(),
    },
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [missingApiKey, setMissingApiKey] = useState(false);
  const [requestPending, setRequestPending] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim() || requestPending) return;
    
    // Reset any previous errors
    setError(null);
    setMissingApiKey(false);
    
    // Add user message to the chat
    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputMessage,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputMessage("");
    setIsTyping(true);
    setRequestPending(true);

    try {
      console.log('Sending message to Supabase function:', inputMessage);
      
      // Call the Supabase Edge Function
      const { data: response, error: supabaseError } = await supabase.functions.invoke("chat", {
        body: { message: inputMessage },
      });

      console.log('Supabase function response:', response);
      console.log('Supabase function error:', supabaseError);

      // Handle Supabase function error
      if (supabaseError) {
        console.error('Supabase function error:', supabaseError);
        throw new Error(supabaseError.message || 'Error connecting to AI service');
      }

      // Handle empty response
      if (!response) {
        console.error('Empty response from AI service');
        throw new Error('No response received from AI service');
      }
      
      // Handle AI service error
      if (response.error) {
        console.error('AI service error:', response.error, response.details);
        
        // Check if the error is related to missing API key
        const errorMessage = (response.error || '') + (response.details ? ': ' + response.details : '');
        if (errorMessage.toLowerCase().includes('api key')) {
          setMissingApiKey(true);
          throw new Error('OpenAI API key not configured. Please add your API key to Supabase Edge Function Secrets.');
        }
        
        throw new Error(response.details || response.error || 'Failed to get AI response');
      }

      // Handle invalid response format
      if (!response.reply) {
        console.error('Invalid response format:', response);
        throw new Error('Invalid response format from AI service');
      }

      // Add AI response to the chat
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        content: response.reply,
        sender: "assistant",
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, aiResponse]);
    } catch (error) {
      console.error("Chat error:", error);
      setError(error.message || 'Failed to get AI response. Please try again.');
      toast({
        title: "Error",
        description: error.message || "Failed to get AI response. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsTyping(false);
      setRequestPending(false);
    }
  };

  const handleFaqClick = (question: string) => {
    setInputMessage(question);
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
            {error && !missingApiKey && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>
                  {error}
                </AlertDescription>
              </Alert>
            )}
            
            {missingApiKey && (
              <Alert className="bg-amber-50 border-amber-300">
                <InfoIcon className="h-4 w-4 text-amber-600" />
                <AlertTitle className="text-amber-800">API Key Required</AlertTitle>
                <AlertDescription className="text-amber-700">
                  <p className="mb-2">To use the AI chat feature, you need to add your OpenAI API key to the Supabase Edge Function Secrets.</p>
                  <ol className="list-decimal list-inside space-y-1">
                    <li>Go to your Supabase project dashboard</li>
                    <li>Navigate to Edge Functions</li>
                    <li>Select the "chat" function</li>
                    <li>Click on "Environment variables"</li>
                    <li>Add <code className="bg-amber-100 px-1 rounded">OPENAI_API_KEY</code> with your OpenAI API key</li>
                    <li>Deploy the function again</li>
                  </ol>
                </AlertDescription>
              </Alert>
            )}
            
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
                />
              </CardFooter>
            </Card>

            <div className="bg-muted/50 rounded-lg p-4">
              <h3 className="font-medium flex items-center mb-2">
                <Leaf className="h-4 w-4 mr-2 text-primary-green" />
                Suggested Questions
              </h3>
              <div className="flex flex-wrap gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    handleFaqClick("What's the optimal soil moisture for wheat?")
                  }
                >
                  Optimal soil moisture for wheat?
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleFaqClick("When should I apply fertilizer?")}
                >
                  When to apply fertilizer?
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    handleFaqClick("How do I identify nutrient deficiencies?")
                  }
                >
                  Identify nutrient deficiencies
                </Button>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="faq">
            <FAQSection faqs={faqs} />
          </TabsContent>
        </Tabs>
      </div>
    </PageLayout>
  );
}
