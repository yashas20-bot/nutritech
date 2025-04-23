
/**
 * Send message to Perplexity AI using guest token (free public quota).
 * See https://docs.pplx.ai/docs/api-reference/chat/createChatCompletion
 */
import { containsRecommendation } from "./chatHelpers";
import { SensorData } from "@/types/chat";

// Using a public guest key with very limited quota
const PPLX_GUEST_KEY = "pk-guest-13b7764e-0ea2-41c9-aede-f82cc5cdd3ee";

export async function sendPerplexityMessage({
  inputMessage,
  selectedImage,
  sensorData
}: {
  inputMessage: string;
  selectedImage: string | null;
  sensorData: SensorData | null;
}) {
  // Compose user content
  let userContent = inputMessage.trim();
  if (selectedImage) {
    userContent = userContent
      ? `${userContent}\n[Image attached, but Perplexity API cannot analyze images in free mode.]`
      : "Please analyze this crop image. (Note: image analysis not available in free mode)";
  }
  if (sensorData) {
    userContent += `\nSensor data: ${JSON.stringify(sensorData)}`;
  }

  // Add system prompt for farming advice
  const systemPrompt =
    "You are NutriTech, an AI assistant specializing in agricultural technology and farming. Your expertise includes soil health, crop management, irrigation systems, and sustainable farming practices. When analyzing issues or data, always provide: 1. A clear summary of the issue or data analysis 2. A section titled 'RECOMMENDATION' with specific actionable advice 3. Clear steps farmers should take to implement your suggestions. Structure your response with clear sections and bullet points.";

  const body = {
    model: "llama-3-sonar-small-32k-chat", // free/guest-friendly model
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: userContent }
    ],
    temperature: 0.2,
    top_p: 0.9,
    max_tokens: 1000,
    stream: false,
    return_images: false,
    return_related_questions: false,
    frequency_penalty: 1,
    presence_penalty: 0
  };

  try {
    console.log("Sending request to Perplexity API...");
    const response = await fetch("https://api.perplexity.ai/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${PPLX_GUEST_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(body)
    });

    if (!response.ok) {
      let errorText = await response.text();
      console.error("Perplexity API error response:", errorText);
      
      let errorObj: any;
      try {
        errorObj = JSON.parse(errorText);
      } catch {
        errorObj = { error: errorText };
      }
      
      const message =
        errorObj.error?.message ||
        errorObj.message ||
        errorObj.error ||
        `Perplexity API error (${response.status}): Failed to get response`;
      
      throw new Error(message);
    }

    const data = await response.json();
    console.log("Perplexity API response received");
    
    const reply =
      data.choices && data.choices[0] && data.choices[0].message
        ? data.choices[0].message.content
        : null;

    if (!reply) {
      throw new Error("No reply content in Perplexity API response");
    }

    const isRecommendation = containsRecommendation(reply);

    return {
      content: reply,
      isRecommendation
    };
  } catch (error: any) {
    console.error("Error using Perplexity API:", error);
    // Add more context to the error message
    if (error.message.includes("Failed to fetch")) {
      throw new Error(
        "Network error connecting to Perplexity API. Please check your internet connection and try again."
      );
    }
    throw error;
  }
}
