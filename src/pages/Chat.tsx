
import { useState, useRef, useEffect } from "react";
import { PageLayout } from "@/components/layout/PageLayout";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Leaf, Send } from "lucide-react";

// Types for messages
interface Message {
  id: string;
  content: string;
  sender: "user" | "assistant";
  timestamp: Date;
}

// Sample conversation history
const sampleConversation: Message[] = [
  {
    id: "1",
    content: "Hello! I'm your NutriTech assistant. How can I help you with your farming needs today?",
    sender: "assistant",
    timestamp: new Date(Date.now() - 1000 * 60 * 60)
  }
];

// Sample FAQs
const faqs = [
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
  const [messages, setMessages] = useState<Message[]>(sampleConversation);
  const [inputMessage, setInputMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Handle sending a message
  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!inputMessage.trim()) return;
    
    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputMessage,
      sender: "user",
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInputMessage("");
    setIsTyping(true);
    
    // Simulate AI response after a delay
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        content: getAIResponse(inputMessage),
        sender: "assistant",
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1500);
  };

  // Simulate AI responses based on user input
  const getAIResponse = (message: string): string => {
    const lowercaseMsg = message.toLowerCase();
    
    if (lowercaseMsg.includes("moisture") || lowercaseMsg.includes("water")) {
      return "For optimal crop growth, maintain soil moisture between 60-80%. Consider adjusting your irrigation schedule based on recent weather patterns and soil type.";
    } else if (lowercaseMsg.includes("fertilizer") || lowercaseMsg.includes("nutrient")) {
      return "Based on your soil analysis, I recommend a balanced NPK fertilizer with a ratio of 10-10-10. Apply approximately 2 lbs per 100 square feet for best results.";
    } else if (lowercaseMsg.includes("pest") || lowercaseMsg.includes("insect")) {
      return "I've analyzed the photos you uploaded earlier. These appear to be aphids. For organic control, try a soap spray solution (2 tablespoons of mild soap per gallon of water) applied in the early morning.";
    } else if (lowercaseMsg.includes("weather") || lowercaseMsg.includes("forecast")) {
      return "The forecast for your area shows a 30% chance of precipitation in the next 48 hours. Temperatures will range from 18-26°C, which is optimal for your current growth stage.";
    } else if (lowercaseMsg.includes("hello") || lowercaseMsg.includes("hi")) {
      return "Hello! I'm your NutriTech assistant. How can I help with your farm management today?";
    } else {
      return "Thank you for your question. Based on your farm's data, I recommend monitoring your soil moisture levels over the next few days as the forecast shows changing conditions. Would you like more specific information about any particular crop or field?";
    }
  };

  // Format timestamp
  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  // Handle clicking on a FAQ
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
                <ScrollArea className="h-[500px] px-6">
                  <div className="space-y-4 pt-4 pb-6">
                    {messages.map((message) => (
                      <div
                        key={message.id}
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
                                message.sender === "assistant"
                                  ? "bg-muted text-foreground"
                                  : "bg-primary-green text-primary-foreground"
                              }`}
                            >
                              <p className="text-sm">{message.content}</p>
                            </div>
                            <p className="text-xs text-muted-foreground mt-1">
                              {formatTime(message.timestamp)}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                    {isTyping && (
                      <div className="flex justify-start">
                        <div className="flex max-w-[80%] items-start">
                          <Avatar className="h-8 w-8 mr-2 mt-1 bg-primary-green flex-shrink-0">
                            <AvatarFallback>NT</AvatarFallback>
                          </Avatar>
                          <div className="p-3 rounded-lg bg-muted text-foreground">
                            <div className="flex space-x-1">
                              <div className="w-2 h-2 bg-primary-green rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                              <div className="w-2 h-2 bg-primary-green rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                              <div className="w-2 h-2 bg-primary-green rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                    <div ref={messagesEndRef} />
                  </div>
                </ScrollArea>
              </CardContent>
              <CardFooter className="border-t p-4">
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
                  onClick={() => handleFaqClick("What's the optimal soil moisture for wheat?")}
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
                  onClick={() => handleFaqClick("How do I identify nutrient deficiencies?")}
                >
                  Identify nutrient deficiencies
                </Button>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="faq">
            <Card>
              <CardHeader>
                <CardTitle>Frequently Asked Questions</CardTitle>
                <CardDescription>
                  Common questions about farming and soil management
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {faqs.map((faq, index) => (
                    <div key={index} className="border rounded-lg p-4">
                      <h3 className="font-medium text-lg mb-2">{faq.question}</h3>
                      <p className="text-muted-foreground">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </PageLayout>
  );
}
