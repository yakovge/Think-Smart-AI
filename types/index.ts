// Core application types
export interface User {
  id: string
  username: string
  email: string
  avatar?: string
  createdAt: Date
  lastLogin: Date
}

export interface UserProgress {
  lessonsCompleted: string[]
  scenariosCompleted: string[]
  deepfakeRounds: number
  promptAttempts: number
  totalScore: number
  badges: string[]
  streak: number
  lastActivity: Date
  factCheckingProgress: {
    levelsCompleted: number[]
    currentLevel: number
    totalCorrectAnswers: number
    totalQuestions: number
    bestStreaks: { [level: number]: number }
    averageAccuracy: number
  }
}

export interface Achievement {
  id: string
  name: string
  description: string
  icon: string
  unlocked: boolean
  category: 'learning' | 'skill' | 'mastery' | 'streak' | 'special'
  points: number
  unlockedAt?: Date
}

export interface GameState {
  currentLevel: number
  experience: number
  coins: number
  inventory: string[]
  currentLesson?: string
  currentScenario?: string
  deepfakeScore: number
  promptScore: number
  escapeRoomProgress: {
    solvedPuzzles: string[]
    timeRemaining: number
    hintsUsed: number
    completed: boolean
  }
}

export interface AccessibilitySettings {
  highContrast: boolean
  reducedMotion: boolean
  dyslexiaFriendly: boolean
  fontSize: 'small' | 'medium' | 'large'
  dyslexicFont: boolean
  soundEnabled: boolean
  keyboardNavigation: boolean
}

// Content types
export interface Lesson {
  id: string
  title: string
  description: string
  duration: string
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced'
  category: string
  icon: any
  color: string
  completed: boolean
  locked: boolean
  videoUrl?: string
  prerequisites: string[]
  tags: string[]
  quiz?: QuizQuestion[]
}

export interface QuizQuestion {
  id: string
  question: string
  options: string[]
  correctAnswer: number
  explanation: string
  points: number
}

export interface Puzzle {
  id: string
  title: string
  description: string
  type: 'logic' | 'pattern' | 'word' | 'visual'
  difficulty: 'easy' | 'medium' | 'hard'
  solution: string
  hints: string[]
  points: number
}

export interface Scenario {
  id: string
  title: string
  description: string
  aiResponse: string
  userOptions: string[]
  correctResponse: number
  explanation: string
  category: 'misinformation' | 'bias' | 'hallucination' | 'manipulation'
}

// Deepfake detection types
export interface DeepfakeImage {
  id: string
  url: string
  isReal: boolean
  category: 'person' | 'object' | 'scene'
  difficulty: 'easy' | 'medium' | 'hard'
  clues: string[]
  explanation: string
}

// UI types
export interface Theme {
  mode: 'light' | 'dark' | 'auto'
  primary: string
  secondary: string
}

// API types
export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  limit: number
  hasMore: boolean
}

// Form types
export interface FormField {
  name: string
  label: string
  type: 'text' | 'email' | 'password' | 'textarea' | 'select' | 'checkbox'
  required: boolean
  validation?: {
    minLength?: number
    maxLength?: number
    pattern?: string
    custom?: (value: any) => boolean
  }
}

// Navigation types
export interface NavigationItem {
  label: string
  href: string
  icon?: any
  children?: NavigationItem[]
}

// Analytics types
export interface AnalyticsEvent {
  name: string
  properties?: Record<string, any>
  timestamp: number
  sessionId: string
}

export interface UserAnalytics {
  userId: string
  events: AnalyticsEvent[]
  sessionDuration: number
  pagesVisited: string[]
  lastActivity: Date
}

// Fact-checking game types
export interface FactQuestion {
  id: string
  fact: string
  isTrue: boolean
  level: number
  category: string
  explanation: string
  source?: string
  confidence: number
  timeLimit: number
  answered?: boolean
  userAnswer?: boolean
  isCorrect?: boolean
  responseTime?: number
}

export interface FactCheckingSession {
  id: string
  level: number
  questions: FactQuestion[]
  currentQuestionIndex: number
  score: number
  lives: number
  maxLives: number
  startTime: Date
  endTime?: Date
  completed: boolean
  streak: number
  accuracy: number
  totalTime: number
}

export interface FactCheckingLevel {
  level: number
  name: string
  description: string
  difficulty: string
  unlocked: boolean
  completed: boolean
  bestScore: number
  bestAccuracy: number
  totalAttempts: number
  questionsPerLevel: number
  timePerQuestion: number
  pointsPerCorrect: number
  topics: string[]
}

export interface FactCheckingStats {
  totalPlayed: number
  totalCorrect: number
  totalQuestions: number
  overallAccuracy: number
  averageResponseTime: number
  levelStats: {
    [level: number]: {
      attempts: number
      completed: number
      bestScore: number
      averageAccuracy: number
      bestStreak: number
    }
  }
  categoryStats: {
    [category: string]: {
      correct: number
      total: number
      accuracy: number
    }
  }
} 