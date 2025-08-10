import { FactQuestion, FactCheckingLevel } from '@/types'

// Level configuration with progressive difficulty
export const FACT_CHECKING_LEVELS: FactCheckingLevel[] = [
  {
    level: 1,
    name: "Fact Finder",
    description: "Basic facts that everyone should know",
    difficulty: "Very Easy",
    unlocked: true,
    completed: false,
    bestScore: 0,
    bestAccuracy: 0,
    totalAttempts: 0,
    questionsPerLevel: 10,
    timePerQuestion: 15,
    pointsPerCorrect: 100,
    topics: ["Basic geography", "Simple math", "Common knowledge"]
  },
  {
    level: 2,
    name: "Knowledge Seeker",
    description: "Elementary facts and figures",
    difficulty: "Easy",
    unlocked: false,
    completed: false,
    bestScore: 0,
    bestAccuracy: 0,
    totalAttempts: 0,
    questionsPerLevel: 10,
    timePerQuestion: 14,
    pointsPerCorrect: 110,
    topics: ["World capitals", "Basic science", "Historical dates"]
  },
  {
    level: 3,
    name: "Truth Tracker",
    description: "Intermediate general knowledge",
    difficulty: "Easy-Medium",
    unlocked: false,
    completed: false,
    bestScore: 0,
    bestAccuracy: 0,
    totalAttempts: 0,
    questionsPerLevel: 10,
    timePerQuestion: 13,
    pointsPerCorrect: 120,
    topics: ["Science principles", "Famous people", "Geography details"]
  },
  {
    level: 4,
    name: "Fact Checker",
    description: "More challenging facts and claims",
    difficulty: "Medium",
    unlocked: false,
    completed: false,
    bestScore: 0,
    bestAccuracy: 0,
    totalAttempts: 0,
    questionsPerLevel: 10,
    timePerQuestion: 12,
    pointsPerCorrect: 130,
    topics: ["Technology", "Complex history", "Detailed science"]
  },
  {
    level: 5,
    name: "Reality Reviewer",
    description: "Statistics and complex information",
    difficulty: "Medium",
    unlocked: false,
    completed: false,
    bestScore: 0,
    bestAccuracy: 0,
    totalAttempts: 0,
    questionsPerLevel: 10,
    timePerQuestion: 11,
    pointsPerCorrect: 140,
    topics: ["Statistics", "Advanced science", "Complex facts"]
  },
  {
    level: 6,
    name: "Information Inspector",
    description: "Specialized knowledge and detailed facts",
    difficulty: "Medium-Hard",
    unlocked: false,
    completed: false,
    bestScore: 0,
    bestAccuracy: 0,
    totalAttempts: 0,
    questionsPerLevel: 10,
    timePerQuestion: 10,
    pointsPerCorrect: 150,
    topics: ["Specialized topics", "Research findings", "Detailed statistics"]
  },
  {
    level: 7,
    name: "Truth Detective",
    description: "Expert-level facts and subtle distinctions",
    difficulty: "Hard",
    unlocked: false,
    completed: false,
    bestScore: 0,
    bestAccuracy: 0,
    totalAttempts: 0,
    questionsPerLevel: 10,
    timePerQuestion: 9,
    pointsPerCorrect: 160,
    topics: ["Expert knowledge", "Subtle distinctions", "Advanced concepts"]
  },
  {
    level: 8,
    name: "Misinformation Hunter",
    description: "Advanced fact-checking with complex claims",
    difficulty: "Hard",
    unlocked: false,
    completed: false,
    bestScore: 0,
    bestAccuracy: 0,
    totalAttempts: 0,
    questionsPerLevel: 10,
    timePerQuestion: 8,
    pointsPerCorrect: 170,
    topics: ["Advanced research", "Complex claims", "Professional knowledge"]
  },
  {
    level: 9,
    name: "Verification Master",
    description: "Cutting-edge knowledge and recent developments",
    difficulty: "Very Hard",
    unlocked: false,
    completed: false,
    bestScore: 0,
    bestAccuracy: 0,
    totalAttempts: 0,
    questionsPerLevel: 10,
    timePerQuestion: 7,
    pointsPerCorrect: 180,
    topics: ["Recent research", "Specialized fields", "Latest developments"]
  },
  {
    level: 10,
    name: "Ultimate Truth Master",
    description: "The most challenging facts and expert-level knowledge",
    difficulty: "Expert",
    unlocked: false,
    completed: false,
    bestScore: 0,
    bestAccuracy: 0,
    totalAttempts: 0,
    questionsPerLevel: 10,
    timePerQuestion: 6,
    pointsPerCorrect: 200,
    topics: ["PhD-level knowledge", "Cutting-edge research", "Expert distinctions"]
  }
]

// Generate facts from Claude API
export async function generateFactQuestion(
  level: number, 
  questionIndex: number, 
  previousFacts: string[] = []
): Promise<FactQuestion> {
  try {
    const response = await fetch('/api/generate-fact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        level,
        questionIndex,
        previousFacts
      })
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const factData = await response.json()
    const levelConfig = FACT_CHECKING_LEVELS[level - 1]
    
    const question: FactQuestion = {
      id: `fact_${level}_${questionIndex}_${Date.now()}`,
      fact: factData.fact,
      isTrue: factData.isTrue,
      level: level,
      category: factData.category,
      explanation: factData.explanation,
      source: factData.source,
      confidence: factData.confidence,
      timeLimit: levelConfig.timePerQuestion,
      answered: false
    }

    return question
  } catch (error) {
    console.error('Error generating fact:', error)
    // Fallback question if API fails
    return generateFallbackQuestion(level, questionIndex)
  }
}

// Fallback questions if the API fails
function generateFallbackQuestion(level: number, questionIndex: number): FactQuestion {
  const fallbackQuestions = [
    {
      fact: "The Earth is flat.",
      isTrue: false,
      category: "Science & Technology",
      explanation: "The Earth is approximately spherical, not flat. This has been scientifically proven through multiple methods including satellite imagery, physics, and direct observation.",
      source: "Scientific consensus"
    },
    {
      fact: "Water boils at 100°C (212°F) at sea level.",
      isTrue: true,
      category: "Science & Technology", 
      explanation: "This is correct. At standard atmospheric pressure (sea level), water boils at exactly 100°C or 212°F.",
      source: "Physics textbooks"
    },
    {
      fact: "There are 12 months in a year.",
      isTrue: true,
      category: "Mathematics & Statistics",
      explanation: "The Gregorian calendar, used in most of the world, has 12 months in a year.",
      source: "Calendar system"
    },
    {
      fact: "The Great Wall of China is visible from space.",
      isTrue: false,
      category: "History & Geography",
      explanation: "This is a common myth. The Great Wall of China is not visible from space with the naked eye, according to astronauts who have been to space.",
      source: "NASA and astronaut reports"
    }
  ]

  const fallback = fallbackQuestions[questionIndex % fallbackQuestions.length]
  const levelConfig = FACT_CHECKING_LEVELS[level - 1] || FACT_CHECKING_LEVELS[0]

  return {
    id: `fallback_${level}_${questionIndex}_${Date.now()}`,
    fact: fallback.fact,
    isTrue: fallback.isTrue,
    level: level,
    category: fallback.category,
    explanation: fallback.explanation,
    source: fallback.source,
    confidence: 95,
    timeLimit: levelConfig.timePerQuestion,
    answered: false
  }
}

// Generate all questions for a level
export async function generateLevelQuestions(level: number): Promise<FactQuestion[]> {
  const questions: FactQuestion[] = []
  const previousFacts: string[] = []

  for (let i = 0; i < 10; i++) {
    try {
      const question = await generateFactQuestion(level, i, previousFacts)
      questions.push(question)
      previousFacts.push(question.fact)
      
      // Add a small delay to avoid rate limiting
      await new Promise(resolve => setTimeout(resolve, 100))
    } catch (error) {
      console.error(`Error generating question ${i + 1}:`, error)
      const fallback = generateFallbackQuestion(level, i)
      questions.push(fallback)
      previousFacts.push(fallback.fact)
    }
  }

  return questions
}

// Calculate score based on correct answers, speed, and streak
export function calculateScore(
  correctAnswers: number,
  totalQuestions: number,
  averageResponseTime: number,
  bestStreak: number,
  level: number
): number {
  const levelConfig = FACT_CHECKING_LEVELS[level - 1]
  const baseScore = correctAnswers * levelConfig.pointsPerCorrect
  
  // Speed bonus: faster answers get more points
  const timeLimit = levelConfig.timePerQuestion
  const speedBonus = Math.max(0, (timeLimit - averageResponseTime) * 10)
  
  // Streak bonus: longer streaks get exponential bonus
  const streakBonus = Math.pow(bestStreak, 1.5) * 20
  
  // Accuracy bonus: higher accuracy gets bonus points
  const accuracy = totalQuestions > 0 ? correctAnswers / totalQuestions : 0
  const accuracyBonus = accuracy >= 0.8 ? Math.pow(accuracy, 2) * 200 : 0
  
  return Math.round(baseScore + speedBonus + streakBonus + accuracyBonus)
}

// Calculate accuracy percentage
export function calculateAccuracy(correctAnswers: number, totalQuestions: number): number {
  if (totalQuestions === 0) return 0
  return Math.round((correctAnswers / totalQuestions) * 100)
}

// Check if a level is unlocked based on progress
export function isLevelUnlocked(level: number, completedLevels: number[]): boolean {
  if (level === 1) return true
  return completedLevels.includes(level - 1)
}

// Get level requirements for unlocking
export function getLevelRequirements(level: number): string {
  if (level === 1) return "Available"
  return `Complete Level ${level - 1}`
}

// Format time in minutes and seconds
export function formatTime(seconds: number): string {
  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = seconds % 60
  return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`
}

// Get difficulty color for UI
export function getDifficultyColor(difficulty: string): string {
  const colors = {
    'Very Easy': 'text-green-600 bg-green-100',
    'Easy': 'text-green-600 bg-green-100',
    'Easy-Medium': 'text-yellow-600 bg-yellow-100',
    'Medium': 'text-yellow-600 bg-yellow-100',
    'Medium-Hard': 'text-orange-600 bg-orange-100',
    'Hard': 'text-red-600 bg-red-100',
    'Very Hard': 'text-red-600 bg-red-100',
    'Expert': 'text-purple-600 bg-purple-100'
  }
  return colors[difficulty as keyof typeof colors] || 'text-gray-600 bg-gray-100'
}

// Get level completion status
export function getLevelStatus(level: FactCheckingLevel, completedLevels: number[]): 'locked' | 'available' | 'completed' {
  if (!isLevelUnlocked(level.level, completedLevels)) return 'locked'
  if (completedLevels.includes(level.level)) return 'completed'
  return 'available'
}

// Calculate overall progress percentage
export function getOverallProgress(completedLevels: number[], totalLevels: number = 10): number {
  return Math.round((completedLevels.length / totalLevels) * 100)
}