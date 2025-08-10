export interface Scenario {
  id: string
  title: string
  category: 'misinformation' | 'hallucination' | 'bias' | 'correct' | 'ethical-dilemma'
  difficulty: 'easy' | 'medium' | 'hard'
  description: string
  aiResponse: string
  isCorrect: boolean
  fallacyType: 'misinformation' | 'hallucination' | 'bias' | 'none'
  explanation: string
  keyPoints: string[]
  reliableSources: string[]
  sampleExpertAnswer: string
}

export interface ScenarioData {
  scenarios: Scenario[]
  categories: Record<string, string>
  difficultyLevels: Record<string, string>
}

export interface UserResponse {
  scenarioId: string
  isCorrect: boolean
  reasoning: string
  sources: string[]
  score: number
  timestamp: Date
}

export interface UserProgress {
  completedScenarios: string[]
  totalScore: number
  categoryScores: Record<string, number>
  difficultyScores: Record<string, number>
  averageScore: number
  lastActivity: Date
}

export interface ScoringCriteria {
  reasoningDepth: number // 0-10
  accuracy: number // 0-10
  sourceQuality: number // 0-10
  evidenceUse: number // 0-10
  totalScore: number // 0-40
}

export interface FeedbackAnalysis {
  score: number
  feedback: string
  suggestions: string[]
  expertComparison: string
  keyStrengths: string[]
  areasForImprovement: string[]
} 