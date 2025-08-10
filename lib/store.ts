import { create } from 'zustand'
import { persist, subscribeWithSelector } from 'zustand/middleware'
import { UserProgress, Achievement, GameState, AccessibilitySettings, FactCheckingSession, FactCheckingStats } from '@/types'
import { GAME_CONFIG } from '@/utils/constants'

interface AppState {
  // User data
  userId?: string
  username?: string
  progress: UserProgress
  achievements: Achievement[]
  gameState: GameState
  accessibility: AccessibilitySettings
  
  // Fact-checking game state
  factCheckingSession: FactCheckingSession | null
  factCheckingStats: FactCheckingStats
  
  // UI state
  isLoading: boolean
  currentPage: string
  error: string | null
  
  // Actions
  setUser: (userId: string, username: string) => void
  updateProgress: (updates: Partial<UserProgress>) => void
  unlockAchievement: (achievementId: string) => void
  updateGameState: (updates: Partial<GameState>) => void
  setLoading: (loading: boolean) => void
  setCurrentPage: (page: string) => void
  setError: (error: string | null) => void
  updateAccessibility: (settings: Partial<AccessibilitySettings>) => void
  resetProgress: () => void
  checkAchievements: () => void
  
  // Fact-checking game actions
  startFactCheckingSession: (level: number) => void
  endFactCheckingSession: () => void
  updateFactCheckingSession: (updates: Partial<FactCheckingSession>) => void
  updateFactCheckingStats: (updates: Partial<FactCheckingStats>) => void
  recordFactAnswer: (questionId: string, userAnswer: boolean, responseTime: number) => void
  completeFactCheckingLevel: (level: number, score: number, accuracy: number) => void
  
  // Computed values
  getTotalScore: () => number
  getCompletedLessons: () => string[]
  getNextLesson: () => string | null
  getAchievementProgress: () => number
  getFactCheckingProgress: () => { currentLevel: number, maxUnlockedLevel: number }
}

const defaultProgress: UserProgress = {
  lessonsCompleted: [],
  scenariosCompleted: [],
  deepfakeRounds: 0,
  promptAttempts: 0,
  totalScore: 0,
  badges: [],
  streak: 0,
  lastActivity: new Date(),
  factCheckingProgress: {
    levelsCompleted: [],
    currentLevel: 1,
    totalCorrectAnswers: 0,
    totalQuestions: 0,
    bestStreaks: {},
    averageAccuracy: 0
  }
}

const defaultAchievements: Achievement[] = [
  {
    id: 'first-lesson',
    name: 'First Steps',
    description: 'Complete your first lesson',
    icon: '🎓',
    unlocked: false,
    category: 'learning',
    points: 50,
  },
  {
    id: 'scenario-master',
    name: 'Scenario Master',
    description: 'Complete 10 AI scenarios',
    icon: '🧠',
    unlocked: false,
    category: 'skill',
    points: 200,
  },
  {
    id: 'deepfake-detective',
    name: 'Deepfake Detective',
    description: 'Achieve 80% accuracy in deepfake detection',
    icon: '🕵️',
    unlocked: false,
    category: 'mastery',
    points: 300,
  },
  {
    id: 'prompt-wizard',
    name: 'Prompt Wizard',
    description: 'Get 5 excellent prompt ratings',
    icon: '✨',
    unlocked: false,
    category: 'skill',
    points: 250,
  },
  {
    id: 'escape-master',
    name: 'Escape Master',
    description: 'Complete the AI Escape Room',
    icon: '🔓',
    unlocked: false,
    category: 'mastery',
    points: 500,
  },
  {
    id: 'streak-champion',
    name: 'Streak Champion',
    description: 'Maintain a 7-day learning streak',
    icon: '🔥',
    unlocked: false,
    category: 'special',
    points: 100,
  },
  {
    id: 'fact-checker-novice',
    name: 'Fact Checker Novice',
    description: 'Complete your first fact-checking level',
    icon: '🔍',
    unlocked: false,
    category: 'learning',
    points: 75,
  },
  {
    id: 'fact-checker-expert',
    name: 'Fact Checker Expert',
    description: 'Complete all 10 fact-checking levels',
    icon: '🏆',
    unlocked: false,
    category: 'mastery',
    points: 500,
  },
  {
    id: 'accuracy-master',
    name: 'Accuracy Master',
    description: 'Achieve 90% accuracy across all levels',
    icon: '🎯',
    unlocked: false,
    category: 'skill',
    points: 300,
  },
  {
    id: 'speed-demon',
    name: 'Speed Demon',
    description: 'Answer 10 questions in under 5 seconds each',
    icon: '⚡',
    unlocked: false,
    category: 'skill',
    points: 200,
  },
]

const defaultGameState: GameState = {
  currentLevel: 1,
  experience: 0,
  coins: 0,
  inventory: [],
  currentLesson: undefined,
  currentScenario: undefined,
  deepfakeScore: 0,
  promptScore: 0,
  escapeRoomProgress: {
    solvedPuzzles: [],
    timeRemaining: GAME_CONFIG.escapeRoom.timeLimit,
    hintsUsed: 0,
    completed: false,
  },
}

const defaultAccessibility: AccessibilitySettings = {
  dyslexicFont: false,
  highContrast: false,
  reducedMotion: false,
  fontSize: 'medium',
  soundEnabled: true,
  keyboardNavigation: false,
  dyslexiaFriendly: false,
}

const defaultFactCheckingStats: FactCheckingStats = {
  totalPlayed: 0,
  totalCorrect: 0,
  totalQuestions: 0,
  overallAccuracy: 0,
  averageResponseTime: 0,
  levelStats: {},
  categoryStats: {}
}

export const useAppStore = create<AppState>()(
  persist(
    subscribeWithSelector((set, get) => ({
      // Initial state
      progress: defaultProgress,
      achievements: defaultAchievements,
      gameState: defaultGameState,
      accessibility: defaultAccessibility,
      factCheckingSession: null,
      factCheckingStats: defaultFactCheckingStats,
      isLoading: false,
      currentPage: '/',
      error: null,

      // Actions
      setUser: (userId: string, username: string) => {
        set({ userId, username })
      },

      updateProgress: (updates: Partial<UserProgress>) => {
        set((state) => ({
          progress: {
            ...state.progress,
            ...updates,
            lastActivity: new Date(),
          },
        }))
        
        // Check for achievements after progress update
        setTimeout(() => {
          get().checkAchievements()
        }, 0)
      },

      unlockAchievement: (achievementId: string) => {
        set((state) => ({
          achievements: state.achievements.map((achievement) =>
            achievement.id === achievementId
              ? {
                  ...achievement,
                  unlocked: true,
                  unlockedAt: new Date(),
                }
              : achievement
          ),
        }))
      },

      updateGameState: (updates: Partial<GameState>) => {
        set((state) => ({
          gameState: {
            ...state.gameState,
            ...updates,
          },
        }))
      },

      setLoading: (loading: boolean) => {
        set({ isLoading: loading })
      },

      setCurrentPage: (page: string) => {
        set({ currentPage: page })
      },

      setError: (error: string | null) => {
        set({ error })
      },

      updateAccessibility: (settings: Partial<AccessibilitySettings>) => {
        set((state) => ({
          accessibility: {
            ...state.accessibility,
            ...settings,
          },
        }))
      },

      resetProgress: () => {
        set({
          progress: defaultProgress,
          achievements: defaultAchievements,
          gameState: defaultGameState,
          factCheckingSession: null,
          factCheckingStats: defaultFactCheckingStats,
        })
      },

      // Fact-checking game actions
      startFactCheckingSession: (level: number) => {
        const sessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
        const newSession: FactCheckingSession = {
          id: sessionId,
          level,
          questions: [],
          currentQuestionIndex: 0,
          score: 0,
          lives: 3,
          maxLives: 3,
          startTime: new Date(),
          completed: false,
          streak: 0,
          accuracy: 0,
          totalTime: 0
        }
        set({ factCheckingSession: newSession })
      },

      endFactCheckingSession: () => {
        const { factCheckingSession } = get()
        if (factCheckingSession && !factCheckingSession.completed) {
          set({
            factCheckingSession: {
              ...factCheckingSession,
              endTime: new Date(),
              completed: true,
              totalTime: Date.now() - factCheckingSession.startTime.getTime()
            }
          })
        }
      },

      updateFactCheckingSession: (updates: Partial<FactCheckingSession>) => {
        set((state) => ({
          factCheckingSession: state.factCheckingSession ? {
            ...state.factCheckingSession,
            ...updates
          } : null
        }))
      },

      updateFactCheckingStats: (updates: Partial<FactCheckingStats>) => {
        set((state) => ({
          factCheckingStats: {
            ...state.factCheckingStats,
            ...updates
          }
        }))
      },

      recordFactAnswer: (questionId: string, userAnswer: boolean, responseTime: number) => {
        const { factCheckingSession, factCheckingStats } = get()
        if (!factCheckingSession) return

        const currentQuestion = factCheckingSession.questions.find(q => q.id === questionId)
        if (!currentQuestion) return

        const isCorrect = userAnswer === currentQuestion.isTrue
        
        // Update session
        const updatedQuestions = factCheckingSession.questions.map(q => 
          q.id === questionId ? {
            ...q,
            answered: true,
            userAnswer,
            isCorrect,
            responseTime
          } : q
        )

        const newScore = isCorrect ? factCheckingSession.score + 100 : factCheckingSession.score
        const newStreak = isCorrect ? factCheckingSession.streak + 1 : 0
        const newLives = isCorrect ? factCheckingSession.lives : Math.max(0, factCheckingSession.lives - 1)

        set({
          factCheckingSession: {
            ...factCheckingSession,
            questions: updatedQuestions,
            score: newScore,
            streak: newStreak,
            lives: newLives
          }
        })

        // Update stats
        const newTotalQuestions = factCheckingStats.totalQuestions + 1
        const newTotalCorrect = factCheckingStats.totalCorrect + (isCorrect ? 1 : 0)
        const newOverallAccuracy = newTotalQuestions > 0 ? (newTotalCorrect / newTotalQuestions) * 100 : 0

        // Update category stats
        const categoryStats = { ...factCheckingStats.categoryStats }
        if (!categoryStats[currentQuestion.category]) {
          categoryStats[currentQuestion.category] = { correct: 0, total: 0, accuracy: 0 }
        }
        categoryStats[currentQuestion.category].total += 1
        if (isCorrect) {
          categoryStats[currentQuestion.category].correct += 1
        }
        categoryStats[currentQuestion.category].accuracy = 
          (categoryStats[currentQuestion.category].correct / categoryStats[currentQuestion.category].total) * 100

        get().updateFactCheckingStats({
          totalQuestions: newTotalQuestions,
          totalCorrect: newTotalCorrect,
          overallAccuracy: newOverallAccuracy,
          categoryStats
        })
      },

      completeFactCheckingLevel: (level: number, score: number, accuracy: number) => {
        const { progress } = get()
        const levelsCompleted = [...progress.factCheckingProgress.levelsCompleted]
        if (!levelsCompleted.includes(level)) {
          levelsCompleted.push(level)
        }

        // Update progress
        get().updateProgress({
          factCheckingProgress: {
            ...progress.factCheckingProgress,
            levelsCompleted,
            currentLevel: Math.max(progress.factCheckingProgress.currentLevel, level + 1)
          },
          totalScore: progress.totalScore + score
        })

        // Update level stats
        const { factCheckingStats } = get()
        const levelStats = { ...factCheckingStats.levelStats }
        if (!levelStats[level]) {
          levelStats[level] = {
            attempts: 0,
            completed: 0,
            bestScore: 0,
            averageAccuracy: 0,
            bestStreak: 0
          }
        }
        levelStats[level].attempts += 1
        levelStats[level].completed += 1
        levelStats[level].bestScore = Math.max(levelStats[level].bestScore, score)
        levelStats[level].averageAccuracy = 
          ((levelStats[level].averageAccuracy * (levelStats[level].completed - 1)) + accuracy) / levelStats[level].completed

        get().updateFactCheckingStats({ levelStats })
        
        // Check achievements
        setTimeout(() => get().checkAchievements(), 100)
      },

      // Achievement checking logic
      checkAchievements: () => {
        const { progress, achievements } = get()
        
        // First lesson achievement
        if (progress.lessonsCompleted.length >= 1) {
          const firstLessonAchievement = achievements.find(a => a.id === 'first-lesson')
          if (firstLessonAchievement && !firstLessonAchievement.unlocked) {
            get().unlockAchievement('first-lesson')
            get().updateProgress({
              totalScore: progress.totalScore + GAME_CONFIG.achievements.firstLesson.points
            })
          }
        }

        // Scenario master achievement
        if (progress.scenariosCompleted.length >= 10) {
          const scenarioAchievement = achievements.find(a => a.id === 'scenario-master')
          if (scenarioAchievement && !scenarioAchievement.unlocked) {
            get().unlockAchievement('scenario-master')
            get().updateProgress({
              totalScore: progress.totalScore + GAME_CONFIG.achievements.scenarioMaster.points
            })
          }
        }

        // Deepfake detective achievement
        if (progress.deepfakeRounds >= 20) {
          const deepfakeAchievement = achievements.find(a => a.id === 'deepfake-detective')
          if (deepfakeAchievement && !deepfakeAchievement.unlocked) {
            get().unlockAchievement('deepfake-detective')
            get().updateProgress({
              totalScore: progress.totalScore + GAME_CONFIG.achievements.deepfakeDetective.points
            })
          }
        }

        // Streak champion achievement
        if (progress.streak >= 7) {
          const streakAchievement = achievements.find(a => a.id === 'streak-champion')
          if (streakAchievement && !streakAchievement.unlocked) {
            get().unlockAchievement('streak-champion')
            get().updateProgress({
              totalScore: progress.totalScore + 100
            })
          }
        }

        // Fact-checking achievements
        if (progress.factCheckingProgress.levelsCompleted.length >= 1) {
          const factNoviceAchievement = achievements.find(a => a.id === 'fact-checker-novice')
          if (factNoviceAchievement && !factNoviceAchievement.unlocked) {
            get().unlockAchievement('fact-checker-novice')
            get().updateProgress({
              totalScore: progress.totalScore + 75
            })
          }
        }

        if (progress.factCheckingProgress.levelsCompleted.length >= 10) {
          const factExpertAchievement = achievements.find(a => a.id === 'fact-checker-expert')
          if (factExpertAchievement && !factExpertAchievement.unlocked) {
            get().unlockAchievement('fact-checker-expert')
            get().updateProgress({
              totalScore: progress.totalScore + 500
            })
          }
        }

        if (progress.factCheckingProgress.averageAccuracy >= 90) {
          const accuracyAchievement = achievements.find(a => a.id === 'accuracy-master')
          if (accuracyAchievement && !accuracyAchievement.unlocked) {
            get().unlockAchievement('accuracy-master')
            get().updateProgress({
              totalScore: progress.totalScore + 300
            })
          }
        }
      },

      // Computed values
      getTotalScore: () => {
        const { progress, achievements } = get()
        const achievementPoints = achievements
          .filter(a => a.unlocked)
          .reduce((sum, a) => sum + a.points, 0)
        return progress.totalScore + achievementPoints
      },

      getCompletedLessons: () => {
        return get().progress.lessonsCompleted
      },

      getNextLesson: () => {
        const { progress } = get()
        const completedLessons = progress.lessonsCompleted
        // This would need to be implemented with lesson data
        return null
      },

      getAchievementProgress: () => {
        const { achievements } = get()
        const unlockedCount = achievements.filter(a => a.unlocked).length
        return Math.round((unlockedCount / achievements.length) * 100)
      },

      getFactCheckingProgress: () => {
        const { progress } = get()
        const currentLevel = progress.factCheckingProgress.currentLevel
        const maxUnlockedLevel = Math.max(1, Math.min(10, currentLevel))
        return { currentLevel, maxUnlockedLevel }
      },
    })),
    {
      name: 'thinksmart-storage',
      partialize: (state) => ({
        progress: state.progress,
        achievements: state.achievements,
        gameState: state.gameState,
        accessibility: state.accessibility,
        factCheckingSession: state.factCheckingSession,
        factCheckingStats: state.factCheckingStats,
        userId: state.userId,
        username: state.username,
      }),
      onRehydrateStorage: () => (state) => {
        if (state) {
          // Check achievements after rehydration
          setTimeout(() => {
            state.checkAchievements()
          }, 0)
        }
      },
    }
  )
)

// Selectors for better performance
export const useProgress = () => useAppStore((state) => state.progress)
export const useAchievements = () => useAppStore((state) => state.achievements)
export const useGameState = () => useAppStore((state) => state.gameState)
export const useAccessibility = () => useAppStore((state) => state.accessibility)
export const useIsLoading = () => useAppStore((state) => state.isLoading)
export const useError = () => useAppStore((state) => state.error)

// Computed selectors
export const useTotalScore = () => useAppStore((state) => state.getTotalScore())
export const useCompletedLessons = () => useAppStore((state) => state.getCompletedLessons())
export const useAchievementProgress = () => useAppStore((state) => state.getAchievementProgress())

// Fact-checking selectors
export const useFactCheckingSession = () => useAppStore((state) => state.factCheckingSession)
export const useFactCheckingStats = () => useAppStore((state) => state.factCheckingStats)
export const useFactCheckingProgress = () => useAppStore((state) => state.getFactCheckingProgress()) 