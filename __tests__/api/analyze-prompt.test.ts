import { POST } from '@/app/api/analyze-prompt/route'
import { NextRequest } from 'next/server'

// Mock the Anthropic SDK
jest.mock('@anthropic-ai/sdk', () => {
  return {
    __esModule: true,
    default: jest.fn().mockImplementation(() => ({
      messages: {
        create: jest.fn().mockResolvedValue({
          content: [{
            type: 'text',
            text: JSON.stringify({
              clarity: 85,
              specificity: 80,
              context: 75,
              constraints: 70,
              tone: 82,
              structure: 78,
              overall: 78,
              category: 'writing',
              feedback: ['Good prompt structure'],
              suggestions: ['Add more specific requirements'],
              strengths: ['Clear objective'],
              improvements: ['Could be more specific'],
              confidence: 85,
              improvedPrompt: 'Write a detailed essay about climate change',
              reasoning: 'The prompt shows good structure but could benefit from more specificity'
            })
          }]
        })
      }
    })),
    APIError: class APIError extends Error {
      constructor(public status: number, message: string) {
        super(message)
      }
    }
  }
})

describe('POST /api/analyze-prompt', () => {
  const originalEnv = process.env

  beforeEach(() => {
    jest.resetModules()
    process.env = { ...originalEnv, ANTHROPIC_API_KEY: 'test-key' }
  })

  afterEach(() => {
    process.env = originalEnv
  })

  it('should analyze a prompt successfully', async () => {
    const request = new NextRequest('http://localhost:3000/api/analyze-prompt', {
      method: 'POST',
      body: JSON.stringify({ prompt: 'Write an essay about climate change' })
    })

    const response = await POST(request)
    const data = await response.json()

    expect(response.status).toBe(200)
    expect(data).toHaveProperty('clarity')
    expect(data).toHaveProperty('specificity')
    expect(data).toHaveProperty('overall')
    expect(data).toHaveProperty('grade')
    expect(data.grade).toBeDefined()
  })

  it('should return 400 for invalid prompt', async () => {
    const request = new NextRequest('http://localhost:3000/api/analyze-prompt', {
      method: 'POST',
      body: JSON.stringify({ prompt: '' })
    })

    const response = await POST(request)
    const data = await response.json()

    expect(response.status).toBe(400)
    expect(data).toHaveProperty('error')
    expect(data.error).toBe('Invalid prompt provided')
  })

  it('should return 400 for missing prompt', async () => {
    const request = new NextRequest('http://localhost:3000/api/analyze-prompt', {
      method: 'POST',
      body: JSON.stringify({})
    })

    const response = await POST(request)
    const data = await response.json()

    expect(response.status).toBe(400)
    expect(data).toHaveProperty('error')
  })

  it('should return 500 when API key is not configured', async () => {
    delete process.env.ANTHROPIC_API_KEY

    const request = new NextRequest('http://localhost:3000/api/analyze-prompt', {
      method: 'POST',
      body: JSON.stringify({ prompt: 'Test prompt' })
    })

    const response = await POST(request)
    const data = await response.json()

    expect(response.status).toBe(500)
    expect(data).toHaveProperty('error')
    expect(data.error).toBe('API key not configured')
  })

  it('should calculate grade correctly', async () => {
    const request = new NextRequest('http://localhost:3000/api/analyze-prompt', {
      method: 'POST',
      body: JSON.stringify({ prompt: 'Write an essay' })
    })

    const response = await POST(request)
    const data = await response.json()

    expect(data.grade).toBeDefined()
    expect(typeof data.grade).toBe('string')
    // With overall score of 78, grade should be B-
    expect(data.grade).toBe('B-')
  })

  it('should handle malformed JSON response from Claude', async () => {
    const Anthropic = require('@anthropic-ai/sdk').default
    const mockCreate = jest.fn().mockResolvedValue({
      content: [{
        type: 'text',
        text: '```json\n{"clarity": 80, "specificity": 75}\n```'
      }]
    })
    
    Anthropic.mockImplementation(() => ({
      messages: { create: mockCreate }
    }))

    const request = new NextRequest('http://localhost:3000/api/analyze-prompt', {
      method: 'POST',
      body: JSON.stringify({ prompt: 'Test prompt' })
    })

    const response = await POST(request)
    const data = await response.json()

    expect(response.status).toBe(200)
    expect(data).toHaveProperty('clarity', 80)
    expect(data).toHaveProperty('specificity', 75)
    expect(data).toHaveProperty('grade')
  })
})