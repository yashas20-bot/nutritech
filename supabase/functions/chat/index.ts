
import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'

const OPENAI_API_KEY = Deno.env.get('OPENAI_API_KEY')

/**
 * Helper: Parse JSON body from the request safely.
 */
async function parseRequestJson(req: Request) {
  try {
    return await req.json()
  } catch (err) {
    console.error('💥 Failed to parse request body:', err)
    throw {
      status: 400,
      error: 'Invalid request format',
      details: 'Could not parse JSON body'
    }
  }
}

/**
 * Helper: Validate incoming request and return, or throw on error.
 */
function validateRequestBody(body: any, apiKeyDefined: boolean) {
  if (!apiKeyDefined) {
    throw {
      status: 500,
      error: 'API key not configured',
      details: 'OpenAI API key not found. Add it to Supabase Edge Function Secrets.'
    }
  }
  if (!body.message && !body.imageUrl) {
    throw {
      status: 400,
      error: 'Invalid request',
      details: 'Either message or imageUrl must be provided'
    }
  }
}

/**
 * Helper: Build the OpenAI-compatible messages array based on the request.
 */
function composeOpenAIMessages(message: string, imageUrl?: string, sensorData?: any) {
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

  const userContent: any[] = [];
  // Always add message as text if provided
  if (message) {
    userContent.push({ type: "text", text: message });
  }
  
  // Attach image if included
  if (imageUrl) {
    userContent.push({
      type: "image_url",
      image_url: { url: imageUrl }
    });
  }
  
  // Attach sensor data if included
  if (sensorData) {
    userContent.push({
      type: "text",
      text: `Sensor data: ${JSON.stringify(sensorData)}`
    });
  }
  
  return [
    {
      role: 'system',
      content: systemPrompt
    },
    {
      role: 'user',
      content: userContent
    }
  ];
}

/**
 * Helper: Call the OpenAI API for a chat completion, return the result object.
 */
async function callOpenAI(messages: any[]) {
  let response: Response;
  try {
    response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENAI_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-4o',
        messages,
        temperature: 0.7,
        max_tokens: 800,
      }),
    });
  } catch (err) {
    console.error('💥 Network error calling OpenAI API:', err)
    throw {
      status: 500,
      error: 'OpenAI API network error',
      details: err.message
    }
  }

  if (!response.ok) {
    let errorText = await response.text();
    let errorData: any;
    try {
      errorData = JSON.parse(errorText);
    } catch {
      errorData = { error: errorText };
    }
    console.error('💥 OpenAI API error:', errorData)
    if (
      errorData.error?.type === 'invalid_request_error' &&
      errorData.error?.message?.includes('API key')
    ) {
      throw {
        status: 401,
        error: 'Invalid API key',
        details: 'The OpenAI API key provided is invalid or has expired'
      }
    }
    throw {
      status: response.status,
      error: 'OpenAI API error',
      details: errorData.error?.message || 'Unknown error from OpenAI'
    }
  }

  let data: any;
  try {
    data = await response.json();
  } catch (err) {
    console.error('💥 Failed to parse OpenAI response:', err)
    throw {
      status: 500,
      error: 'Invalid response format',
      details: 'Could not parse OpenAI response'
    }
  }
  if (!data.choices || !data.choices[0] || !data.choices[0].message) {
    console.error('💥 Unexpected OpenAI response format:', JSON.stringify(data))
    throw {
      status: 500,
      error: 'Invalid AI response format',
      details: 'Unexpected response structure from OpenAI'
    }
  }
  return data.choices[0].message.content;
}

/**
 * Helper: Respond consistently (with CORS headers).
 */
function buildResponse(body: any, status: number = 200) {
  const headers = {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization'
  };
  return new Response(JSON.stringify(body), { status, headers });
}

/**
 * Main handler
 */
serve(async (req) => {
  // Handle preflight CORS
  if (req.method === 'OPTIONS') {
    return buildResponse(null, 204);
  }

  try {
    // 1. Parse, Validate
    const requestBody = await parseRequestJson(req);
    validateRequestBody(requestBody, !!OPENAI_API_KEY);

    const { message = "", imageUrl, sensorData } = requestBody;

    console.log(`📝 Processing request: "${message ? message.substring(0, 50) + (message.length > 50 ? '...' : '') : 'Image only request'}"`)
    if (imageUrl) {
      console.log(`🖼️ Image included in request: ${typeof imageUrl === "string" ? imageUrl.substring(0, 50) + "..." : "[non-string imageUrl]"}`);
    }
    if (sensorData) {
      console.log(`📊 Sensor data included in request`);
    }

    // 2. Compose Messages
    const messages = composeOpenAIMessages(message, imageUrl, sensorData);

    // 3. Call OpenAI API
    const aiReply = await callOpenAI(messages);

    console.log('✅ Successfully generated AI response');
    return buildResponse({ reply: aiReply });

  } catch (err) {
    // Centralized error handler: build detailed error responses
    if (typeof err === "object" && err && "status" in err) {
      return buildResponse({
        error: err.error || 'Server error',
        details: err.details || 'An unexpected error occurred'
      }, err.status);
    }
    // Fallback if error is unexpected type
    console.error('💥 Unhandled error in edge function:', err?.message, err?.stack)
    return buildResponse({
      error: 'Server error',
      details: err?.message || 'An unexpected error occurred'
    }, 500);
  }
});
