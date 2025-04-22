
import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'

const OPENAI_API_KEY = Deno.env.get('OPENAI_API_KEY')

serve(async (req) => {
  // CORS headers
  const headers = {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization'
  }

  // Handle preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers })
  }

  try {
    // Check for OpenAI API key before doing anything else
    if (!OPENAI_API_KEY) {
      console.error('💥 OpenAI API key not found in environment variables')
      return new Response(
        JSON.stringify({ 
          error: 'API key not configured',
          details: 'OpenAI API key not found. Add it to Supabase Edge Function Secrets.'
        }),
        { status: 500, headers }
      )
    }
    
    // Parse the request body
    let requestBody
    try {
      requestBody = await req.json()
    } catch (err) {
      console.error('💥 Failed to parse request body:', err)
      return new Response(
        JSON.stringify({ 
          error: 'Invalid request format', 
          details: 'Could not parse JSON body' 
        }),
        { status: 400, headers }
      )
    }
    
    const { message, imageUrl, sensorData } = requestBody
    
    // Validate message
    if (!message || typeof message !== 'string') {
      console.error('💥 Invalid message format:', message)
      return new Response(
        JSON.stringify({ 
          error: 'Invalid request', 
          details: 'Message must be a non-empty string' 
        }),
        { status: 400, headers }
      )
    }

    console.log(`📝 Processing message: "${message.substring(0, 50)}${message.length > 50 ? '...' : ''}"`)
    if (imageUrl) {
      console.log(`🖼️ Image included in request: ${imageUrl.substring(0, 50)}...`)
    }
    if (sensorData) {
      console.log(`📊 Sensor data included in request`)
    }

    // Prepare messages array
    const messages = [
      {
        role: 'system',
        content: `You are NutriTech, an AI assistant specializing in agricultural technology and farming. 
        Your expertise includes soil health, crop management, irrigation systems, and sustainable farming practices.
        
        When analyzing issues or data, always provide:
        1. A clear summary of the issue or data analysis
        2. A section titled "RECOMMENDATION" with specific actionable advice
        3. Clear steps farmers should take to implement your suggestions
        
        When analyzing crop images, identify diseases, nutrient deficiencies, or pest damage, and provide specific treatment recommendations.
        
        When given sensor data, analyze it to recommend optimal actions for soil management, irrigation, and fertilization.
        
        Structure your responses with clear sections and bullet points for readability.
        Always provide practical, actionable advice while maintaining a helpful and professional tone.
        Always include a "RECOMMENDATION" section with clear steps for implementation.`
      },
      {
        role: 'user',
        content: []
      }
    ]

    // Add text message to user content
    messages[1].content.push({
      type: "text",
      text: message
    })

    // Add image to user content if provided
    if (imageUrl) {
      messages[1].content.push({
        type: "image_url",
        image_url: {
          url: imageUrl
        }
      })
    }

    // Add sensor data context if provided
    if (sensorData) {
      messages[1].content.push({
        type: "text",
        text: `Sensor data: ${JSON.stringify(sensorData)}`
      })
    }

    // Make request to OpenAI API
    let openaiResponse
    try {
      openaiResponse = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${OPENAI_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages,
          temperature: 0.7,
          max_tokens: 800,
        }),
      })
    } catch (err) {
      console.error('💥 Network error calling OpenAI API:', err)
      return new Response(
        JSON.stringify({ 
          error: 'OpenAI API network error', 
          details: err.message 
        }),
        { status: 500, headers }
      )
    }

    // Handle OpenAI API errors
    if (!openaiResponse.ok) {
      const errorText = await openaiResponse.text()
      let errorData
      try {
        errorData = JSON.parse(errorText)
      } catch {
        errorData = { error: errorText }
      }
      
      console.error('💥 OpenAI API error:', errorData)
      
      // Check for specific error types
      if (errorData.error?.type === 'invalid_request_error' && 
          errorData.error?.message?.includes('API key')) {
        return new Response(
          JSON.stringify({ 
            error: 'Invalid API key', 
            details: 'The OpenAI API key provided is invalid or has expired'
          }),
          { status: 401, headers }
        )
      }
      
      return new Response(
        JSON.stringify({ 
          error: 'OpenAI API error', 
          details: errorData.error?.message || 'Unknown error from OpenAI' 
        }),
        { status: openaiResponse.status, headers }
      )
    }

    // Parse OpenAI response
    let data
    try {
      data = await openaiResponse.json()
    } catch (err) {
      console.error('💥 Failed to parse OpenAI response:', err)
      return new Response(
        JSON.stringify({ 
          error: 'Invalid response format', 
          details: 'Could not parse OpenAI response' 
        }),
        { status: 500, headers }
      )
    }
    
    // Validate OpenAI response format
    if (!data.choices || !data.choices[0] || !data.choices[0].message) {
      console.error('💥 Unexpected OpenAI response format:', JSON.stringify(data))
      return new Response(
        JSON.stringify({ 
          error: 'Invalid AI response format', 
          details: 'Unexpected response structure from OpenAI' 
        }),
        { status: 500, headers }
      )
    }
    
    console.log('✅ Successfully generated AI response')
    
    return new Response(
      JSON.stringify({ reply: data.choices[0].message.content }),
      { headers }
    )
  } catch (error) {
    console.error('💥 Unhandled error in edge function:', error.message, error.stack)
    return new Response(
      JSON.stringify({ 
        error: 'Server error',
        details: error.message || 'An unexpected error occurred' 
      }),
      { status: 500, headers }
    )
  }
})
