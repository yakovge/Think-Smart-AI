'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Play, 
  CheckCircle, 
  Lock, 
  Clock, 
  Star,
  ArrowLeft
} from 'lucide-react'
import Link from 'next/link'
import { useAppStore } from '@/lib/store'
import { lessons, getLessonById, getAvailableLessons } from '@/data/lessons'
import { Lesson, QuizQuestion } from '@/types'
import { ErrorBoundary } from '@/components/common/ErrorBoundary'
import LoadingSpinner from '@/components/common/LoadingSpinner'

export default function LessonsPage() {
  const { progress, updateProgress } = useAppStore()
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null)
  const [showQuiz, setShowQuiz] = useState(false)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<number[]>([])
  const [quizCompleted, setQuizCompleted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  // Get available lessons based on progress
  const availableLessons = getAvailableLessons(progress.lessonsCompleted)

  const handleLessonClick = (lesson: Lesson) => {
    setSelectedLesson(lesson)
    setShowQuiz(false)
    setCurrentQuestion(0)
    setAnswers([])
    setQuizCompleted(false)
  }

  const handleCompleteLesson = () => {
    if (!selectedLesson) return

    setIsLoading(true)
    
    // Simulate lesson completion
    setTimeout(() => {
      updateProgress({
        lessonsCompleted: [...progress.lessonsCompleted, selectedLesson.id],
        totalScore: progress.totalScore + 100
      })
      
      setShowQuiz(true)
      setIsLoading(false)
    }, 1000)
  }

  const handleQuizAnswer = (answerIndex: number) => {
    const newAnswers = [...answers, answerIndex]
    setAnswers(newAnswers)

    if (newAnswers.length >= (selectedLesson?.quiz?.length || 0)) {
      setQuizCompleted(true)
      
      // Calculate score
      const correctAnswers = newAnswers.filter((answer, index) => {
        const question = selectedLesson?.quiz?.[index]
        return question && answer === question.correctAnswer
      }).length

      const score = Math.round((correctAnswers / (selectedLesson?.quiz?.length || 1)) * 100)
      
      // Update progress with quiz score
      updateProgress({
        totalScore: progress.totalScore + score
      })
    } else {
      setCurrentQuestion(currentQuestion + 1)
    }
  }

  const resetQuiz = () => {
    setCurrentQuestion(0)
    setAnswers([])
    setQuizCompleted(false)
    setShowQuiz(false)
  }

  const closeModal = () => {
    setSelectedLesson(null)
    setShowQuiz(false)
    setCurrentQuestion(0)
    setAnswers([])
    setQuizCompleted(false)
  }

  if (isLoading) {
    return <LoadingSpinner size="lg" text="Loading lesson..." />
  }

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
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
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Video Lessons</h1>
            <p className="text-lg text-gray-600">
              Learn AI fundamentals through interactive video lessons and quizzes
            </p>
          </div>

          {/* Progress Overview */}
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <h2 className="text-xl font-semibold mb-4">Your Progress</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">
                  {progress.lessonsCompleted.length}
                </div>
                <div className="text-sm text-gray-600">Lessons Completed</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">
                  {progress.totalScore}
                </div>
                <div className="text-sm text-gray-600">Total Score</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">
                  {Math.round((progress.lessonsCompleted.length / lessons.length) * 100)}%
                </div>
                <div className="text-sm text-gray-600">Course Progress</div>
              </div>
            </div>
          </div>

          {/* Lessons Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {availableLessons.map((lesson) => (
              <motion.div
                key={lesson.id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="bg-white rounded-lg shadow-md overflow-hidden cursor-pointer"
                onClick={() => handleLessonClick(lesson)}
              >
                <div className={`h-2 bg-gradient-to-r ${lesson.color}`} />
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${lesson.color} flex items-center justify-center`}>
                      <lesson.icon className="h-6 w-6 text-white" />
                    </div>
                    {progress.lessonsCompleted.includes(lesson.id) ? (
                      <CheckCircle className="h-6 w-6 text-green-500" />
                    ) : lesson.locked ? (
                      <Lock className="h-6 w-6 text-gray-400" />
                    ) : (
                      <Play className="h-6 w-6 text-blue-500" />
                    )}
                  </div>
                  
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {lesson.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-4">
                    {lesson.description}
                  </p>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      {lesson.duration}
                    </div>
                    <div className="flex items-center">
                      <Star className="h-4 w-4 mr-1" />
                      {lesson.difficulty}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Lesson Modal */}
          {selectedLesson && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
              <div className="bg-white rounded-lg max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-2xl font-bold text-gray-900">
                      {selectedLesson.title}
                    </h2>
                    <button
                      onClick={closeModal}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      ✕
                    </button>
                  </div>

                  {!showQuiz ? (
                    <div>
                      <p className="text-gray-600 mb-6">
                        {selectedLesson.description}
                      </p>
                      
                      <div className="bg-gray-50 rounded-lg p-4 mb-6">
                        <h3 className="font-semibold mb-2">Lesson Details</h3>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="font-medium">Duration:</span> {selectedLesson.duration}
                          </div>
                          <div>
                            <span className="font-medium">Difficulty:</span> {selectedLesson.difficulty}
                          </div>
                          <div>
                            <span className="font-medium">Category:</span> {selectedLesson.category}
                          </div>
                          <div>
                            <span className="font-medium">Questions:</span> {selectedLesson.quiz?.length || 0}
                          </div>
                        </div>
                      </div>

                      <div className="flex space-x-4">
                        <button
                          onClick={handleCompleteLesson}
                          className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
                        >
                          Start Lesson
                        </button>
                        <button
                          onClick={closeModal}
                          className="flex-1 bg-gray-200 text-gray-800 py-2 px-4 rounded-lg hover:bg-gray-300 transition-colors"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div>
                      {!quizCompleted ? (
                        <div>
                          <h3 className="text-lg font-semibold mb-4">
                            Question {currentQuestion + 1} of {selectedLesson.quiz?.length}
                          </h3>
                          
                          {selectedLesson.quiz && (
                            <div>
                              <p className="text-gray-800 mb-4">
                                {selectedLesson.quiz[currentQuestion].question}
                              </p>
                              
                              <div className="space-y-2">
                                {selectedLesson.quiz[currentQuestion].options.map((option, index) => (
                                  <button
                                    key={index}
                                    onClick={() => handleQuizAnswer(index)}
                                    className="w-full text-left p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                                  >
                                    {option}
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      ) : (
                        <div>
                          <h3 className="text-lg font-semibold mb-4 text-green-600">
                            Quiz Completed!
                          </h3>
                          
                          <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
                            <p className="text-green-800">
                              Great job! You've completed the lesson and quiz.
                            </p>
                          </div>
                          
                          <div className="flex space-x-4">
                            <button
                              onClick={resetQuiz}
                              className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
                            >
                              Retake Quiz
                            </button>
                            <button
                              onClick={closeModal}
                              className="flex-1 bg-gray-200 text-gray-800 py-2 px-4 rounded-lg hover:bg-gray-300 transition-colors"
                            >
                              Close
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </ErrorBoundary>
  )
} 