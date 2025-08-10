'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Lock, 
  Unlock, 
  Key, 
  Brain, 
  Lightbulb,
  ArrowLeft,
  Eye,
  MessageSquare,
  Target,
  Zap,
  Trophy,
  AlertTriangle
} from 'lucide-react'
import Link from 'next/link'
import { useAppStore } from '@/lib/store'
import Confetti from '@/components/ui/Confetti'

interface Puzzle {
  id: string
  title: string
  description: string
  type: 'text' | 'logic' | 'pattern' | 'ai-detection'
  difficulty: 'easy' | 'medium' | 'hard'
  solved: boolean
  hint: string
  solution: string
  points: number
}

const puzzles: Puzzle[] = [
  {
    id: 'puzzle-1',
    title: 'The AI Assistant',
    description: 'An AI assistant claims it can predict the future with 100% accuracy. What\'s wrong with this statement?',
    type: 'ai-detection',
    difficulty: 'easy',
    solved: false,
    hint: 'Think about what AI can and cannot do. What makes a prediction "100% accurate"?',
    solution: 'impossible',
    points: 50
  },
  {
    id: 'puzzle-2',
    title: 'The Pattern Code',
    description: 'Complete the pattern: AI, ML, DL, ___, ___, ___',
    type: 'pattern',
    difficulty: 'medium',
    solved: false,
    hint: 'These are abbreviations for AI technologies. Think about what comes after Deep Learning.',
    solution: 'nlp computer vision robotics',
    points: 75
  },
  {
    id: 'puzzle-3',
    title: 'The Logical Fallacy',
    description: 'Identify the logical fallacy: "All AI systems are biased because I saw one biased AI system."',
    type: 'logic',
    difficulty: 'medium',
    solved: false,
    hint: 'This is making a broad conclusion from a single example.',
    solution: 'hasty generalization',
    points: 100
  },
  {
    id: 'puzzle-4',
    title: 'The Prompt Puzzle',
    description: 'Write a prompt that would help an AI write a story about a robot learning emotions, but avoid common prompt mistakes.',
    type: 'text',
    difficulty: 'hard',
    solved: false,
    hint: 'Good prompts are specific, clear, and provide context. Avoid being too vague or too controlling.',
    solution: 'specific clear context',
    points: 150
  }
]

export default function EscapeRoomPage() {
  const [currentPuzzle, setCurrentPuzzle] = useState<Puzzle | null>(null)
  const [userAnswer, setUserAnswer] = useState('')
  const [showHint, setShowHint] = useState(false)
  const [solvedPuzzles, setSolvedPuzzles] = useState<string[]>([])
  const [gameCompleted, setGameCompleted] = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)
  const [timeLeft, setTimeLeft] = useState(600) // 10 minutes
  const [gameStarted, setGameStarted] = useState(false)
  
  const { progress, updateProgress } = useAppStore()

  useEffect(() => {
    if (gameStarted && timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft(prev => prev - 1)
      }, 1000)
      return () => clearInterval(timer)
    }
  }, [gameStarted, timeLeft])

  const startGame = () => {
    setGameStarted(true)
    setTimeLeft(600)
    setSolvedPuzzles([])
    setGameCompleted(false)
  }

  const handlePuzzleSelect = (puzzle: Puzzle) => {
    setCurrentPuzzle(puzzle)
    setUserAnswer('')
    setShowHint(false)
  }

  const checkAnswer = () => {
    if (!currentPuzzle || !userAnswer.trim()) return

    const isCorrect = userAnswer.toLowerCase().includes(currentPuzzle.solution.toLowerCase())
    
    if (isCorrect) {
      setSolvedPuzzles(prev => [...prev, currentPuzzle.id])
      updateProgress({
        totalScore: progress.totalScore + currentPuzzle.points
      })
      
      // Check if all puzzles are solved
      if (solvedPuzzles.length + 1 === puzzles.length) {
        setGameCompleted(true)
        setShowConfetti(true)
        updateProgress({
          totalScore: progress.totalScore + 500 // Bonus for completing
        })
      }
      
      setCurrentPuzzle(null)
      setUserAnswer('')
    }
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const getPuzzleIcon = (type: string) => {
    switch (type) {
      case 'ai-detection':
        return <Eye className="h-5 w-5" />
      case 'logic':
        return <Brain className="h-5 w-5" />
      case 'pattern':
        return <Target className="h-5 w-5" />
      case 'text':
        return <MessageSquare className="h-5 w-5" />
      default:
        return <Lightbulb className="h-5 w-5" />
    }
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy':
        return 'bg-green-100 text-green-700'
      case 'medium':
        return 'bg-yellow-100 text-yellow-700'
      case 'hard':
        return 'bg-red-100 text-red-700'
      default:
        return 'bg-gray-100 text-gray-700'
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 text-white">
      <Confetti isActive={showConfetti} onComplete={() => setShowConfetti(false)} />
      
      {/* Header */}
      <div className="pt-20 pb-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-4">
              <Link href="/" className="btn-secondary">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Link>
              <div>
                <h1 className="text-3xl md:text-4xl font-bold mb-2">
                  AI Escape Room
                </h1>
                <p className="text-blue-200">
                  Solve AI-themed puzzles to escape the virtual room
                </p>
              </div>
            </div>
            
            {gameStarted && (
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-400">
                  {formatTime(timeLeft)}
                </div>
                <div className="text-sm text-gray-300">Time Remaining</div>
              </div>
            )}
          </div>

          {!gameStarted ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center max-w-2xl mx-auto"
            >
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/20">
                <Lock className="h-16 w-16 text-yellow-400 mx-auto mb-6" />
                <h2 className="text-2xl font-bold mb-4">Welcome to the AI Escape Room</h2>
                <p className="text-blue-200 mb-6">
                  You're trapped in a virtual room filled with AI-themed puzzles. 
                  Use your critical thinking skills to solve them and escape!
                </p>
                
                <div className="space-y-4 mb-8 text-left">
                  <div className="flex items-center space-x-3">
                    <Brain className="h-5 w-5 text-blue-400" />
                    <span>Solve 4 AI-themed puzzles</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Zap className="h-5 w-5 text-yellow-400" />
                    <span>You have 10 minutes to escape</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Trophy className="h-5 w-5 text-green-400" />
                    <span>Earn points and achievements</span>
                  </div>
                </div>
                
                <button onClick={startGame} className="btn-primary text-lg px-8 py-4">
                  Start Escape Challenge
                </button>
              </div>
            </motion.div>
          ) : gameCompleted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center max-w-2xl mx-auto"
            >
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/20">
                <Unlock className="h-16 w-16 text-green-400 mx-auto mb-6" />
                <h2 className="text-2xl font-bold mb-4">🎉 Escape Successful!</h2>
                <p className="text-blue-200 mb-6">
                  Congratulations! You've solved all the puzzles and escaped the AI room.
                  Your critical thinking skills are impressive!
                </p>
                
                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-yellow-400">{formatTime(timeLeft)}</div>
                    <div className="text-sm text-gray-300">Time Remaining</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-400">{solvedPuzzles.length}</div>
                    <div className="text-sm text-gray-300">Puzzles Solved</div>
                  </div>
                </div>
                
                <button 
                  onClick={() => {
                    setGameStarted(false)
                    setGameCompleted(false)
                  }}
                  className="btn-primary"
                >
                  Play Again
                </button>
              </div>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Puzzle List */}
              <div className="space-y-4">
                <h3 className="text-xl font-semibold mb-4">Available Puzzles</h3>
                {puzzles.map((puzzle, index) => (
                  <motion.div
                    key={puzzle.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`p-4 rounded-lg cursor-pointer transition-all duration-300 ${
                      solvedPuzzles.includes(puzzle.id)
                        ? 'bg-green-500/20 border border-green-500/50'
                        : 'bg-white/10 border border-white/20 hover:bg-white/20'
                    }`}
                    onClick={() => !solvedPuzzles.includes(puzzle.id) && handlePuzzleSelect(puzzle)}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        {getPuzzleIcon(puzzle.type)}
                        <span className="font-semibold">{puzzle.title}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(puzzle.difficulty)}`}>
                          {puzzle.difficulty}
                        </span>
                        {solvedPuzzles.includes(puzzle.id) && (
                          <Unlock className="h-4 w-4 text-green-400" />
                        )}
                      </div>
                    </div>
                    <p className="text-blue-200 text-sm">{puzzle.description}</p>
                  </motion.div>
                ))}
              </div>

              {/* Puzzle Solver */}
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                {currentPuzzle ? (
                  <div>
                    <h3 className="text-xl font-semibold mb-4">{currentPuzzle.title}</h3>
                    <p className="text-blue-200 mb-6">{currentPuzzle.description}</p>
                    
                    <div className="space-y-4">
                      <textarea
                        value={userAnswer}
                        onChange={(e) => setUserAnswer(e.target.value)}
                        placeholder="Enter your answer..."
                        className="w-full h-32 p-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                      
                      <div className="flex space-x-4">
                        <button
                          onClick={checkAnswer}
                          className="btn-primary flex-1"
                        >
                          Submit Answer
                        </button>
                        <button
                          onClick={() => setShowHint(!showHint)}
                          className="btn-secondary"
                        >
                          {showHint ? 'Hide' : 'Show'} Hint
                        </button>
                      </div>
                      
                      {showHint && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="p-4 bg-yellow-500/20 border border-yellow-500/50 rounded-lg"
                        >
                          <div className="flex items-start space-x-2">
                            <Lightbulb className="h-5 w-5 text-yellow-400 mt-0.5" />
                            <span className="text-yellow-200">{currentPuzzle.hint}</span>
                          </div>
                        </motion.div>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="text-center text-blue-200">
                    <Lock className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                    <p>Select a puzzle to begin solving</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
} 