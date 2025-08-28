import { useState } from 'react'
import OpenAI from 'openai'

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'your-api-key-here',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
})

export function useOpenAI() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const generateAdCopy = async (productInfo, targetAudience, adGoal) => {
    setLoading(true)
    setError(null)

    try {
      const prompt = `Create compelling ad copy for a ${productInfo.category} product called "${productInfo.name}".

Target Audience: ${targetAudience}
Ad Goal: ${adGoal}
Key Benefits: ${productInfo.benefits || 'Not specified'}
Price Point: ${productInfo.pricePoint || 'Not specified'}

Requirements:
- Keep it under 100 characters for social media
- Include a clear call-to-action
- Make it conversion-focused
- Use persuasive language appropriate for the target audience

Generate 3 different variations.`

      const response = await openai.chat.completions.create({
        model: 'google/gemini-2.0-flash-001',
        messages: [
          {
            role: 'system',
            content: 'You are an expert copywriter specializing in digital advertising for small businesses.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 500,
        temperature: 0.7
      })

      const variations = response.choices[0].message.content
        .split('\n\n')
        .filter(text => text.trim().length > 0)
        .slice(0, 3)

      setLoading(false)
      return variations
    } catch (err) {
      setError('Failed to generate ad copy. Please try again.')
      setLoading(false)
      return []
    }
  }

  const generateAudienceInsights = async (productInfo) => {
    setLoading(true)
    setError(null)

    try {
      const prompt = `Analyze the target audience for a ${productInfo.category} product called "${productInfo.name}".

Product Details:
- Category: ${productInfo.category}
- Benefits: ${productInfo.benefits || 'Not specified'}
- Price Point: ${productInfo.pricePoint || 'Not specified'}

Provide insights on:
1. Primary demographic (age, gender, income)
2. Interests and behaviors
3. Pain points this product solves
4. Best platforms to reach them
5. Optimal messaging tone

Keep response concise and actionable.`

      const response = await openai.chat.completions.create({
        model: 'google/gemini-2.0-flash-001',
        messages: [
          {
            role: 'system',
            content: 'You are a marketing strategist specializing in audience analysis for small businesses.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 400,
        temperature: 0.6
      })

      setLoading(false)
      return response.choices[0].message.content
    } catch (err) {
      setError('Failed to generate audience insights. Please try again.')
      setLoading(false)
      return null
    }
  }

  return {
    generateAdCopy,
    generateAudienceInsights,
    loading,
    error
  }
}