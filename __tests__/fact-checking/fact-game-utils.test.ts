import { 
  calculateScore, 
  calculateAccuracy, 
  isLevelUnlocked, 
  getLevelRequirements,
  formatTime,
  getDifficultyColor,
  getLevelStatus,
  getOverallProgress,
  FACT_CHECKING_LEVELS
} from '@/utils/fact-game'

describe('Fact Game Utils', () => {
  describe('calculateScore', () => {
    it('should calculate base score correctly', () => {
      const score = calculateScore(8, 10, 5, 0, 1)
      expect(score).toBeGreaterThan(800) // Base score: 8 * 100 = 800
    })

    it('should add speed bonus for faster answers', () => {
      const slowScore = calculateScore(5, 10, 14, 0, 1)
      const fastScore = calculateScore(5, 10, 2, 0, 1)
      expect(fastScore).toBeGreaterThan(slowScore)
    })

    it('should add streak bonus', () => {
      const noStreakScore = calculateScore(5, 10, 5, 0, 1)
      const streakScore = calculateScore(5, 10, 5, 5, 1)
      expect(streakScore).toBeGreaterThan(noStreakScore)
    })

    it('should add accuracy bonus for high accuracy', () => {
      const lowAccuracyScore = calculateScore(6, 10, 5, 0, 1)
      const highAccuracyScore = calculateScore(9, 10, 5, 0, 1)
      expect(highAccuracyScore).toBeGreaterThan(lowAccuracyScore)
    })

    it('should scale with level points', () => {
      const level1Score = calculateScore(5, 10, 5, 0, 1)
      const level10Score = calculateScore(5, 10, 5, 0, 10)
      expect(level10Score).toBeGreaterThan(level1Score)
    })
  })

  describe('calculateAccuracy', () => {
    it('should calculate accuracy percentage correctly', () => {
      expect(calculateAccuracy(8, 10)).toBe(80)
      expect(calculateAccuracy(5, 10)).toBe(50)
      expect(calculateAccuracy(10, 10)).toBe(100)
    })

    it('should handle zero questions', () => {
      expect(calculateAccuracy(0, 0)).toBe(0)
    })

    it('should round to nearest integer', () => {
      expect(calculateAccuracy(7, 9)).toBe(78) // 77.777... rounded to 78
    })
  })

  describe('isLevelUnlocked', () => {
    it('should always unlock level 1', () => {
      expect(isLevelUnlocked(1, [])).toBe(true)
      expect(isLevelUnlocked(1, [2, 3])).toBe(true)
    })

    it('should unlock subsequent levels after completing previous', () => {
      expect(isLevelUnlocked(2, [1])).toBe(true)
      expect(isLevelUnlocked(3, [1, 2])).toBe(true)
      expect(isLevelUnlocked(5, [1, 2, 3, 4])).toBe(true)
    })

    it('should not unlock levels without prerequisites', () => {
      expect(isLevelUnlocked(3, [1])).toBe(false)
      expect(isLevelUnlocked(5, [1, 2, 4])).toBe(false)
    })
  })

  describe('getLevelRequirements', () => {
    it('should return "Available" for level 1', () => {
      expect(getLevelRequirements(1)).toBe('Available')
    })

    it('should return completion requirement for other levels', () => {
      expect(getLevelRequirements(2)).toBe('Complete Level 1')
      expect(getLevelRequirements(5)).toBe('Complete Level 4')
      expect(getLevelRequirements(10)).toBe('Complete Level 9')
    })
  })

  describe('formatTime', () => {
    it('should format seconds correctly', () => {
      expect(formatTime(30)).toBe('0:30')
      expect(formatTime(5)).toBe('0:05')
      expect(formatTime(90)).toBe('1:30')
      expect(formatTime(125)).toBe('2:05')
    })

    it('should pad single digit seconds', () => {
      expect(formatTime(65)).toBe('1:05')
      expect(formatTime(3661)).toBe('61:01')
    })
  })

  describe('getDifficultyColor', () => {
    it('should return correct colors for difficulty levels', () => {
      expect(getDifficultyColor('Very Easy')).toContain('green')
      expect(getDifficultyColor('Easy')).toContain('green')
      expect(getDifficultyColor('Medium')).toContain('yellow')
      expect(getDifficultyColor('Hard')).toContain('red')
      expect(getDifficultyColor('Expert')).toContain('purple')
    })

    it('should return default color for unknown difficulty', () => {
      expect(getDifficultyColor('Unknown')).toContain('gray')
    })
  })

  describe('getLevelStatus', () => {
    const mockLevel = { level: 3, completed: false } as any

    it('should return "locked" for locked levels', () => {
      const status = getLevelStatus(mockLevel, [1])
      expect(status).toBe('locked')
    })

    it('should return "completed" for completed levels', () => {
      const status = getLevelStatus(mockLevel, [1, 2, 3])
      expect(status).toBe('completed')
    })

    it('should return "available" for unlocked but incomplete levels', () => {
      const status = getLevelStatus(mockLevel, [1, 2])
      expect(status).toBe('available')
    })
  })

  describe('getOverallProgress', () => {
    it('should calculate progress percentage correctly', () => {
      expect(getOverallProgress([1, 2, 3], 10)).toBe(30)
      expect(getOverallProgress([1, 2, 3, 4, 5], 10)).toBe(50)
      expect(getOverallProgress([], 10)).toBe(0)
      expect(getOverallProgress([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 10)).toBe(100)
    })

    it('should handle custom total levels', () => {
      expect(getOverallProgress([1, 2], 5)).toBe(40)
    })
  })

  describe('FACT_CHECKING_LEVELS', () => {
    it('should have 10 levels', () => {
      expect(FACT_CHECKING_LEVELS).toHaveLength(10)
    })

    it('should have progressive difficulty', () => {
      expect(FACT_CHECKING_LEVELS[0].difficulty).toBe('Very Easy')
      expect(FACT_CHECKING_LEVELS[9].difficulty).toBe('Expert')
    })

    it('should have decreasing time limits', () => {
      const firstLevelTime = FACT_CHECKING_LEVELS[0].timePerQuestion
      const lastLevelTime = FACT_CHECKING_LEVELS[9].timePerQuestion
      expect(firstLevelTime).toBeGreaterThan(lastLevelTime)
    })

    it('should have increasing points per correct answer', () => {
      const firstLevelPoints = FACT_CHECKING_LEVELS[0].pointsPerCorrect
      const lastLevelPoints = FACT_CHECKING_LEVELS[9].pointsPerCorrect
      expect(lastLevelPoints).toBeGreaterThan(firstLevelPoints)
    })

    it('should have all required properties', () => {
      FACT_CHECKING_LEVELS.forEach(level => {
        expect(level).toHaveProperty('level')
        expect(level).toHaveProperty('name')
        expect(level).toHaveProperty('description')
        expect(level).toHaveProperty('difficulty')
        expect(level).toHaveProperty('questionsPerLevel', 10)
        expect(level).toHaveProperty('topics')
        expect(Array.isArray(level.topics)).toBe(true)
      })
    })
  })
})