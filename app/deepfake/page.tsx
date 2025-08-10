'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Eye, 
  Search, 
  AlertTriangle, 
  CheckCircle, 
  XCircle,
  ArrowLeft,
  Trophy,
  Target,
  Info,
  RotateCcw,
  Image as ImageIcon
} from 'lucide-react'
import Link from 'next/link'
import { useAppStore } from '@/lib/store'
import { deepfakeImages, getRandomDeepfakeImage } from '@/data/deepfake-images'
import { DeepfakeImage } from '@/types'

export default function DeepfakePage() {
  const [currentImage, setCurrentImage] = useState<DeepfakeImage | null>(null)
  const [userGuess, setUserGuess] = useState<'real' | 'fake' | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [score, setScore] = useState(0)
  const [rounds, setRounds] = useState(0)
  const [streak, setStreak] = useState(0)
  const [showClues, setShowClues] = useState(false)
  const [gameStarted, setGameStarted] = useState(false)
  const [imageError, setImageError] = useState(false)
  const [imageLoaded, setImageLoaded] = useState(false)
  
  const { progress, updateProgress } = useAppStore()

  useEffect(() => {
    if (gameStarted && !currentImage) {
      loadNewImage()
    }
  }, [gameStarted, currentImage])

  const loadNewImage = () => {
    const randomImage = getRandomDeepfakeImage()
    setCurrentImage(randomImage)
    setUserGuess(null)
    setShowResult(false)
    setShowClues(false)
    setImageError(false)
    setImageLoaded(false)
  }

  const handleGuess = (guess: 'real' | 'fake') => {
    if (!currentImage || userGuess) return
    
    setUserGuess(guess)
    setShowResult(true)
    
    const isCorrect = (guess === 'fake' && !currentImage.isReal) || (guess === 'real' && currentImage.isReal)
    
    if (isCorrect) {
      setScore(score + 1)
      setStreak(streak + 1)
    } else {
      setStreak(0)
    }
    
    setRounds(rounds + 1)
    
    // Update global progress
    updateProgress({
      deepfakeRounds: progress.deepfakeRounds + 1
    })
  }

  const startGame = () => {
    setGameStarted(true)
    setScore(0)
    setRounds(0)
    setStreak(0)
    loadNewImage()
  }

  const nextRound = () => {
    loadNewImage()
  }

  const getAccuracy = () => {
    return rounds > 0 ? Math.round((score / rounds) * 100) : 0
  }

  const getStreakMessage = () => {
    if (streak >= 5) return '🔥 Amazing! You\'re a deepfake detective!'
    if (streak >= 3) return '🔥 Great streak! Keep it up!'
    if (streak >= 1) return '🔥 Nice start!'
    return 'Start your detection streak!'
  }

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    setImageError(true)
  }

  const handleImageLoad = () => {
    setImageLoaded(true)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <Link 
            href="/" 
            className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-4"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Link>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Deepfake Detective</h1>
          <p className="text-lg text-gray-600">
            Train your eye to spot AI-generated images and videos
          </p>
        </div>

        {/* Stats Overview */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4">Your Progress</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{rounds}</div>
              <div className="text-sm text-gray-600">Rounds Played</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{score}</div>
              <div className="text-sm text-gray-600">Correct Guesses</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">{getAccuracy()}%</div>
              <div className="text-sm text-gray-600">Accuracy</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">{streak}</div>
              <div className="text-sm text-gray-600">Current Streak</div>
            </div>
          </div>
        </div>

        {/* Game Area */}
        {!gameStarted ? (
          <div className="text-center">
            <div className="bg-white rounded-lg shadow-md p-8 max-w-md mx-auto">
              <Eye className="h-16 w-16 text-blue-600 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Ready to Detect?</h2>
              <p className="text-gray-600 mb-6">
                Look carefully at each image and decide if it's real or AI-generated.
              </p>
              <button
                onClick={startGame}
                className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Start Game
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Current Image */}
            {currentImage && (
              <motion.div
                key={currentImage.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-lg shadow-md p-6"
              >
                <div className="text-center mb-4">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Round {rounds + 1}
                  </h3>
                  <p className="text-sm text-gray-600">
                    Is this image real or AI-generated?
                  </p>
                </div>

                <div className="relative mb-6">
                  {/* Try to show actual image, fallback to placeholder */}
                  <div className="w-full max-w-2xl mx-auto">
                    {!imageError ? (
                      <div className="relative">
                        <img
                          src={currentImage.url}
                          alt="Deepfake detection challenge"
                          className="w-full rounded-lg shadow-lg"
                          style={{ maxHeight: '500px', objectFit: 'contain' }}
                          onError={handleImageError}
                          onLoad={handleImageLoad}
                        />
                        {!imageLoaded && !imageError && (
                          <div className="absolute inset-0 bg-gray-100 rounded-lg flex items-center justify-center">
                            <div className="text-center">
                              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
                              <p className="text-sm text-gray-600">Loading image...</p>
                            </div>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="w-full h-96 bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-300">
                        <div className="text-center p-6">
                          <ImageIcon className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                          <h4 className="text-lg font-semibold text-gray-700 mb-2">
                            Deepfake Detection Challenge
                          </h4>
                          <p className="text-sm text-gray-500 mb-4">
                            {currentImage.explanation}
                          </p>
                          <div className="bg-blue-100 rounded-lg p-3">
                            <p className="text-xs text-blue-700 font-medium">
                              💡 Tip: Look for the clues below to help you decide!
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                  
                  {showClues && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="absolute inset-0 bg-black bg-opacity-50 rounded-lg flex items-center justify-center"
                    >
                      <div className="bg-white p-4 rounded-lg max-w-md mx-4">
                        <h4 className="font-semibold mb-2">Detection Clues:</h4>
                        <ul className="text-sm space-y-1">
                          {currentImage.clues.map((clue, index) => (
                            <li key={index} className="flex items-center">
                              <Search className="h-4 w-4 text-blue-600 mr-2" />
                              {clue}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </div>

                {/* Guess Buttons */}
                {!showResult && (
                  <div className="flex justify-center space-x-4">
                    <button
                      onClick={() => handleGuess('real')}
                      className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors"
                    >
                      <CheckCircle className="h-5 w-5 mr-2 inline" />
                      Real
                    </button>
                    <button
                      onClick={() => handleGuess('fake')}
                      className="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition-colors"
                    >
                      <XCircle className="h-5 w-5 mr-2 inline" />
                      AI-Generated
                    </button>
                  </div>
                )}

                {/* Clues Button */}
                {!showResult && (
                  <div className="text-center mt-4">
                    <button
                      onClick={() => setShowClues(!showClues)}
                      className="text-blue-600 hover:text-blue-700 text-sm flex items-center mx-auto"
                    >
                      <Info className="h-4 w-4 mr-1" />
                      {showClues ? 'Hide Clues' : 'Show Clues'}
                    </button>
                  </div>
                )}

                {/* Result */}
                {showResult && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center"
                  >
                    <div className={`inline-flex items-center mb-4 p-3 rounded-lg ${
                      userGuess === 'fake' && !currentImage.isReal || userGuess === 'real' && currentImage.isReal
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {userGuess === 'fake' && !currentImage.isReal || userGuess === 'real' && currentImage.isReal ? (
                        <CheckCircle className="h-5 w-5 mr-2" />
                      ) : (
                        <XCircle className="h-5 w-5 mr-2" />
                      )}
                      <span className="font-semibold">
                        {userGuess === 'fake' && !currentImage.isReal || userGuess === 'real' && currentImage.isReal
                          ? 'Correct!'
                          : 'Incorrect!'
                        }
                      </span>
                    </div>

                    <div className="bg-gray-50 rounded-lg p-4 mb-4">
                      <h4 className="font-semibold mb-2">Why?</h4>
                      <p className="text-gray-700">{currentImage.explanation}</p>
                    </div>

                    <button
                      onClick={nextRound}
                      className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      Next Round
                    </button>
                  </motion.div>
                )}
              </motion.div>
            )}

            {/* Streak Message */}
            {streak > 0 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-orange-50 border border-orange-200 rounded-lg p-4 text-center"
              >
                <p className="text-orange-800 font-medium">{getStreakMessage()}</p>
              </motion.div>
            )}
          </div>
        )}
      </div>
    </div>
  )
} 