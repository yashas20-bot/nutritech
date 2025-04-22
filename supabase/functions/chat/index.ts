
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

  // Check for API key
  if (!OPENAI_API_KEY) {
    console.error('OpenAI API key not configured')
    return new Response(
      JSON.stringify({ 
        error: 'OpenAI API key not configured',
        details: 'Please add your OpenAI API key to the Supabase Edge Function Secrets.'
      }),
      { status: 500, headers }
    )
  }

  try {
    const { message } = await req.json()

    if (!message || typeof message !== 'string') {
      console.error('Invalid message format received')
      return new Response(
        JSON.stringify({ 
          error: 'Invalid request', 
          details: 'Message must be a non-empty string' 
        }),
        { status: 400, headers }
      )
    }

    console.log(`Processing message: "${message.substring(0, 50)}${message.length > 50 ? '...' : ''}"`)

    // Make request to OpenAI API
    const openaiResponse = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENAI_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini', // Using a reliable model
        messages: [
          {
            role: 'system',
            content: `You are NutriTech, an AI assistant specializing in agricultural technology and farming. 
            Your expertise includes soil health, crop management, irrigation systems, and sustainable farming practices. 
            Provide clear, practical advice while maintaining a helpful and professional tone.`
          },
          {
            role: 'user',
            content: message
          }
        ],
        temperature: 0.7,
        max_tokens: 500,
      }),
    })

    if (!openaiResponse.ok) {
      const errorData = await openaiResponse.json()
      console.error('OpenAI API error:', JSON.stringify(errorData))
      return new Response(
        JSON.stringify({ 
          error: 'Failed to get AI response', 
          details: errorData 
        }),
        { status: openaiResponse.status, headers }
      )
    }

    const data = await openaiResponse.json()
    
    if (!data.choices || !data.choices[0] || !data.choices[0].message) {
      console.error('Unexpected OpenAI response format:', JSON.stringify(data))
      return new Response(
        JSON.stringify({ 
          error: 'Invalid AI response format', 
          details: 'Unexpected response structure from OpenAI' 
        }),
        { status: 500, headers }
      )
    }
    
    console.log('Successfully generated AI response')
    
    return new Response(
      JSON.stringify({ reply: data.choices[0].message.content }),
      { headers }
    )
  } catch (error) {
    console.error('Error in edge function:', error.message, error.stack)
    return new Response(
      JSON.stringify({ 
        error: 'Failed to process request',
        details: error.message 
      }),
      { status: 500, headers }
    )
  }
})
