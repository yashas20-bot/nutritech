
/**
 * Send message to DeepSeek AI API.
 * Reference: https://platform.deepseek.com/docs/api-reference/chat/create
 */
import { containsRecommendation } from "./chatHelpers";
import { Message, SensorData } from "@/types/chat";

export async function sendDeepSeekMessage({
  messages,
  inputMessage,
  selectedImage,
  sensorData,
  deepSeekApiKey,
}: {
  messages: Message[];
  inputMessage: string;
  selectedImage: string | null;
  sensorData: SensorData | null;
  deepSeekApiKey: string;
}) {
  // Compose DeepSeek messages format. We'll use last user input only (like other providers for now)
  let content = inputMessage.trim();
  if (selectedImage) content += "\n[Crop image attached, please analyze.]";
  if (sensorData) content += `\nSensor data: ${JSON.stringify(sensorData)}`;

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

  const dsMessages = [
    { role: "system", content: systemPrompt },
    { role: "user", content }
  ];

  const res = await fetch("https://api.deepseek.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${deepSeekApiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "deepseek-chat",
      messages: dsMessages,
      temperature: 0.7,
      max_tokens: 800,
    }),
  });

  if (!res.ok) {
    let errorText = await res.text();
    let errorMsg = "DeepSeek API error: " + errorText;
    // Try to make a helpful message if it's about the key.
    if (errorText.toLowerCase().includes("invalid api key")) {
      throw new Error("DeepSeek API key is invalid.");
    }
    throw new Error(errorMsg);
  }
  const responseData = await res.json();
  const aiReply = responseData?.choices?.[0]?.message?.content;
  if (!aiReply) {
    throw new Error("Did not get a valid response from DeepSeek API.");
  }
  const isRecommendation = containsRecommendation(aiReply);

  return {
    content: aiReply,
    isRecommendation,
  };
}
