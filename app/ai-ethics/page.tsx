'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  AlertTriangle, 
  Gavel, 
  Brain, 
  CheckCircle, 
  XCircle, 
  Lightbulb,
  ArrowRight,
  Sparkles,
  MessageSquare,
  Target,
  Shield,
  Users,
  Zap
} from 'lucide-react'
import Link from 'next/link'
import { PageLayout, PageHeader } from '@/components/layout/PageLayout'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'

interface Scenario {
  id: string
  title: string
  description: string
  choices: Choice[]
  category: 'homework' | 'social' | 'creative'
}

interface Choice {
  id: string
  text: string
  feedback: string
  explanation: string
  isGood: boolean
}

interface ReflectionPrompt {
  id: string
  statement: string
  suggestions: string[]
}

const scenarios: Scenario[] = [
  {
    id: 'homework-ai',
    title: 'AI Homework Helper',
    description: 'You have a math assignment due tomorrow. Your friend suggests using ChatGPT to solve all the problems quickly.',
    category: 'homework',
    choices: [
      {
        id: 'use-ai',
        text: 'Use AI to solve all problems',
        feedback: '❌ Not the best choice',
        explanation: 'Using AI to do all your work is cheating and you won\'t learn anything. Plus, your teacher might catch on!',
        isGood: false
      },
      {
        id: 'ask-teacher',
        text: 'Ask your teacher for help',
        feedback: '✅ Great thinking!',
        explanation: 'Asking for help shows you\'re responsible and want to learn. Teachers are there to help you understand!',
        isGood: true
      },
      {
        id: 'use-partially',
        text: 'Use AI to check your work',
        feedback: '🤔 Partially good',
        explanation: 'Using AI to check your work can be helpful, but make sure you understand the concepts first!',
        isGood: true
      },
      {
        id: 'study-group',
        text: 'Form a study group with classmates',
        feedback: '✅ Excellent choice!',
        explanation: 'Learning together helps everyone understand better. You can also use AI to explain concepts you don\'t get!',
        isGood: true
      }
    ]
  },
  {
    id: 'social-media-ai',
    title: 'AI Social Media Post',
    description: 'You want to post something cool on social media. An AI tool can generate a trendy post for you.',
    category: 'social',
    choices: [
      {
        id: 'use-ai-post',
        text: 'Use AI to write the whole post',
        feedback: '❌ Not authentic',
        explanation: 'Your friends want to hear from YOU, not an AI. Be real and share your own thoughts!',
        isGood: false
      },
      {
        id: 'write-yourself',
        text: 'Write it yourself',
        feedback: '✅ Be yourself!',
        explanation: 'Your own words are more meaningful and authentic. Your friends will appreciate the real you!',
        isGood: true
      },
      {
        id: 'ai-inspiration',
        text: 'Use AI for ideas, then write yourself',
        feedback: '✅ Smart approach!',
        explanation: 'AI can give you ideas, but you should always add your own voice and personality!',
        isGood: true
      }
    ]
  },
  {
    id: 'creative-project',
    title: 'AI Art Project',
    description: 'You need to create artwork for a school project. You could use AI to generate images instantly.',
    category: 'creative',
    choices: [
      {
        id: 'all-ai-art',
        text: 'Use AI for all the artwork',
        feedback: '❌ Missing the point',
        explanation: 'The goal is to learn and express YOUR creativity. AI art doesn\'t show your skills or ideas!',
        isGood: false
      },
      {
        id: 'mix-approaches',
        text: 'Create your own art, use AI for ideas',
        feedback: '✅ Creative balance!',
        explanation: 'Use AI for inspiration, but put your own creative spin on it. This shows both skill and innovation!',
        isGood: true
      },
      {
        id: 'learn-tools',
        text: 'Learn digital art tools yourself',
        feedback: '✅ Build real skills!',
        explanation: 'Learning real art skills will serve you better in the long run. AI can help, but shouldn\'t replace learning!',
        isGood: true
      }
    ]
  }
]

const reflectionPrompts: ReflectionPrompt[] = [
  {
    id: 'ai-smarter',
    statement: '"AI is smarter than people"',
    suggestions: [
      'AI is good at specific tasks, but humans have creativity, emotions, and common sense',
      'AI can process data faster, but humans understand context and meaning',
      'The best approach is humans and AI working together'
    ]
  },
  {
    id: 'ai-perfect',
    statement: '"AI is always right"',
    suggestions: [
      'AI can make mistakes and has biases from its training data',
      'Always think critically and verify important information',
      'AI is a tool, not a replacement for human judgment'
    ]
  },
  {
    id: 'ai-replace',
    statement: '"AI will replace all jobs"',
    suggestions: [
      'AI will change jobs, but humans will still be needed for creativity and empathy',
      'New jobs will be created that we haven\'t imagined yet',
      'Learning to work with AI will be a valuable skill'
    ]
  }
]

export default function AIEthicsPage() {
  const [selectedScenario, setSelectedScenario] = useState<string | null>(null)
  const [scenarioChoices, setScenarioChoices] = useState<Record<string, string>>({})
  const [reflectionResponses, setReflectionResponses] = useState<Record<string, string>>({})
  const [currentPrompt, setCurrentPrompt] = useState(0)

  const handleScenarioChoice = (scenarioId: string, choiceId: string) => {
    setScenarioChoices(prev => ({
      ...prev,
      [scenarioId]: choiceId
    }))
  }

  const handleReflectionChange = (promptId: string, response: string) => {
    setReflectionResponses(prev => ({
      ...prev,
      [promptId]: response
    }))
  }

  const getFeedback = (scenarioId: string) => {
    const scenario = scenarios.find(s => s.id === scenarioId)
    const choiceId = scenarioChoices[scenarioId]
    if (!scenario || !choiceId) return null
    
    const choice = scenario.choices.find(c => c.id === choiceId)
    return choice
  }

  const analyzeResponse = (response: string): string => {
    const words = response.toLowerCase().split(' ')
    const wordCount = words.length
    
    if (wordCount < 5) return "Try to explain your thinking more clearly."
    if (wordCount > 50) return "Great detail! You\'re really thinking this through."
    if (words.includes('because') || words.includes('since')) return "Excellent reasoning! You\'re explaining your logic well."
    if (words.includes('think') || words.includes('believe')) return "Good reflection! You\'re considering different perspectives."
    
    return "Nice response! Keep thinking critically about AI."
  }

  return (
    <PageLayout>
      {/* Hero Section */}
      <PageHeader
        title="Is AI Always Right?"
        description="Explore what's fair, ethical, and respectful when using AI."
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
          className="flex items-center space-x-2"
        >
          <div className="p-3 rounded-full bg-gradient-to-r from-orange-500 to-red-500 text-white">
            <AlertTriangle className="h-6 w-6" />
          </div>
          <Badge variant="warning" size="lg">
            <Shield className="h-4 w-4 mr-1" />
            Critical Thinking
          </Badge>
        </motion.div>
      </PageHeader>

      {/* Interactive Scenarios */}
      <section className="mb-16">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            🧠 Interactive Scenarios
          </h2>
          <p className="text-gray-600">
            What would you do in these tricky situations?
          </p>
        </div>

        <div className="space-y-6">
          {scenarios.map((scenario, index) => {
            const Icon = scenario.category === 'homework' ? Brain : 
                        scenario.category === 'social' ? MessageSquare : Zap
            const feedback = getFeedback(scenario.id)
            
            return (
              <motion.div
                key={scenario.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card>
                  <div className="flex items-start space-x-4 mb-4">
                    <div className="p-3 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 text-white">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        {scenario.title}
                      </h3>
                      <p className="text-gray-600">
                        {scenario.description}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
                    {scenario.choices.map((choice) => {
                      const isSelected = scenarioChoices[scenario.id] === choice.id
                      
                      return (
                        <motion.button
                          key={choice.id}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => handleScenarioChoice(scenario.id, choice.id)}
                          disabled={feedback !== null}
                          className={`p-3 rounded-lg border-2 transition-all duration-200 text-left ${
                            isSelected
                              ? 'border-primary-500 bg-primary-50'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <span className="text-sm font-medium">{choice.text}</span>
                        </motion.button>
                      )
                    })}
                  </div>

                  <AnimatePresence>
                    {feedback && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`p-4 rounded-lg ${
                          feedback.isGood 
                            ? 'bg-green-50 border border-green-200' 
                            : 'bg-red-50 border border-red-200'
                        }`}
                      >
                        <div className="flex items-center space-x-2 mb-2">
                          {feedback.isGood ? (
                            <CheckCircle className="h-5 w-5 text-green-600" />
                          ) : (
                            <XCircle className="h-5 w-5 text-red-600" />
                          )}
                          <span className={`font-semibold ${
                            feedback.isGood ? 'text-green-800' : 'text-red-800'
                          }`}>
                            {feedback.feedback}
                          </span>
                        </div>
                        <p className={`text-sm ${
                          feedback.isGood ? 'text-green-700' : 'text-red-700'
                        }`}>
                          {feedback.explanation}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </section>

      {/* Reflection Area */}
      <section className="mb-16">
        <Card>
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              💬 "What Would You Say?" Reflection
            </h2>
            <p className="text-gray-600">
              Think critically about these statements about AI
            </p>
          </div>

          <div className="max-w-2xl mx-auto">
            <motion.div
              key={currentPrompt}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="bg-gray-50 rounded-lg p-6 mb-4">
                <h3 className="font-semibold text-gray-900 mb-2">
                  Statement {currentPrompt + 1}:
                </h3>
                <p className="text-lg text-gray-700 mb-4">
                  "{reflectionPrompts[currentPrompt].statement}"
                </p>
                
                <textarea
                  value={reflectionResponses[reflectionPrompts[currentPrompt].id] || ''}
                  onChange={(e) => handleReflectionChange(reflectionPrompts[currentPrompt].id, e.target.value)}
                  placeholder="What do you think about this statement? Write your thoughts here..."
                  className="w-full p-3 border border-gray-300 rounded-lg resize-none"
                  rows={4}
                />
                
                {reflectionResponses[reflectionPrompts[currentPrompt].id] && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-3 p-3 bg-green-50 rounded-lg"
                  >
                    <p className="text-sm text-green-800">
                      <strong>Feedback:</strong> {analyzeResponse(reflectionResponses[reflectionPrompts[currentPrompt].id])}
                    </p>
                  </motion.div>
                )}
              </div>

              <div className="flex justify-between">
                <Button
                  onClick={() => setCurrentPrompt(Math.max(0, currentPrompt - 1))}
                  disabled={currentPrompt === 0}
                  variant="outline"
                  size="sm"
                >
                  Previous
                </Button>
                
                <Button
                  onClick={() => setCurrentPrompt(Math.min(reflectionPrompts.length - 1, currentPrompt + 1))}
                  disabled={currentPrompt === reflectionPrompts.length - 1}
                  size="sm"
                >
                  Next
                </Button>
              </div>
            </motion.div>
          </div>
        </Card>
      </section>

      {/* Call to Action */}
      <section className="text-center">
        <Card className="bg-gradient-to-r from-green-600 to-emerald-700 text-white">
          <div className="max-w-2xl mx-auto">
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
            >
              <h2 className="text-3xl font-bold mb-4">
                Ready to Use AI Responsibly?
              </h2>
              <p className="text-green-100 text-lg mb-6">
                You've learned to think critically about AI ethics. Now let's practice using AI wisely!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/lessons">
                  <Button variant="secondary" size="lg" icon={<Target className="h-5 w-5" />}>
                    I'm Ready to Use AI Responsibly!
                  </Button>
                </Link>
                <Link href="/">
                  <Button variant="outline" size="lg" icon={<ArrowRight className="h-5 w-5" />}>
                    Explore More Learning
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