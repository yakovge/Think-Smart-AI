'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Heart, 
  Timer, 
  Trophy,
  Target,
  Zap,
  CheckCircle,
  XCircle,
  ArrowRight,
  Home
} from 'lucide-react'
import { useAppStore, useFactCheckingSession } from '@/lib/store'
import { FactQuestion } from '@/types'
import { generateLevelQuestions, calculateScore, calculateAccuracy, formatTime } from '@/utils/fact-game'

interface FactCheckingGameProps {
  level: number
  onGameComplete: (completed: boolean) => void
  onReturnHome: () => void
}

type GameState = 'loading' | 'ready' | 'playing' | 'paused' | 'completed' | 'failed'

export function FactCheckingGame({ level, onGameComplete, onReturnHome }: FactCheckingGameProps) {
  const [gameState, setGameState] = useState<GameState>('loading')
  const [questions, setQuestions] = useState<FactQuestion[]>([])
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [timeRemaining, setTimeRemaining] = useState(0)
  const [userAnswer, setUserAnswer] = useState<boolean | null>(null)
  const [showExplanation, setShowExplanation] = useState(false)
  const [responseStartTime, setResponseStartTime] = useState<number>(0)
  const [isGeneratingQuestion, setIsGeneratingQuestion] = useState(false)

  const timerRef = useRef<NodeJS.Timeout>()
  const session = useFactCheckingSession()
  
  const {
    startFactCheckingSession,
    updateFactCheckingSession,
    recordFactAnswer,
    completeFactCheckingLevel,
    endFactCheckingSession
  } = useAppStore()

  // Initialize game
  useEffect(() => {
    initializeGame()
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current)
      }
    }
  }, [level])

  // Timer effect
  useEffect(() => {
    if (gameState === 'playing' && timeRemaining > 0) {
      timerRef.current = setInterval(() => {
        setTimeRemaining(prev => {
          if (prev <= 1) {
            handleTimeout()
            return 0
          }
          return prev - 1
        })
      }, 1000)
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current)
      }
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current)
      }
    }
  }, [gameState, timeRemaining])

  const initializeGame = async () => {
    try {
      setGameState('loading')
      startFactCheckingSession(level)
      
      const generatedQuestions = await generateLevelQuestions(level)
      setQuestions(generatedQuestions)
      
      updateFactCheckingSession({
        questions: generatedQuestions
      })
      
      setCurrentQuestionIndex(0)
      setGameState('ready')
    } catch (error) {
      console.error('Failed to initialize game:', error)
      setGameState('failed')
    }
  }

  const startGame = () => {
    if (questions.length === 0) return
    
    setGameState('playing')
    setTimeRemaining(questions[0].timeLimit)
    setResponseStartTime(Date.now())
    setUserAnswer(null)
    setShowExplanation(false)
  }

  const handleAnswer = (answer: boolean) => {
    if (gameState !== 'playing' || userAnswer !== null) return
    
    const responseTime = (Date.now() - responseStartTime) / 1000
    const currentQuestion = questions[currentQuestionIndex]
    
    setUserAnswer(answer)
    
    // Record the answer
    recordFactAnswer(currentQuestion.id, answer, responseTime)
    
    // Show explanation
    setShowExplanation(true)
    setGameState('paused')
    
    // Clear the timer
    if (timerRef.current) {
      clearInterval(timerRef.current)
    }
  }

  const handleTimeout = () => {
    if (gameState !== 'playing') return
    
    const currentQuestion = questions[currentQuestionIndex]
    const responseTime = currentQuestion.timeLimit
    
    // Record as incorrect (timeout)
    recordFactAnswer(currentQuestion.id, !currentQuestion.isTrue, responseTime)
    
    setUserAnswer(!currentQuestion.isTrue) // Mark as wrong answer
    setShowExplanation(true)
    setGameState('paused')
  }

  const nextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      const nextIndex = currentQuestionIndex + 1
      setCurrentQuestionIndex(nextIndex)
      setUserAnswer(null)
      setShowExplanation(false)
      setTimeRemaining(questions[nextIndex].timeLimit)
      setResponseStartTime(Date.now())
      setGameState('playing')
    } else {
      completeGame()
    }
  }

  const completeGame = () => {
    if (!session) return
    
    endFactCheckingSession()
    
    const correctAnswers = session.questions.filter(q => q.isCorrect).length
    const totalQuestions = session.questions.length
    const averageResponseTime = session.questions.reduce((sum, q) => sum + (q.responseTime || 0), 0) / totalQuestions
    const accuracy = calculateAccuracy(correctAnswers, totalQuestions)
    const finalScore = calculateScore(correctAnswers, totalQuestions, averageResponseTime, session.streak, level)
    
    // Update session with final stats
    updateFactCheckingSession({
      completed: true,
      accuracy,
      score: finalScore
    })
    
    // Complete the level
    completeFactCheckingLevel(level, finalScore, accuracy)
    
    setGameState('completed')
  }

  const restartGame = () => {
    initializeGame()
  }

  const pauseGame = () => {
    setGameState('paused')
  }

  const resumeGame = () => {
    setGameState('playing')
    setResponseStartTime(Date.now())
  }

  const currentQuestion = questions[currentQuestionIndex]
  const progress = questions.length > 0 ? ((currentQuestionIndex + 1) / questions.length) * 100 : 0

  if (gameState === 'loading') {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        <p className="text-gray-600">Generating fact-checking questions...</p>
        <p className="text-sm text-gray-500">Level {level}</p>
      </div>
    )
  }

  if (gameState === 'failed') {
    return (
      <div className="text-center py-12">
        <XCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
        <h2 className="text-xl font-semibold text-gray-900 mb-2">Failed to Load Game</h2>
        <p className="text-gray-600 mb-4">We couldn't generate the questions for this level.</p>
        <div className="space-x-4">
          <button onClick={restartGame} className="btn-primary">
            Try Again
          </button>
          <button onClick={onReturnHome} className="btn-secondary">
            Return to Levels
          </button>
        </div>
      </div>
    )
  }

  if (gameState === 'ready') {
    return (
      <div className="text-center py-12">
        <Trophy className="h-16 w-16 text-yellow-500 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Level {level} Ready!</h2>
        <p className="text-gray-600 mb-6">
          You'll have {questions[0]?.timeLimit} seconds per question. 
          Get ready to test your fact-checking skills!
        </p>
        <div className="space-y-2 mb-6">
          <div className="flex items-center justify-center space-x-4 text-sm text-gray-600">
            <div className="flex items-center space-x-1">
              <Target className="h-4 w-4" />
              <span>{questions.length} Questions</span>
            </div>
            <div className="flex items-center space-x-1">
              <Timer className="h-4 w-4" />
              <span>{questions[0]?.timeLimit}s per question</span>
            </div>
            <div className="flex items-center space-x-1">
              <Heart className="h-4 w-4" />
              <span>3 Lives</span>
            </div>
          </div>
        </div>
        <div className="space-x-4">
          <button onClick={startGame} className="btn-primary">
            <Play className="h-4 w-4 mr-2" />
            Start Game
          </button>
          <button onClick={onReturnHome} className="btn-secondary">
            <Home className="h-4 w-4 mr-2" />
            Back to Levels
          </button>
        </div>
      </div>
    )
  }

  if (gameState === 'completed') {
    const correctAnswers = session?.questions.filter(q => q.isCorrect).length || 0
    const totalQuestions = session?.questions.length || 0
    const accuracy = session?.accuracy || 0
    const finalScore = session?.score || 0

    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-12"
      >
        <Trophy className="h-20 w-20 text-yellow-500 mx-auto mb-6" />
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Level {level} Complete!</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-blue-50 rounded-lg p-6">
            <div className="text-3xl font-bold text-blue-600">{finalScore}</div>
            <div className="text-sm text-gray-600">Final Score</div>
          </div>
          <div className="bg-green-50 rounded-lg p-6">
            <div className="text-3xl font-bold text-green-600">{accuracy}%</div>
            <div className="text-sm text-gray-600">Accuracy</div>
          </div>
          <div className="bg-purple-50 rounded-lg p-6">
            <div className="text-3xl font-bold text-purple-600">{correctAnswers}/{totalQuestions}</div>
            <div className="text-sm text-gray-600">Correct Answers</div>
          </div>
        </div>

        <div className="space-x-4">
          {level < 10 && accuracy >= 70 && (
            <button 
              onClick={() => onGameComplete(true)} 
              className="btn-primary"
            >
              <ArrowRight className="h-4 w-4 mr-2" />
              Next Level
            </button>
          )}
          <button onClick={restartGame} className="btn-secondary">
            <RotateCcw className="h-4 w-4 mr-2" />
            Play Again
          </button>
          <button onClick={onReturnHome} className="btn-secondary">
            <Home className="h-4 w-4 mr-2" />
            Back to Levels
          </button>
        </div>
      </motion.div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Game Header */}
      <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-4">
            <h2 className="text-2xl font-bold text-gray-900">Level {level}</h2>
            <div className="flex items-center space-x-2">
              {Array.from({ length: session?.maxLives || 3 }).map((_, i) => (
                <Heart 
                  key={i} 
                  className={`h-5 w-5 ${i < (session?.lives || 3) ? 'text-red-500 fill-current' : 'text-gray-300'}`} 
                />
              ))}
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-right">
              <div className="text-sm text-gray-600">Score</div>
              <div className="font-bold text-lg">{session?.score || 0}</div>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-600">Streak</div>
              <div className="font-bold text-lg text-yellow-600">{session?.streak || 0}</div>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
          <div 
            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="flex items-center justify-between text-sm text-gray-600">
          <span>Question {currentQuestionIndex + 1} of {questions.length}</span>
          <span>{Math.round(progress)}% Complete</span>
        </div>
      </div>

      {/* Question Display */}
      {currentQuestion && (
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestionIndex}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="bg-white rounded-lg shadow-sm border p-8 mb-6"
          >
            {/* Timer */}
            <div className="flex items-center justify-center mb-6">
              <div className={`flex items-center space-x-2 px-4 py-2 rounded-full ${
                timeRemaining <= 5 ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'
              }`}>
                <Timer className="h-4 w-4" />
                <span className="font-bold">{formatTime(timeRemaining)}</span>
              </div>
            </div>

            {/* Fact Statement */}
            <div className="text-center mb-8">
              <div className="text-sm text-gray-500 mb-2">
                Category: {currentQuestion.category}
              </div>
              <h3 className="text-xl font-medium text-gray-900 leading-relaxed">
                {currentQuestion.fact}
              </h3>
            </div>

            {/* Answer Buttons */}
            {!showExplanation && gameState === 'playing' && (
              <div className="flex space-x-4 justify-center">
                <button
                  onClick={() => handleAnswer(true)}
                  disabled={userAnswer !== null}
                  className="flex-1 max-w-xs bg-green-500 hover:bg-green-600 disabled:bg-gray-300 text-white font-semibold py-4 px-8 rounded-lg transition-colors"
                >
                  <CheckCircle className="h-6 w-6 mx-auto mb-2" />
                  True
                </button>
                <button
                  onClick={() => handleAnswer(false)}
                  disabled={userAnswer !== null}
                  className="flex-1 max-w-xs bg-red-500 hover:bg-red-600 disabled:bg-gray-300 text-white font-semibold py-4 px-8 rounded-lg transition-colors"
                >
                  <XCircle className="h-6 w-6 mx-auto mb-2" />
                  False
                </button>
              </div>
            )}

            {/* Game Controls */}
            {gameState === 'playing' && !showExplanation && (
              <div className="flex justify-center mt-6">
                <button onClick={pauseGame} className="btn-secondary">
                  <Pause className="h-4 w-4 mr-2" />
                  Pause
                </button>
              </div>
            )}

            {gameState === 'paused' && !showExplanation && (
              <div className="flex justify-center space-x-4 mt-6">
                <button onClick={resumeGame} className="btn-primary">
                  <Play className="h-4 w-4 mr-2" />
                  Resume
                </button>
                <button onClick={restartGame} className="btn-secondary">
                  <RotateCcw className="h-4 w-4 mr-2" />
                  Restart
                </button>
                <button onClick={onReturnHome} className="btn-secondary">
                  <Home className="h-4 w-4 mr-2" />
                  Exit
                </button>
              </div>
            )}

            {/* Answer Explanation */}
            {showExplanation && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-8"
              >
                <div className={`p-6 rounded-lg ${
                  userAnswer === currentQuestion.isTrue ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'
                }`}>
                  <div className="flex items-center space-x-2 mb-4">
                    {userAnswer === currentQuestion.isTrue ? (
                      <CheckCircle className="h-6 w-6 text-green-600" />
                    ) : (
                      <XCircle className="h-6 w-6 text-red-600" />
                    )}
                    <span className={`font-semibold ${
                      userAnswer === currentQuestion.isTrue ? 'text-green-800' : 'text-red-800'
                    }`}>
                      {userAnswer === currentQuestion.isTrue ? 'Correct!' : 'Incorrect'}
                    </span>
                  </div>
                  
                  <div className="mb-4">
                    <strong>The correct answer is: {currentQuestion.isTrue ? 'True' : 'False'}</strong>
                  </div>
                  
                  <p className="text-gray-700 mb-3">{currentQuestion.explanation}</p>
                  
                  {currentQuestion.source && (
                    <p className="text-sm text-gray-600">
                      <strong>Source:</strong> {currentQuestion.source}
                    </p>
                  )}
                </div>

                <div className="flex justify-center mt-6">
                  {currentQuestionIndex < questions.length - 1 ? (
                    <button onClick={nextQuestion} className="btn-primary">
                      <ArrowRight className="h-4 w-4 mr-2" />
                      Next Question
                    </button>
                  ) : (
                    <button onClick={completeGame} className="btn-primary">
                      <Trophy className="h-4 w-4 mr-2" />
                      Complete Level
                    </button>
                  )}
                </div>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>
      )}
    </div>
  )
}