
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

    console.log('Received message:', message)

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENAI_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini', // Using a more reliable model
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

    if (!response.ok) {
      const errorData = await response.json()
      console.error('OpenAI API error:', errorData)
      return new Response(
        JSON.stringify({ 
          error: 'Failed to get AI response', 
          details: errorData 
        }),
        { status: response.status, headers }
      )
    }

    const data = await response.json()
    console.log('OpenAI response received')
    
    return new Response(
      JSON.stringify({ reply: data.choices[0].message.content }),
      { headers }
    )
  } catch (error) {
    console.error('Error in edge function:', error)
    return new Response(
      JSON.stringify({ 
        error: 'Failed to process request',
        details: error.message 
      }),
      { status: 500, headers }
    )
  }
})
