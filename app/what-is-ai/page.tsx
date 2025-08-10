'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Brain, 
  Bot, 
  Zap, 
  Lightbulb, 
  Play, 
  ChevronDown, 
  ChevronUp,
  CheckCircle,
  XCircle,
  ArrowRight,
  Sparkles,
  BookOpen,
  Target
} from 'lucide-react'
import Link from 'next/link'
import { PageLayout, PageHeader } from '@/components/layout/PageLayout'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'

interface InfoCard {
  id: string
  title: string
  description: string
  icon: React.ComponentType<{ className?: string }>
  color: string
  details: string[]
}

interface QuizQuestion {
  id: string
  question: string
  options: string[]
  correctAnswer: number
  explanation: string
}

const infoCards: InfoCard[] = [
  {
    id: 'what-is-ai',
    title: 'What is AI?',
    description: 'Artificial Intelligence is like giving computers a brain that can learn and think!',
    icon: Brain,
    color: 'from-blue-500 to-cyan-500',
    details: [
      'AI can understand and respond to human language (like ChatGPT)',
      'AI can create images from text descriptions (like DALL·E)',
      'AI can recognize faces and objects in photos',
      'AI can play games and solve puzzles'
    ]
  },
  {
    id: 'how-does-it-work',
    title: 'How does it work?',
    description: 'AI learns from massive amounts of data, just like you learn from experience!',
    icon: Zap,
    color: 'from-purple-500 to-pink-500',
    details: [
      'AI is trained on millions of examples (text, images, videos)',
      'It finds patterns and learns to make predictions',
      'The more data it sees, the smarter it gets',
      'It uses complex math to understand relationships'
    ]
  },
  {
    id: 'why-should-i-care',
    title: 'Why should I care?',
    description: 'AI is everywhere in your daily life, and it\'s changing the world!',
    icon: Lightbulb,
    color: 'from-green-500 to-emerald-500',
    details: [
      'Your phone uses AI for face recognition and voice assistants',
      'Social media uses AI to show you relevant content',
      'Video games use AI for realistic characters and opponents',
      'Future jobs will require AI skills and understanding'
    ]
  }
]

const quizQuestions: QuizQuestion[] = [
  {
    id: 'q1',
    question: 'Which of these use AI?',
    options: [
      'A calculator',
      'ChatGPT',
      'A digital clock',
      'All of the above'
    ],
    correctAnswer: 1,
    explanation: 'ChatGPT uses AI to understand and respond to human language. Calculators and digital clocks use simple programming, not AI.'
  },
  {
    id: 'q2',
    question: 'What does AI need to learn?',
    options: [
      'Nothing - it\'s born smart',
      'Lots of data and examples',
      'Only math formulas',
      'Just electricity'
    ],
    correctAnswer: 1,
    explanation: 'AI needs massive amounts of data and examples to learn patterns, just like how you learn from experience!'
  },
  {
    id: 'q3',
    question: 'Is AI always right?',
    options: [
      'Yes, AI is perfect',
      'No, AI can make mistakes',
      'Only sometimes',
      'AI never makes mistakes'
    ],
    correctAnswer: 1,
    explanation: 'AI can make mistakes, just like humans! It\'s important to think critically and not trust AI blindly.'
  }
]

export default function WhatIsAIPage() {
  const [expandedCard, setExpandedCard] = useState<string | null>(null)
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number | null>>({})
  const [showQuizResults, setShowQuizResults] = useState(false)

  const handleQuizAnswer = (questionId: string, answerIndex: number) => {
    setQuizAnswers(prev => ({
      ...prev,
      [questionId]: answerIndex
    }))
  }

  const getQuizScore = () => {
    const answeredQuestions = Object.keys(quizAnswers).length
    const correctAnswers = quizQuestions.filter(q => 
      quizAnswers[q.id] === q.correctAnswer
    ).length
    return { answered: answeredQuestions, correct: correctAnswers, total: quizQuestions.length }
  }

  const handleShowResults = () => {
    setShowQuizResults(true)
  }

  return (
    <PageLayout>
      {/* Hero Section */}
      <PageHeader
        title="What Is AI, Really?"
        description="Explore how artificial intelligence works — and why learning to use it wisely matters."
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
          className="flex items-center space-x-2"
        >
          <div className="p-3 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white">
            <Bot className="h-6 w-6" />
          </div>
          <Badge variant="info" size="lg">
            <Sparkles className="h-4 w-4 mr-1" />
            Interactive Learning
          </Badge>
        </motion.div>
      </PageHeader>

      {/* Interactive Info Cards */}
      <section className="mb-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {infoCards.map((card, index) => {
            const Icon = card.icon
            const isExpanded = expandedCard === card.id
            
            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <Card 
                  className="h-full cursor-pointer transition-all duration-300 hover:shadow-lg"
                  onClick={() => setExpandedCard(isExpanded ? null : card.id)}
                >
                  <div className="flex items-start space-x-4">
                    <div className={`p-3 rounded-lg bg-gradient-to-r ${card.color} text-white`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">
                          {card.title}
                        </h3>
                        <motion.div
                          animate={{ rotate: isExpanded ? 180 : 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          {isExpanded ? (
                            <ChevronUp className="h-5 w-5 text-gray-500" />
                          ) : (
                            <ChevronDown className="h-5 w-5 text-gray-500" />
                          )}
                        </motion.div>
                      </div>
                      <p className="text-gray-600 text-sm leading-relaxed mb-3">
                        {card.description}
                      </p>
                      
                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3 }}
                            className="space-y-2"
                          >
                            {card.details.map((detail, detailIndex) => (
                              <motion.div
                                key={detailIndex}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: detailIndex * 0.1 }}
                                className="flex items-start space-x-2"
                              >
                                <div className="w-1.5 h-1.5 rounded-full bg-primary-500 mt-2 flex-shrink-0" />
                                <p className="text-sm text-gray-700">{detail}</p>
                              </motion.div>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </section>

      {/* Mini-Quiz Section */}
      <section className="mb-16">
        <Card>
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              🧠 Quick Quiz: Test Your AI Knowledge!
            </h2>
            <p className="text-gray-600">
              Let's see how much you know about AI!
            </p>
          </div>

          <div className="space-y-6">
            {quizQuestions.map((question, index) => (
              <motion.div
                key={question.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="border border-gray-200 rounded-lg p-4"
              >
                <h3 className="font-semibold text-gray-900 mb-3">
                  {index + 1}. {question.question}
                </h3>
                
                <div className="space-y-2">
                  {question.options.map((option, optionIndex) => {
                    const isSelected = quizAnswers[question.id] === optionIndex
                    const isCorrect = showQuizResults && optionIndex === question.correctAnswer
                    const isWrong = showQuizResults && isSelected && optionIndex !== question.correctAnswer
                    
                    return (
                      <motion.button
                        key={optionIndex}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleQuizAnswer(question.id, optionIndex)}
                        disabled={showQuizResults}
                        className={`w-full text-left p-3 rounded-lg border-2 transition-all duration-200 ${
                          isSelected
                            ? 'border-primary-500 bg-primary-50'
                            : 'border-gray-200 hover:border-gray-300'
                        } ${
                          isCorrect ? 'border-green-500 bg-green-50' : ''
                        } ${
                          isWrong ? 'border-red-500 bg-red-50' : ''
                        }`}
                      >
                        <div className="flex items-center space-x-3">
                          {showQuizResults ? (
                            isCorrect ? (
                              <CheckCircle className="h-5 w-5 text-green-600" />
                            ) : isWrong ? (
                              <XCircle className="h-5 w-5 text-red-600" />
                            ) : (
                              <div className="w-5 h-5 rounded-full border-2 border-gray-300" />
                            )
                          ) : (
                            <div className={`w-5 h-5 rounded-full border-2 ${
                              isSelected ? 'border-primary-500 bg-primary-500' : 'border-gray-300'
                            }`} />
                          )}
                          <span className="text-sm">{option}</span>
                        </div>
                      </motion.button>
                    )
                  })}
                </div>

                {showQuizResults && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-3 p-3 bg-blue-50 rounded-lg"
                  >
                    <p className="text-sm text-blue-800">
                      <strong>Explanation:</strong> {question.explanation}
                    </p>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>

          <div className="flex justify-center mt-6">
            {!showQuizResults ? (
              <Button
                onClick={handleShowResults}
                disabled={Object.keys(quizAnswers).length < quizQuestions.length}
                size="lg"
                icon={<Target className="h-5 w-5" />}
              >
                Check My Answers
              </Button>
            ) : (
              <div className="text-center">
                <div className="text-2xl font-bold text-primary-600 mb-2">
                  {getQuizScore().correct}/{getQuizScore().total} Correct!
                </div>
                <p className="text-gray-600">
                  {getQuizScore().correct === getQuizScore().total 
                    ? "🎉 Perfect! You're an AI expert!"
                    : getQuizScore().correct >= 2
                    ? "👍 Great job! You understand AI well!"
                    : "📚 Keep learning! AI is fascinating!"
                  }
                </p>
              </div>
            )}
          </div>
        </Card>
      </section>

      {/* YouTube Video Section */}
      <section className="mb-16">
        <Card>
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              🎥 Watch This First!
            </h2>
            <p className="text-gray-600">
              Learn more about AI in this engaging video
            </p>
          </div>

          <div className="relative w-full max-w-4xl mx-auto">
            <div className="aspect-video w-full">
              <iframe
                src="https://www.youtube.com/embed/ad79nYk2keg"
                title="What is Artificial Intelligence?"
                className="w-full h-full rounded-lg"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </Card>
      </section>

      {/* Call to Action */}
      <section className="text-center">
        <Card className="bg-gradient-to-r from-primary-600 to-primary-700 text-white">
          <div className="max-w-2xl mx-auto">
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
            >
              <h2 className="text-3xl font-bold mb-4">
                Ready to Learn More?
              </h2>
              <p className="text-primary-100 text-lg mb-6">
                Now that you understand what AI is, let's learn how to use it smartly and safely!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/lessons">
                  <Button variant="secondary" size="lg" icon={<BookOpen className="h-5 w-5" />}>
                    Start Learning How to Use AI Smartly
                  </Button>
                </Link>
                <Link href="/">
                  <Button variant="outline" size="lg" icon={<ArrowRight className="h-5 w-5" />}>
                    Explore More Features
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </Card>
      </section>
    </PageLayout>
  )
} 