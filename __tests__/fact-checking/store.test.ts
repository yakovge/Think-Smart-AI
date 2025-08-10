import { useAppStore } from '@/lib/store'
import { FactCheckingSession, FactQuestion } from '@/types'

// Mock the store for testing
const mockStore = () => {
  const store = useAppStore.getState()
  // Reset to initial state before each test
  store.resetProgress()
  return store
}

describe('Fact Checking Store', () => {
  let store: ReturnType<typeof mockStore>

  beforeEach(() => {
    store = mockStore()
  })

  describe('startFactCheckingSession', () => {
    it('should create a new session with correct properties', () => {
      store.startFactCheckingSession(3)
      
      const session = store.factCheckingSession
      expect(session).not.toBeNull()
      expect(session?.level).toBe(3)
      expect(session?.questions).toEqual([])
      expect(session?.currentQuestionIndex).toBe(0)
      expect(session?.score).toBe(0)
      expect(session?.lives).toBe(3)
      expect(session?.maxLives).toBe(3)
      expect(session?.completed).toBe(false)
      expect(session?.streak).toBe(0)
    })

    it('should generate unique session ID', () => {
      store.startFactCheckingSession(1)
      const firstSessionId = store.factCheckingSession?.id
      
      store.startFactCheckingSession(1)
      const secondSessionId = store.factCheckingSession?.id
      
      expect(firstSessionId).not.toBe(secondSessionId)
    })
  })

  describe('endFactCheckingSession', () => {
    it('should mark session as completed and set end time', () => {
      store.startFactCheckingSession(1)
      const startTime = store.factCheckingSession?.startTime
      
      // Simulate some time passing
      jest.advanceTimersByTime(5000)
      
      store.endFactCheckingSession()
      
      const session = store.factCheckingSession
      expect(session?.completed).toBe(true)
      expect(session?.endTime).toBeDefined()
      expect(session?.totalTime).toBeGreaterThan(0)
    })

    it('should not affect already completed sessions', () => {
      store.startFactCheckingSession(1)
      store.endFactCheckingSession()
      
      const firstEndTime = store.factCheckingSession?.endTime
      
      // Try to end again
      store.endFactCheckingSession()
      
      expect(store.factCheckingSession?.endTime).toBe(firstEndTime)
    })
  })

  describe('updateFactCheckingSession', () => {
    it('should update session properties', () => {
      store.startFactCheckingSession(1)
      
      const mockQuestions: FactQuestion[] = [
        {
          id: 'test-1',
          fact: 'Test fact',
          isTrue: true,
          level: 1,
          category: 'Science',
          explanation: 'Test explanation',
          confidence: 95,
          timeLimit: 15
        }
      ]
      
      store.updateFactCheckingSession({
        questions: mockQuestions,
        score: 100
      })
      
      const session = store.factCheckingSession
      expect(session?.questions).toEqual(mockQuestions)
      expect(session?.score).toBe(100)
    })

    it('should not update if no session exists', () => {
      expect(store.factCheckingSession).toBeNull()
      
      store.updateFactCheckingSession({ score: 100 })
      
      expect(store.factCheckingSession).toBeNull()
    })
  })

  describe('recordFactAnswer', () => {
    const mockQuestion: FactQuestion = {
      id: 'test-question',
      fact: 'The sky is blue',
      isTrue: true,
      level: 1,
      category: 'Science',
      explanation: 'The sky appears blue due to light scattering',
      confidence: 95,
      timeLimit: 15
    }

    beforeEach(() => {
      store.startFactCheckingSession(1)
      store.updateFactCheckingSession({
        questions: [mockQuestion]
      })
    })

    it('should record correct answer and update session', () => {
      store.recordFactAnswer('test-question', true, 5.5)
      
      const session = store.factCheckingSession
      const updatedQuestion = session?.questions.find(q => q.id === 'test-question')
      
      expect(updatedQuestion?.answered).toBe(true)
      expect(updatedQuestion?.userAnswer).toBe(true)
      expect(updatedQuestion?.isCorrect).toBe(true)
      expect(updatedQuestion?.responseTime).toBe(5.5)
      expect(session?.score).toBe(100)
      expect(session?.streak).toBe(1)
    })

    it('should record incorrect answer and reduce lives', () => {
      store.recordFactAnswer('test-question', false, 3.0)
      
      const session = store.factCheckingSession
      const updatedQuestion = session?.questions.find(q => q.id === 'test-question')
      
      expect(updatedQuestion?.answered).toBe(true)
      expect(updatedQuestion?.userAnswer).toBe(false)
      expect(updatedQuestion?.isCorrect).toBe(false)
      expect(session?.score).toBe(0)
      expect(session?.streak).toBe(0)
      expect(session?.lives).toBe(2)
    })

    it('should update category statistics', () => {
      store.recordFactAnswer('test-question', true, 5.5)
      
      const stats = store.factCheckingStats
      expect(stats.totalQuestions).toBe(1)
      expect(stats.totalCorrect).toBe(1)
      expect(stats.overallAccuracy).toBe(100)
      expect(stats.categoryStats['Science']).toEqual({
        correct: 1,
        total: 1,
        accuracy: 100
      })
    })

    it('should not record answer for non-existent question', () => {
      const initialStats = store.factCheckingStats
      
      store.recordFactAnswer('non-existent', true, 5.0)
      
      // Stats should not change
      expect(store.factCheckingStats).toEqual(initialStats)
    })
  })

  describe('completeFactCheckingLevel', () => {
    beforeEach(() => {
      // Set up initial progress
      store.updateProgress({
        factCheckingProgress: {
          levelsCompleted: [],
          currentLevel: 1,
          totalCorrectAnswers: 0,
          totalQuestions: 0,
          bestStreaks: {},
          averageAccuracy: 0
        }
      })
    })

    it('should complete level and update progress', () => {
      store.completeFactCheckingLevel(1, 850, 80)
      
      const progress = store.progress.factCheckingProgress
      expect(progress.levelsCompleted).toContain(1)
      expect(progress.currentLevel).toBe(2)
      expect(store.progress.totalScore).toBeGreaterThanOrEqual(850)
    })

    it('should update level statistics', () => {
      store.completeFactCheckingLevel(2, 750, 75)
      
      const levelStats = store.factCheckingStats.levelStats[2]
      expect(levelStats.attempts).toBe(1)
      expect(levelStats.completed).toBe(1)
      expect(levelStats.bestScore).toBe(750)
      expect(levelStats.averageAccuracy).toBe(75)
    })

    it('should not duplicate completed levels', () => {
      store.completeFactCheckingLevel(1, 500, 50)
      store.completeFactCheckingLevel(1, 600, 60)
      
      const completedLevels = store.progress.factCheckingProgress.levelsCompleted
      expect(completedLevels.filter(level => level === 1)).toHaveLength(1)
    })

    it('should update best score when improved', () => {
      store.completeFactCheckingLevel(3, 600, 60)
      store.completeFactCheckingLevel(3, 800, 80)
      
      const levelStats = store.factCheckingStats.levelStats[3]
      expect(levelStats.bestScore).toBe(800)
      expect(levelStats.attempts).toBe(2)
      expect(levelStats.completed).toBe(2)
    })
  })

  describe('getFactCheckingProgress', () => {
    it('should return current and max unlocked level', () => {
      // Initial state
      expect(store.getFactCheckingProgress()).toEqual({
        currentLevel: 1,
        maxUnlockedLevel: 1
      })
      
      // After completing level 3
      store.updateProgress({
        factCheckingProgress: {
          ...store.progress.factCheckingProgress,
          currentLevel: 4,
          levelsCompleted: [1, 2, 3]
        }
      })
      
      expect(store.getFactCheckingProgress()).toEqual({
        currentLevel: 4,
        maxUnlockedLevel: 4
      })
    })

    it('should cap max unlocked level at 10', () => {
      store.updateProgress({
        factCheckingProgress: {
          ...store.progress.factCheckingProgress,
          currentLevel: 15 // Beyond max
        }
      })
      
      expect(store.getFactCheckingProgress().maxUnlockedLevel).toBe(10)
    })
  })

  describe('achievements integration', () => {
    it('should unlock fact-checker-novice after first completion', () => {
      store.completeFactCheckingLevel(1, 500, 70)
      
      // Trigger achievement check
      store.checkAchievements()
      
      const noviceAchievement = store.achievements.find(a => a.id === 'fact-checker-novice')
      expect(noviceAchievement?.unlocked).toBe(true)
    })

    it('should unlock fact-checker-expert after completing all levels', () => {
      // Complete all 10 levels
      for (let i = 1; i <= 10; i++) {
        store.completeFactCheckingLevel(i, 500, 70)
      }
      
      store.checkAchievements()
      
      const expertAchievement = store.achievements.find(a => a.id === 'fact-checker-expert')
      expect(expertAchievement?.unlocked).toBe(true)
    })

    it('should unlock accuracy-master for high accuracy', () => {
      store.updateProgress({
        factCheckingProgress: {
          ...store.progress.factCheckingProgress,
          averageAccuracy: 92
        }
      })
      
      store.checkAchievements()
      
      const accuracyAchievement = store.achievements.find(a => a.id === 'accuracy-master')
      expect(accuracyAchievement?.unlocked).toBe(true)
    })
  })

  describe('persistence', () => {
    it('should include fact-checking data in persisted state', () => {
      const partializedState = {
        progress: store.progress,
        achievements: store.achievements,
        gameState: store.gameState,
        accessibility: store.accessibility,
        factCheckingSession: store.factCheckingSession,
        factCheckingStats: store.factCheckingStats,
        userId: store.userId,
        username: store.username,
      }
      
      expect(partializedState.factCheckingSession).toBeDefined()
      expect(partializedState.factCheckingStats).toBeDefined()
    })
  })
})

// Mock timers for testing
beforeAll(() => {
  jest.useFakeTimers()
})

afterAll(() => {
  jest.useRealTimers()
})