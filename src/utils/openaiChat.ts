
import { containsRecommendation } from "./chatHelpers";
import { Message, SensorData } from "@/types/chat";

export async function sendOpenAIMessage({
  messages,
  inputMessage,
  selectedImage,
  sensorData,
  openAIApiKey,
}: {
  messages: Message[];
  inputMessage: string;
  selectedImage: string | null;
  sensorData: SensorData | null;
  openAIApiKey: string;
}) {
  const systemPrompt = `You are NutriTech, an AI assistant specializing in agricultural technology and farming. 
Your expertise includes soil health, crop management, irrigation systems, and sustainable farming practices.

When analyzing issues or data, always provide:
1. A clear summary of the issue or data analysis
2. A section titled "RECOMMENDATION" with specific actionable advice
3. Clear steps farmers should take to implement your suggestions

When analyzing crop images, identify diseases, nutrient deficiencies, or pest damage, and provide specific treatment recommendations.

When given sensor data, analyze it to recommend optimal actions for soil management, irrigation, and fertilization.

Structure your responses with clear sections and bullet points for readability.
Always provide practical, actionable advice while maintaining a helpful and professional tone.
Always include a "RECOMMENDATION" section with clear steps for implementation.`;

  // Build the content array for the OpenAI API
  const contentArray: any[] = [];
  if (inputMessage.trim()) {
    contentArray.push({
      type: "text",
      text: inputMessage.trim()
    });
  }
  if (selectedImage) {
    contentArray.push({
      type: "image_url",
      image_url: { url: selectedImage }
    });
  }
  if (sensorData) {
    contentArray.push({
      type: "text",
      text: `Sensor data: ${JSON.stringify(sensorData)}`
    });
  }

  let openAIMessages: any[];
  if (contentArray.length === 1 && contentArray[0]?.type === "text") {
    openAIMessages = [
      { role: "system", content: systemPrompt },
      { role: "user", content: contentArray[0].text }
    ];
  } else {
    openAIMessages = [
      { role: "system", content: systemPrompt },
      { role: "user", content: contentArray }
    ];
  }

  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${openAIApiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'gpt-4o',
      messages: openAIMessages,
      temperature: 0.7,
      max_tokens: 800,
    }),
  });

  if (!res.ok) {
    let errorText = await res.text();
    let errorMsg = "OpenAI API error: " + errorText;
    if (errorText.toLowerCase().includes("invalid api key")) {
      throw new Error("OpenAI API key is invalid.");
    }
    throw new Error(errorMsg);
  }
  const responseData = await res.json();
  const aiReply = responseData?.choices?.[0]?.message?.content;
  if (!aiReply) {
    throw new Error("Did not get a valid response from OpenAI API.");
  }
  const isRecommendation = containsRecommendation(aiReply);

  return {
    content: aiReply,
    isRecommendation,
  };
}
