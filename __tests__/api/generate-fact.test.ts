import { POST } from '@/app/api/generate-fact/route'
import { NextRequest } from 'next/server'

// Mock the Anthropic SDK
const mockCreate = jest.fn()
jest.mock('@anthropic-ai/sdk', () => {
  return {
    __esModule: true,
    default: jest.fn().mockImplementation(() => ({
      messages: {
        create: mockCreate
      }
    })),
    APIError: class APIError extends Error {
      constructor(public status: number, message: string) {
        super(message)
      }
    }
  }
})

describe('POST /api/generate-fact', () => {
  const originalEnv = process.env

  beforeEach(() => {
    jest.resetModules()
    process.env = { ...originalEnv, ANTHROPIC_API_KEY: 'test-key' }
    mockCreate.mockClear()
  })

  afterEach(() => {
    process.env = originalEnv
  })

  const createRequest = (body: any) => {
    return new NextRequest('http://localhost:3000/api/generate-fact', {
      method: 'POST',
      body: JSON.stringify(body),
      headers: { 'Content-Type': 'application/json' }
    })
  }

  const mockValidResponse = {
    content: [{
      type: 'text',
      text: JSON.stringify({
        fact: "Water boils at 100°C at sea level.",
        isTrue: true,
        difficulty: 2,
        category: "Science & Technology",
        explanation: "This is correct. Water boils at 100°C (212°F) at standard atmospheric pressure.",
        source: "Physics textbooks",
        confidence: 95
      })
    }]
  }

  describe('successful fact generation', () => {
    beforeEach(() => {
      mockCreate.mockResolvedValue(mockValidResponse)
    })

    it('should generate fact for valid level and question index', async () => {
      const request = createRequest({ level: 3, questionIndex: 2 })
      
      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(data).toHaveProperty('fact')
      expect(data).toHaveProperty('isTrue')
      expect(data).toHaveProperty('difficulty')
      expect(data).toHaveProperty('category')
      expect(data).toHaveProperty('explanation')
      expect(data).toHaveProperty('confidence')
      expect(typeof data.isTrue).toBe('boolean')
      expect(data.confidence).toBeGreaterThanOrEqual(80)
    })

    it('should alternate true/false based on question index', async () => {
      // Even indices should be true
      const evenRequest = createRequest({ level: 1, questionIndex: 0 })
      const evenResponse = await POST(evenRequest)
      
      expect(mockCreate).toHaveBeenCalledWith(
        expect.objectContaining({
          system: expect.stringContaining('TRUE fact')
        })
      )

      mockCreate.mockClear()

      // Odd indices should be false
      const oddRequest = createRequest({ level: 1, questionIndex: 1 })
      await POST(oddRequest)
      
      expect(mockCreate).toHaveBeenCalledWith(
        expect.objectContaining({
          system: expect.stringContaining('FALSE fact')
        })
      )
    })

    it('should include previous facts in context', async () => {
      const request = createRequest({
        level: 2,
        questionIndex: 3,
        previousFacts: ['Previous fact 1', 'Previous fact 2']
      })

      await POST(request)

      expect(mockCreate).toHaveBeenCalledWith(
        expect.objectContaining({
          messages: [
            {
              role: 'user',
              content: expect.stringContaining('Previous facts in this session')
            }
          ]
        })
      )
    })

    it('should generate appropriate difficulty for different levels', async () => {
      // Test level 1 (Very Easy)
      const level1Request = createRequest({ level: 1, questionIndex: 0 })
      await POST(level1Request)

      expect(mockCreate).toHaveBeenCalledWith(
        expect.objectContaining({
          system: expect.stringContaining('Very Easy level')
        })
      )

      mockCreate.mockClear()

      // Test level 10 (Expert)
      const level10Request = createRequest({ level: 10, questionIndex: 0 })
      await POST(level10Request)

      expect(mockCreate).toHaveBeenCalledWith(
        expect.objectContaining({
          system: expect.stringContaining('Expert level')
        })
      )
    })

    it('should validate and clean response data', async () => {
      const request = createRequest({ level: 2, questionIndex: 1 })
      
      const response = await POST(request)
      const data = await response.json()

      expect(data.fact).toBe("Water boils at 100°C at sea level.")
      expect(data.isTrue).toBe(true)
      expect(data.difficulty).toBe(2)
      expect(data.confidence).toBe(95)
    })
  })

  describe('input validation', () => {
    beforeEach(() => {
      mockCreate.mockResolvedValue(mockValidResponse)
    })

    it('should reject invalid level (too low)', async () => {
      const request = createRequest({ level: 0, questionIndex: 1 })
      
      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(400)
      expect(data.error).toBe('Invalid level. Must be between 1 and 10.')
    })

    it('should reject invalid level (too high)', async () => {
      const request = createRequest({ level: 11, questionIndex: 1 })
      
      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(400)
      expect(data.error).toBe('Invalid level. Must be between 1 and 10.')
    })

    it('should reject missing level', async () => {
      const request = createRequest({ questionIndex: 1 })
      
      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(400)
      expect(data.error).toBe('Invalid level. Must be between 1 and 10.')
    })
  })

  describe('API key validation', () => {
    it('should return 500 when API key is not configured', async () => {
      delete process.env.ANTHROPIC_API_KEY

      const request = createRequest({ level: 1, questionIndex: 0 })
      
      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(500)
      expect(data.error).toBe('API key not configured')
    })
  })

  describe('error handling', () => {
    it('should handle malformed JSON response from Claude', async () => {
      mockCreate.mockResolvedValue({
        content: [{
          type: 'text',
          text: '```json\n{"fact": "incomplete json"'
        }]
      })

      const request = createRequest({ level: 1, questionIndex: 0 })
      
      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(500)
      expect(data.error).toBe('Failed to generate fact. Please try again.')
    })

    it('should handle clean JSON wrapped in code blocks', async () => {
      const wrappedResponse = {
        content: [{
          type: 'text',
          text: '```json\n' + mockValidResponse.content[0].text + '\n```'
        }]
      }
      mockCreate.mockResolvedValue(wrappedResponse)

      const request = createRequest({ level: 1, questionIndex: 0 })
      
      const response = await POST(request)

      expect(response.status).toBe(200)
    })

    it('should handle missing required fields in response', async () => {
      mockCreate.mockResolvedValue({
        content: [{
          type: 'text',
          text: JSON.stringify({
            fact: "Incomplete response",
            isTrue: true
            // Missing required fields
          })
        }]
      })

      const request = createRequest({ level: 1, questionIndex: 0 })
      
      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(500)
      expect(data.error).toBe('Failed to generate fact. Please try again.')
    })

    it('should handle Anthropic API errors', async () => {
      const Anthropic = require('@anthropic-ai/sdk')
      const error = new Anthropic.APIError(401, 'Unauthorized')
      mockCreate.mockRejectedValue(error)

      const request = createRequest({ level: 1, questionIndex: 0 })
      
      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(401)
      expect(data.error).toBe('Invalid API key. Please check your configuration.')
    })

    it('should handle rate limit errors', async () => {
      const Anthropic = require('@anthropic-ai/sdk')
      const error = new Anthropic.APIError(429, 'Rate limit exceeded')
      mockCreate.mockRejectedValue(error)

      const request = createRequest({ level: 1, questionIndex: 0 })
      
      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(429)
      expect(data.error).toBe('Rate limit exceeded. Please try again later.')
    })

    it('should handle generic errors', async () => {
      mockCreate.mockRejectedValue(new Error('Network error'))

      const request = createRequest({ level: 1, questionIndex: 0 })
      
      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(500)
      expect(data.error).toBe('Failed to generate fact. Please try again.')
    })
  })

  describe('response validation and sanitization', () => {
    it('should ensure isTrue is boolean', async () => {
      mockCreate.mockResolvedValue({
        content: [{
          type: 'text',
          text: JSON.stringify({
            fact: "Test fact",
            isTrue: "true", // String instead of boolean
            difficulty: 1,
            category: "Science",
            explanation: "Test explanation",
            confidence: 90
          })
        }]
      })

      const request = createRequest({ level: 1, questionIndex: 0 })
      
      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(data.isTrue).toBe(true)
      expect(typeof data.isTrue).toBe('boolean')
    })

    it('should clamp difficulty to valid range', async () => {
      mockCreate.mockResolvedValue({
        content: [{
          type: 'text',
          text: JSON.stringify({
            fact: "Test fact",
            isTrue: true,
            difficulty: 15, // Out of range
            category: "Science",
            explanation: "Test explanation",
            confidence: 90
          })
        }]
      })

      const request = createRequest({ level: 5, questionIndex: 0 })
      
      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(data.difficulty).toBe(5) // Should match level
      expect(data.difficulty).toBeGreaterThanOrEqual(1)
      expect(data.difficulty).toBeLessThanOrEqual(10)
    })

    it('should ensure confidence is within valid range', async () => {
      mockCreate.mockResolvedValue({
        content: [{
          type: 'text',
          text: JSON.stringify({
            fact: "Test fact",
            isTrue: true,
            difficulty: 1,
            category: "Science",
            explanation: "Test explanation",
            confidence: 75 // Below minimum
          })
        }]
      })

      const request = createRequest({ level: 1, questionIndex: 0 })
      
      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(data.confidence).toBeGreaterThanOrEqual(80)
      expect(data.confidence).toBeLessThanOrEqual(100)
    })
  })
})