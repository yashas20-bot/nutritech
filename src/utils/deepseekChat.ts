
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
  if (!deepSeekApiKey || deepSeekApiKey.trim() === "") {
    throw new Error("DeepSeek API key is missing. Please add your API key.");
  }

  // Updated validation to accept both "sk-" and "sk-or-v1-" prefixes
  if (!deepSeekApiKey.startsWith("sk-") && !deepSeekApiKey.startsWith("sk-or-v1-")) {
    throw new Error("DeepSeek API key format is invalid. It should start with 'sk-' or 'sk-or-v1-'.");
  }

  // Add debug logging
  console.log("Using DeepSeek API with valid key format. First 8 chars:", deepSeekApiKey.substring(0, 8) + "...");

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

  try {
    console.log("Attempting to call DeepSeek API with request:", JSON.stringify({
      model: "deepseek-chat",
      messages: dsMessages,
      temperature: 0.7,
      max_tokens: 800,
    }));

    // Create request options with timeout and CORS handling
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 30000); // 30 second timeout
    
    const res = await fetch("https://api.deepseek.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${deepSeekApiKey}`,
        "Content-Type": "application/json",
        "Accept": "application/json",
      },
      body: JSON.stringify({
        model: "deepseek-chat",
        messages: dsMessages,
        temperature: 0.7,
        max_tokens: 800,
      }),
      signal: controller.signal,
      mode: "cors", // Explicitly set CORS mode
    });

    clearTimeout(timeoutId);

    console.log("DeepSeek API response status:", res.status);
    
    if (!res.ok) {
      const errorText = await res.text();
      console.error("DeepSeek API error response:", errorText);
      
      let errorMsg = "DeepSeek API error: " + errorText;
      
      // Extract more specific error information if possible
      try {
        const errorJson = JSON.parse(errorText);
        console.log("Parsed error JSON:", errorJson);
        
        if (errorJson.error && errorJson.error.message) {
          if (errorJson.error.message.includes("invalid") || errorJson.error.message.includes("Authentication Fails")) {
            throw new Error("DeepSeek API key is invalid. Please check your API key and try again.");
          }
          errorMsg = `DeepSeek API error: ${errorJson.error.message}`;
        }
      } catch (e) {
        // If we can't parse the error JSON, use the original error text
        console.error("Failed to parse error JSON:", e);
      }
      
      throw new Error(errorMsg);
    }
    
    const responseData = await res.json();
    console.log("DeepSeek API successful response:", JSON.stringify(responseData).substring(0, 100) + "...");
    
    const aiReply = responseData?.choices?.[0]?.message?.content;
    
    if (!aiReply) {
      throw new Error("Did not get a valid response from DeepSeek API.");
    }
    
    const isRecommendation = containsRecommendation(aiReply);

    return {
      content: aiReply,
      isRecommendation,
    };
  } catch (error: any) {
    console.error("Error in DeepSeek API call:", error);
    
    // Check for specific error types
    if (error.name === "AbortError") {
      throw new Error("DeepSeek API request timed out. Please try again later.");
    }
    
    if (error.name === "TypeError" && error.message.includes("Failed to fetch")) {
      throw new Error("Network error connecting to DeepSeek API. This may be due to CORS restrictions or connectivity issues.");
    }
    
    // Re-throw with a clear message
    if (error.message.includes("API key")) {
      throw new Error("DeepSeek API key is invalid or missing. Please update your API key.");
    }
    
    throw error;
  }
}
