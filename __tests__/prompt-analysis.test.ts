import { analyzePromptWithAI, detectCategory, getPromptCategories } from '@/utils/ai-agent'

describe('Prompt Analysis', () => {
  describe('Category Detection', () => {
    it('should detect writing category', () => {
      const prompt = 'Write an essay about climate change'
      expect(detectCategory(prompt)).toBe('writing')
    })

    it('should detect technical category', () => {
      const prompt = 'Write a function to sort an array using quicksort algorithm'
      expect(detectCategory(prompt)).toBe('technical')
    })

    it('should detect analysis category', () => {
      const prompt = 'Analyze the sales data and identify trends'
      expect(detectCategory(prompt)).toBe('analysis')
    })

    it('should detect creative category', () => {
      const prompt = 'Write a creative story about a magical forest'
      expect(detectCategory(prompt)).toBe('creative')
    })

    it('should detect research category', () => {
      const prompt = 'Research the latest findings on renewable energy'
      expect(detectCategory(prompt)).toBe('research')
    })

    it('should default to writing for unclear prompts', () => {
      const prompt = 'Help me with this task'
      expect(detectCategory(prompt)).toBe('writing')
    })
  })

  describe('Prompt Categories', () => {
    it('should return all prompt categories', () => {
      const categories = getPromptCategories()
      expect(categories).toHaveProperty('writing')
      expect(categories).toHaveProperty('analysis')
      expect(categories).toHaveProperty('creative')
      expect(categories).toHaveProperty('technical')
      expect(categories).toHaveProperty('research')
    })

    it('should have proper structure for each category', () => {
      const categories = getPromptCategories()
      Object.values(categories).forEach(category => {
        expect(category).toHaveProperty('name')
        expect(category).toHaveProperty('description')
        expect(category).toHaveProperty('examples')
        expect(category).toHaveProperty('bestPractices')
        expect(Array.isArray(category.examples)).toBe(true)
        expect(Array.isArray(category.bestPractices)).toBe(true)
      })
    })
  })

  describe('AI Analysis (Mock)', () => {
    it('should analyze a simple prompt', async () => {
      const prompt = 'Write a story'
      const result = await analyzePromptWithAI(prompt, false)
      
      expect(result).toHaveProperty('clarity')
      expect(result).toHaveProperty('specificity')
      expect(result).toHaveProperty('context')
      expect(result).toHaveProperty('constraints')
      expect(result).toHaveProperty('tone')
      expect(result).toHaveProperty('structure')
      expect(result).toHaveProperty('overall')
      expect(result).toHaveProperty('category')
      expect(result).toHaveProperty('grade')
      expect(result).toHaveProperty('feedback')
      expect(result).toHaveProperty('suggestions')
      expect(result).toHaveProperty('strengths')
      expect(result).toHaveProperty('improvements')
      expect(result).toHaveProperty('confidence')
    })

    it('should give higher scores for detailed prompts', async () => {
      const simplePrompt = 'Write something'
      const detailedPrompt = 'Write a 1000-word academic essay about the economic impacts of climate change on coastal communities, including at least 5 peer-reviewed sources in APA format, maintaining a formal academic tone suitable for university-level readers'
      
      const simpleResult = await analyzePromptWithAI(simplePrompt, false)
      const detailedResult = await analyzePromptWithAI(detailedPrompt, false)
      
      expect(detailedResult.overall).toBeGreaterThan(simpleResult.overall)
      expect(detailedResult.specificity).toBeGreaterThan(simpleResult.specificity)
      expect(detailedResult.context).toBeGreaterThan(simpleResult.context)
    })

    it('should calculate grades correctly', async () => {
      const excellentPrompt = 'Write a 1500-word research paper analyzing the psychological effects of social media on teenagers aged 13-18. Include at least 10 peer-reviewed sources from the last 5 years, use APA 7th edition citation format, and structure the paper with clear introduction, literature review, analysis, and conclusion sections. Maintain an objective, academic tone appropriate for publication in an undergraduate psychology journal.'
      
      const result = await analyzePromptWithAI(excellentPrompt, false)
      
      expect(result.grade).toBeDefined()
      expect(['A+', 'A', 'A-', 'B+', 'B']).toContain(result.grade)
    })

    it('should provide suggestions for improvement', async () => {
      const vaguePrompt = 'Tell me about AI'
      const result = await analyzePromptWithAI(vaguePrompt, false)
      
      expect(result.suggestions.length).toBeGreaterThan(0)
      expect(result.improvements.length).toBeGreaterThan(0)
    })

    it('should identify strengths in good prompts', async () => {
      const goodPrompt = 'Create a Python function that implements binary search on a sorted array of integers. The function should take a sorted list and a target value as parameters, return the index if found or -1 if not found, include proper error handling for edge cases, and have comprehensive docstring documentation.'
      
      const result = await analyzePromptWithAI(goodPrompt, false)
      
      expect(result.strengths.length).toBeGreaterThan(0)
      expect(result.overall).toBeGreaterThan(70)
    })

    it('should handle edge cases', async () => {
      const emptyPrompt = ''
      const veryShortPrompt = 'Hi'
      const veryLongPrompt = 'a '.repeat(500) + 'test'
      
      // Should not throw errors
      await expect(analyzePromptWithAI(emptyPrompt, false)).resolves.toBeDefined()
      await expect(analyzePromptWithAI(veryShortPrompt, false)).resolves.toBeDefined()
      await expect(analyzePromptWithAI(veryLongPrompt, false)).resolves.toBeDefined()
    })
  })

  describe('Grade Calculation', () => {
    const getGrade = (score: number): string => {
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

    it('should calculate grades correctly', () => {
      expect(getGrade(97)).toBe('A+')
      expect(getGrade(92)).toBe('A')
      expect(getGrade(88)).toBe('A-')
      expect(getGrade(85)).toBe('B+')
      expect(getGrade(81)).toBe('B')
      expect(getGrade(78)).toBe('B-')
      expect(getGrade(75)).toBe('C+')
      expect(getGrade(71)).toBe('C')
      expect(getGrade(68)).toBe('C-')
      expect(getGrade(65)).toBe('D+')
      expect(getGrade(61)).toBe('D')
      expect(getGrade(59)).toBe('F')
      expect(getGrade(0)).toBe('F')
    })
  })
})