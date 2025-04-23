
/**
 * Send message to Perplexity AI using guest token (free public quota).
 * See https://docs.pplx.ai/docs/api-reference/chat/createChatCompletion
 */
import { containsRecommendation } from "./chatHelpers";
import { SensorData } from "@/types/chat";

// Using a public guest key with very limited quota
const PPLX_GUEST_KEY = "pk-guest-13b7764e-0ea2-41c9-aede-f82cc5cdd3ee";

// Maximum number of retries
const MAX_RETRIES = 2;
// Timeout value in milliseconds (15 seconds)
const TIMEOUT_MS = 15000;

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
    frequency_penalty: 1,
    presence_penalty: 0
  };

  let lastError = null;
  
  // Implement retry logic
  for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
    try {
      console.log(`Sending request to Perplexity API... (Attempt ${attempt + 1}/${MAX_RETRIES + 1})`);
      
      // Adding timeout to fetch request
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), TIMEOUT_MS);
      
      const response = await fetch("https://api.perplexity.ai/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${PPLX_GUEST_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify(body),
        signal: controller.signal
      });
      
      clearTimeout(timeoutId);

      if (!response.ok) {
        let errorText = await response.text();
        console.error(`Perplexity API error response (Attempt ${attempt + 1}):`, errorText);
        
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
        
        lastError = new Error(message);
        
        // If we're retrying and it's not the last attempt, wait before trying again
        if (attempt < MAX_RETRIES) {
          // Exponential backoff (1s, 2s, 4s...)
          const delay = 1000 * Math.pow(2, attempt);
          console.log(`Retrying in ${delay}ms...`);
          await new Promise(resolve => setTimeout(resolve, delay));
          continue;
        }
        
        throw lastError;
      }

      const data = await response.json();
      console.log("Perplexity API response received successfully");
      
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
      console.error(`Error using Perplexity API (Attempt ${attempt + 1}):`, error);
      lastError = error;
      
      // If this was the last retry attempt, or if it's a network error that won't 
      // be resolved by retrying, throw the final error
      if (attempt >= MAX_RETRIES || 
          error.name === 'AbortError' || 
          error.message === 'Failed to fetch' || 
          error.message.includes("NetworkError")) {
        break;
      }
      
      // Wait before retry (exponential backoff)
      const delay = 1000 * Math.pow(2, attempt);
      console.log(`Retrying in ${delay}ms...`);
      await new Promise(resolve => setTimeout(resolve, delay));
    }
  }
  
  // If we get here with lastError set, we've exhausted all retries
  if (lastError) {
    // Network errors
    if (lastError.name === 'AbortError') {
      throw new Error("Request to Perplexity API timed out after multiple attempts. Please try again later.");
    }
    
    if (lastError.message === 'Failed to fetch' || lastError.message.includes("NetworkError")) {
      throw new Error(
        "Perplexity API connection failed after multiple attempts. The free API service is likely experiencing high traffic. Please try again later or use your own OpenAI API key."
      );
    }
    
    // Quota or rate limit errors
    if (lastError.message && (
      lastError.message.includes('rate') || 
      lastError.message.includes('limit') || 
      lastError.message.includes('quota')
    )) {
      throw new Error(
        "Perplexity API quota exceeded. The free guest access is very limited and shared by many users. Please try again later or add your own OpenAI API key."
      );
    }
    
    // Generic error
    throw new Error(
      `Perplexity API error: ${lastError.message || "Unknown error occurred"}. The free API service has very limited capacity. Please try again later or use your own OpenAI API key.`
    );
  }
  
  // This should not happen, but just in case
  throw new Error("Failed to get a response from Perplexity API after multiple attempts. Please try again later or use your own OpenAI API key.");
}
