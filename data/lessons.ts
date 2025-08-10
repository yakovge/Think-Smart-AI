import { Lesson } from '@/types'
import { 
  Brain, 
  Target, 
  Shield, 
  Eye, 
  MessageSquare, 
  Zap, 
  Lock, 
  Star,
  AlertTriangle,
  CheckCircle,
  Lightbulb
} from 'lucide-react'

export const lessons: Lesson[] = [
  {
    id: 'ai-basics',
    title: 'What is AI?',
    description: 'Learn the fundamentals of artificial intelligence and how it works',
    duration: '5 min',
    difficulty: 'Beginner',
    category: 'Fundamentals',
    icon: Brain,
    color: 'from-blue-500 to-cyan-500',
    completed: false,
    locked: false,
    videoUrl: '/videos/ai-basics.mp4',
    prerequisites: [],
    tags: ['ai', 'fundamentals', 'basics'],
    quiz: [
      {
        id: 'q1',
        question: 'What does AI stand for?',
        options: ['Artificial Intelligence', 'Automated Information', 'Advanced Internet', 'Automated Intelligence'],
        correctAnswer: 0,
        explanation: 'AI stands for Artificial Intelligence - the simulation of human intelligence by machines.',
        points: 10
      },
      {
        id: 'q2',
        question: 'Which of these is NOT a type of AI?',
        options: ['Machine Learning', 'Deep Learning', 'Natural Language Processing', 'Human Learning'],
        correctAnswer: 3,
        explanation: 'Human Learning is not a type of AI. The other options are all AI technologies.',
        points: 15
      }
    ]
  },
  {
    id: 'prompting-101',
    title: 'AI Prompting 101',
    description: 'Master the art of writing effective prompts for AI tools',
    duration: '8 min',
    difficulty: 'Beginner',
    category: 'Skills',
    icon: Target,
    color: 'from-green-500 to-emerald-500',
    completed: false,
    locked: false,
    videoUrl: '/videos/prompting-101.mp4',
    prerequisites: ['ai-basics'],
    tags: ['prompting', 'skills', 'communication'],
    quiz: [
      {
        id: 'q1',
        question: 'What makes a good AI prompt?',
        options: ['Being very vague', 'Being specific and clear', 'Using technical jargon', 'Being very long'],
        correctAnswer: 1,
        explanation: 'Good AI prompts are specific, clear, and provide enough context for the AI to understand what you want.',
        points: 20
      },
      {
        id: 'q2',
        question: 'Which prompt is better?',
        options: [
          'Write something about AI',
          'Write a 200-word blog post about AI safety for high school students'
        ],
        correctAnswer: 1,
        explanation: 'The second prompt is more specific and provides clear parameters.',
        points: 25
      }
    ]
  },
  {
    id: 'hallucinations',
    title: 'AI Hallucinations',
    description: 'Understand why AI sometimes makes things up and how to spot it',
    duration: '6 min',
    difficulty: 'Intermediate',
    category: 'Ethics',
    icon: AlertTriangle,
    color: 'from-orange-500 to-red-500',
    completed: false,
    locked: false,
    videoUrl: '/videos/hallucinations.mp4',
    prerequisites: ['ai-basics'],
    tags: ['hallucinations', 'ethics', 'critical-thinking'],
    quiz: [
      {
        id: 'q1',
        question: 'What is an AI hallucination?',
        options: ['When AI gets tired', 'When AI makes up false information', 'When AI has a bug', 'When AI is too slow'],
        correctAnswer: 1,
        explanation: 'AI hallucinations occur when AI systems generate false or misleading information that seems plausible.',
        points: 30
      },
      {
        id: 'q2',
        question: 'How can you spot AI hallucinations?',
        options: [
          'Always trust AI completely',
          'Fact-check important information',
          'Ignore AI responses',
          'Use multiple AI systems'
        ],
        correctAnswer: 1,
        explanation: 'Fact-checking important information from reliable sources is the best way to spot hallucinations.',
        points: 35
      }
    ]
  },
  {
    id: 'ai-ethics',
    title: 'AI Ethics & Bias',
    description: 'Learn about ethical considerations and bias in AI systems',
    duration: '7 min',
    difficulty: 'Intermediate',
    category: 'Ethics',
    icon: Shield,
    color: 'from-purple-500 to-pink-500',
    completed: false,
    locked: false,
    videoUrl: '/videos/ai-ethics.mp4',
    prerequisites: ['ai-basics', 'hallucinations'],
    tags: ['ethics', 'bias', 'responsibility'],
    quiz: [
      {
        id: 'q1',
        question: 'What is AI bias?',
        options: [
          'When AI prefers certain groups',
          'When AI is unfair to certain groups',
          'When AI makes mistakes',
          'When AI is too slow'
        ],
        correctAnswer: 1,
        explanation: 'AI bias occurs when AI systems treat certain groups unfairly due to biased training data.',
        points: 40
      }
    ]
  },
  {
    id: 'deepfake-detection',
    title: 'Deepfake Detection',
    description: 'Learn to identify AI-generated images and videos',
    duration: '9 min',
    difficulty: 'Advanced',
    category: 'Skills',
    icon: Eye,
    color: 'from-indigo-500 to-purple-500',
    completed: false,
    locked: false,
    videoUrl: '/videos/deepfake-detection.mp4',
    prerequisites: ['ai-basics', 'ai-ethics'],
    tags: ['deepfake', 'detection', 'media-literacy'],
    quiz: [
      {
        id: 'q1',
        question: 'What are common signs of deepfakes?',
        options: [
          'Perfect quality images',
          'Unnatural eye reflections',
          'High resolution',
          'Professional lighting'
        ],
        correctAnswer: 1,
        explanation: 'Unnatural eye reflections, inconsistent lighting, and strange facial movements are common deepfake signs.',
        points: 50
      }
    ]
  },
  {
    id: 'critical-thinking',
    title: 'Critical Thinking with AI',
    description: 'Develop critical thinking skills when using AI tools',
    duration: '10 min',
    difficulty: 'Advanced',
    category: 'Skills',
    icon: Lightbulb,
    color: 'from-yellow-500 to-orange-500',
    completed: false,
    locked: false,
    videoUrl: '/videos/critical-thinking.mp4',
    prerequisites: ['ai-basics', 'prompting-101', 'hallucinations'],
    tags: ['critical-thinking', 'analysis', 'evaluation'],
    quiz: [
      {
        id: 'q1',
        question: 'What is the first step in critical thinking with AI?',
        options: [
          'Trust the AI completely',
          'Question the AI response',
          'Use multiple AI systems',
          'Ignore AI limitations'
        ],
        correctAnswer: 1,
        explanation: 'Always question and evaluate AI responses rather than accepting them at face value.',
        points: 60
      }
    ]
  }
]

// Helper functions for lesson management
export const getLessonById = (id: string): Lesson | undefined => {
  return lessons.find(lesson => lesson.id === id)
}

export const getLessonsByCategory = (category: string): Lesson[] => {
  return lessons.filter(lesson => lesson.category === category)
}

export const getLessonsByDifficulty = (difficulty: Lesson['difficulty']): Lesson[] => {
  return lessons.filter(lesson => lesson.difficulty === difficulty)
}

export const getAvailableLessons = (completedLessons: string[]): Lesson[] => {
  return lessons.filter(lesson => {
    if (lesson.locked) return false
    if (completedLessons.includes(lesson.id)) return true
    
    // Check prerequisites
    if (lesson.prerequisites.length === 0) return true
    return lesson.prerequisites.every(prereq => completedLessons.includes(prereq))
  })
}

export const getNextLesson = (completedLessons: string[]): Lesson | undefined => {
  const available = getAvailableLessons(completedLessons)
  return available.find(lesson => !completedLessons.includes(lesson.id))
}

export const getLessonProgress = (completedLessons: string[]): number => {
  return Math.round((completedLessons.length / lessons.length) * 100)
}

export const getTotalPoints = (completedLessons: string[]): number => {
  return lessons
    .filter(lesson => completedLessons.includes(lesson.id))
    .reduce((total, lesson) => {
      const quizPoints = lesson.quiz?.reduce((sum, question) => sum + question.points, 0) || 0
      return total + quizPoints + 100 // Base completion points
    }, 0)
} 