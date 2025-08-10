import { NextRequest, NextResponse } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'

export interface PromptAnalysisRequest {
  prompt: string
  category?: string
}

export interface PromptAnalysisResponse {
  clarity: number
  specificity: number
  context: number
  constraints: number
  tone: number
  structure: number
  overall: number
  category: string
  feedback: string[]
  suggestions: string[]
  strengths: string[]
  improvements: string[]
  confidence: number
  improvedPrompt: string
  reasoning: string
  grade: string
}

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY || '',
})

function calculateGrade(score: number): string {
  if (score >= 95) return 'A+'
  if (score >= 90) return 'A'
  if (score >= 87) return 'A-'
  if (score >= 83) return 'B+'
  if (score >= 80) return 'B'
  if (score >= 77) return 'B-'
  if (score >= 73) return 'C+'
  if (score >= 70) return 'C'
  if (score >= 67) return 'C-'
  if (score >= 63) return 'D+'
  if (score >= 60) return 'D'
  return 'F'
}

export async function POST(request: NextRequest) {
  try {
    const { prompt, category } = await request.json() as PromptAnalysisRequest

    if (!prompt || typeof prompt !== 'string') {
      return NextResponse.json(
        { error: 'Invalid prompt provided' },
        { status: 400 }
      )
    }

    if (!process.env.ANTHROPIC_API_KEY) {
      return NextResponse.json(
        { error: 'API key not configured' },
        { status: 500 }
      )
    }

    const systemPrompt = `You are an expert AI prompt engineering coach. Your task is to analyze user prompts and provide detailed feedback with numerical scores.

You must respond with a valid JSON object containing the following fields:

1. Numerical scores (0-100) for:
   - clarity: How clear and understandable the prompt is
   - specificity: How specific the requirements are
   - context: How well the context and purpose are defined
   - constraints: How well constraints and limitations are specified
   - tone: How well the desired tone is conveyed
   - structure: How well-organized the prompt is
   - overall: Weighted average overall score

2. Text analysis:
   - category: One of "writing", "analysis", "creative", "technical", or "research"
   - feedback: Array of general feedback statements
   - suggestions: Array of specific improvement suggestions
   - strengths: Array of prompt strengths
   - improvements: Array of areas needing improvement
   - confidence: Your confidence in the analysis (0-100)
   - improvedPrompt: An improved version of the original prompt
   - reasoning: Brief explanation of your scoring

Scoring guidelines:
- 90-100: Exceptional prompt with all key elements
- 80-89: Very good prompt with minor improvements possible
- 70-79: Good prompt with some areas for enhancement
- 60-69: Fair prompt needing several improvements
- 50-59: Below average prompt missing key elements
- Below 50: Poor prompt requiring major revision

Consider these factors:
- Length and detail (good prompts are typically 20+ words)
- Specific requirements (numbers, formats, examples)
- Clear objectives and outcomes
- Target audience specification
- Constraints and boundaries
- Tone and style requirements
- Organization and structure

Return ONLY valid JSON without any markdown formatting or additional text.`

    const userMessage = `Analyze this prompt and provide detailed feedback:\n\n"${prompt}"`

    const response = await anthropic.messages.create({
      model: 'claude-3-haiku-20240307',
      max_tokens: 1500,
      temperature: 0.3,
      system: systemPrompt,
      messages: [
        {
          role: 'user',
          content: userMessage
        }
      ]
    })

    const content = response.content[0]
    if (content.type !== 'text') {
      throw new Error('Unexpected response format')
    }

    let analysis: any
    try {
      analysis = JSON.parse(content.text)
    } catch (parseError) {
      const cleanedText = content.text.replace(/```json\n?|\n?```/g, '').trim()
      analysis = JSON.parse(cleanedText)
    }

    const finalAnalysis: PromptAnalysisResponse = {
      clarity: Math.round(analysis.clarity || 0),
      specificity: Math.round(analysis.specificity || 0),
      context: Math.round(analysis.context || 0),
      constraints: Math.round(analysis.constraints || 0),
      tone: Math.round(analysis.tone || 0),
      structure: Math.round(analysis.structure || 0),
      overall: Math.round(analysis.overall || 0),
      category: analysis.category || 'writing',
      feedback: Array.isArray(analysis.feedback) ? analysis.feedback : [],
      suggestions: Array.isArray(analysis.suggestions) ? analysis.suggestions : [],
      strengths: Array.isArray(analysis.strengths) ? analysis.strengths : [],
      improvements: Array.isArray(analysis.improvements) ? analysis.improvements : [],
      confidence: Math.round(analysis.confidence || 85),
      improvedPrompt: analysis.improvedPrompt || prompt,
      reasoning: analysis.reasoning || 'Analysis completed successfully',
      grade: calculateGrade(analysis.overall || 0)
    }

    return NextResponse.json(finalAnalysis)

  } catch (error) {
    console.error('Prompt analysis error:', error)
    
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
      { error: 'Failed to analyze prompt. Please try again.' },
      { status: 500 }
    )
  }
}