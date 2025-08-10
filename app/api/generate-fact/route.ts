import { NextRequest, NextResponse } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'

export interface FactGenerationRequest {
  level: number
  questionIndex: number
  previousFacts?: string[]
}

export interface FactGenerationResponse {
  fact: string
  isTrue: boolean
  difficulty: number
  category: string
  explanation: string
  source?: string
  confidence: number
}

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY || '',
})

const LEVEL_DESCRIPTIONS = {
  1: { difficulty: 'Very Easy', topics: 'Basic geography, obvious math facts, common knowledge', complexity: 'Simple, widely known facts' },
  2: { difficulty: 'Easy', topics: 'World capitals, basic science, simple history', complexity: 'Elementary school level knowledge' },
  3: { difficulty: 'Easy-Medium', topics: 'Historical dates, basic physics, famous people', complexity: 'Middle school level facts' },
  4: { difficulty: 'Medium', topics: 'Scientific principles, detailed history, technology', complexity: 'High school level knowledge' },
  5: { difficulty: 'Medium', topics: 'Statistics, complex history, advanced science', complexity: 'Some college-level concepts' },
  6: { difficulty: 'Medium-Hard', topics: 'Specialized knowledge, nuanced facts, detailed statistics', complexity: 'Requires good general education' },
  7: { difficulty: 'Hard', topics: 'Expert knowledge, subtle distinctions, complex science', complexity: 'College graduate level' },
  8: { difficulty: 'Hard', topics: 'Advanced specialized knowledge, detailed research facts', complexity: 'Professional/expert level' },
  9: { difficulty: 'Very Hard', topics: 'Cutting-edge research, very specialized knowledge', complexity: 'Expert level with recent developments' },
  10: { difficulty: 'Expert', topics: 'Highly specialized, latest research, subtle misinformation detection', complexity: 'PhD/researcher level' }
}

const FACT_CATEGORIES = [
  'Science & Technology',
  'History & Geography',
  'Mathematics & Statistics',
  'Nature & Environment',
  'Human Body & Health',
  'Space & Astronomy',
  'Arts & Culture',
  'Sports & Records'
]

function generateSystemPrompt(level: number, shouldBeTrue: boolean): string {
  const levelInfo = LEVEL_DESCRIPTIONS[level as keyof typeof LEVEL_DESCRIPTIONS]
  const truthValue = shouldBeTrue ? 'TRUE' : 'FALSE'
  
  return `You are a fact-checking game generator. Create educational facts for a critical thinking game.

REQUIREMENTS:
- Generate a ${truthValue} fact at ${levelInfo.difficulty} level
- Topics: ${levelInfo.topics}
- Complexity: ${levelInfo.complexity}
- Fact must be definitively ${truthValue} with high confidence
- Avoid controversial, political, or rapidly changing information
- Focus on verifiable, educational content

RESPONSE FORMAT (JSON only):
{
  "fact": "The actual statement to present to user",
  "isTrue": ${shouldBeTrue},
  "difficulty": ${level},
  "category": "Category from the list",
  "explanation": "Clear explanation of why this is ${truthValue.toLowerCase()}",
  "source": "General source type (e.g., 'Scientific consensus', 'Historical records')",
  "confidence": 95
}

GUIDELINES FOR ${truthValue} FACTS:
${shouldBeTrue ? 
  `- Use well-established, widely accepted facts
- Cross-reference with reliable sources
- Avoid edge cases or exceptions
- Focus on core knowledge that experts agree on` :
  `- Create plausible but incorrect statements
- Base on common misconceptions or logical-sounding errors
- Make it educational - the error should teach something
- Avoid obvious falsehoods - make it reasonably challenging`
}

Categories available: ${FACT_CATEGORIES.join(', ')}

Generate one fact now:`
}

export async function POST(request: NextRequest) {
  try {
    const { level, questionIndex, previousFacts = [] } = await request.json() as FactGenerationRequest

    if (!level || level < 1 || level > 10) {
      return NextResponse.json(
        { error: 'Invalid level. Must be between 1 and 10.' },
        { status: 400 }
      )
    }

    if (!process.env.ANTHROPIC_API_KEY) {
      return NextResponse.json(
        { error: 'API key not configured' },
        { status: 500 }
      )
    }

    // Determine if this fact should be true or false (50/50 distribution)
    // Use questionIndex to ensure consistent distribution per session
    const shouldBeTrue = (questionIndex % 2) === 0

    const systemPrompt = generateSystemPrompt(level, shouldBeTrue)
    const previousFactsContext = previousFacts.length > 0 
      ? `\nPrevious facts in this session (avoid duplicating): ${previousFacts.join('; ')}`
      : ''

    const response = await anthropic.messages.create({
      model: 'claude-3-haiku-20240307',
      max_tokens: 800,
      temperature: 0.7,
      system: systemPrompt,
      messages: [
        {
          role: 'user',
          content: `Generate a level ${level} fact for question ${questionIndex + 1} of 10.${previousFactsContext}`
        }
      ]
    })

    const content = response.content[0]
    if (content.type !== 'text') {
      throw new Error('Unexpected response format')
    }

    let factData: any
    try {
      const cleanedText = content.text.replace(/```json\n?|\n?```/g, '').trim()
      factData = JSON.parse(cleanedText)
    } catch (parseError) {
      console.error('Failed to parse Claude response:', content.text)
      throw new Error('Invalid response format from AI')
    }

    // Validate response structure
    const requiredFields = ['fact', 'isTrue', 'difficulty', 'category', 'explanation']
    for (const field of requiredFields) {
      if (!factData.hasOwnProperty(field)) {
        throw new Error(`Missing required field: ${field}`)
      }
    }

    // Ensure boolean type for isTrue
    factData.isTrue = Boolean(factData.isTrue)

    // Validate confidence and set default if needed
    if (!factData.confidence || factData.confidence < 80) {
      factData.confidence = 85
    }

    const finalResponse: FactGenerationResponse = {
      fact: String(factData.fact).trim(),
      isTrue: factData.isTrue,
      difficulty: Math.max(1, Math.min(10, Number(factData.difficulty) || level)),
      category: String(factData.category || 'General Knowledge').trim(),
      explanation: String(factData.explanation).trim(),
      source: factData.source ? String(factData.source).trim() : undefined,
      confidence: Math.max(80, Math.min(100, Number(factData.confidence) || 85))
    }

    return NextResponse.json(finalResponse)

  } catch (error) {
    console.error('Fact generation error:', error)
    
    if (error instanceof Anthropic.APIError) {
      if (error.status === 401) {
        return NextResponse.json(
          { error: 'Invalid API key. Please check your configuration.' },
          { status: 401 }
        )
      }
      if (error.status === 429) {
        return NextResponse.json(
          { error: 'Rate limit exceeded. Please try again later.' },
          { status: 429 }
        )
      }
    }

    return NextResponse.json(
      { error: 'Failed to generate fact. Please try again.' },
      { status: 500 }
    )
  }
}