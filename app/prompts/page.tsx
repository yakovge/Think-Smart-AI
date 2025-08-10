'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  MessageSquare, 
  Target, 
  CheckCircle, 
  AlertTriangle,
  ArrowLeft,
  Star,
  Zap,
  Lightbulb,
  RotateCcw,
  Copy,
  TrendingUp,
  Brain,
  Eye,
  Settings,
  Sparkles,
  Loader2
} from 'lucide-react'
import Link from 'next/link'
import { useAppStore } from '@/lib/store'
import { analyzePromptWithAI, AIAnalysisResult, getPromptCategories } from '@/utils/ai-agent'

interface PromptAnalysis {
  clarity: number
  specificity: number
  context: number
  constraints: number
  tone: number
  structure: number
  overall: number
  category: string
  feedback: string[]
  suggestions: string[]
  strengths: string[]
  improvements: string[]
  confidence: number
  improvedPrompt?: string
  reasoning?: string
  grade?: string
}

interface PromptExample {
  id: string
  title: string
  description: string
  badPrompt: string
  goodPrompt: string
  explanation: string
  category: 'writing' | 'analysis' | 'creative' | 'technical' | 'research'
  difficulty: 'beginner' | 'intermediate' | 'advanced'
}

interface CategoryWeights {
  clarity: number
  specificity: number
  context: number
  constraints: number
  tone: number
  structure: number
}

const categoryWeights: Record<string, CategoryWeights> = {
  writing: {
    clarity: 0.30,
    specificity: 0.25,
    context: 0.20,
    constraints: 0.20,
    tone: 0.03,
    structure: 0.02
  },
  analysis: {
    clarity: 0.25,
    specificity: 0.30,
    context: 0.25,
    constraints: 0.18,
    tone: 0.01,
    structure: 0.01
  },
  creative: {
    clarity: 0.20,
    specificity: 0.25,
    context: 0.25,
    constraints: 0.20,
    tone: 0.08,
    structure: 0.02
  },
  technical: {
    clarity: 0.25,
    specificity: 0.35,
    context: 0.20,
    constraints: 0.18,
    tone: 0.01,
    structure: 0.01
  },
  research: {
    clarity: 0.20,
    specificity: 0.30,
    context: 0.25,
    constraints: 0.23,
    tone: 0.01,
    structure: 0.01
  }
}

const promptExamples: PromptExample[] = [
  {
    id: 'writing-1',
    title: 'Academic Essay',
    description: 'Write a structured academic essay with proper citations',
    badPrompt: 'Write an essay about climate change',
    goodPrompt: 'Write a 1200-word academic essay analyzing the economic impacts of climate change on coastal communities. Include at least 5 peer-reviewed sources, focus on three specific economic sectors, and use APA citation style. Maintain an objective, scholarly tone suitable for university-level readers.',
    explanation: 'The good prompt provides specific length, research requirements, focus areas, citation style, and academic tone.',
    category: 'writing',
    difficulty: 'intermediate'
  },
  {
    id: 'analysis-1',
    title: 'Data Analysis',
    description: 'Analyze complex datasets with specific insights',
    badPrompt: 'Analyze this data',
    goodPrompt: 'Analyze the Q1 2024 sales dataset. Identify the top 3 performing products by revenue growth, calculate month-over-month growth rates for each, and provide 3 actionable marketing recommendations based on customer segment analysis. Present findings in a structured report with visualizations.',
    explanation: 'The good prompt specifies what to analyze, what metrics to calculate, and how to present results.',
    category: 'analysis',
    difficulty: 'advanced'
  },
  {
    id: 'creative-1',
    title: 'Story Creation',
    description: 'Generate engaging creative content with specific elements',
    badPrompt: 'Write a story',
    goodPrompt: 'Write a 800-word science fiction short story about an AI therapist discovering human emotions. Set it in a futuristic therapy clinic in 2050, include dialogue between the AI and a grieving human patient, and end with an unexpected revelation about consciousness. Use vivid sensory details and maintain a contemplative, hopeful tone.',
    explanation: 'The good prompt provides genre, length, setting, characters, plot elements, and emotional tone.',
    category: 'creative',
    difficulty: 'intermediate'
  },
  {
    id: 'technical-1',
    title: 'Code Generation',
    description: 'Generate functional code with specific requirements',
    badPrompt: 'Write some code',
    goodPrompt: 'Write a Python function that implements a binary search algorithm. The function should accept a sorted list of integers and a target value, return the index of the target if found or -1 if not found. Include error handling for edge cases and add comprehensive docstring documentation. Optimize for time complexity O(log n).',
    explanation: 'The good prompt specifies language, algorithm, inputs/outputs, error handling, documentation, and performance requirements.',
    category: 'technical',
    difficulty: 'advanced'
  },
  {
    id: 'research-1',
    title: 'Research Summary',
    description: 'Summarize research findings with specific focus',
    badPrompt: 'Summarize this research',
    goodPrompt: 'Create a comprehensive 500-word research summary of the 2023 study on renewable energy adoption in developing countries. Focus on three key findings about economic barriers, include 2-3 specific statistics, and highlight implications for policy makers. Use clear, accessible language suitable for a general audience.',
    explanation: 'The good prompt specifies length, focus areas, data requirements, and target audience.',
    category: 'research',
    difficulty: 'intermediate'
  }
]

export default function PromptsPage() {
  const [userPrompt, setUserPrompt] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string>('writing')
  const [analysis, setAnalysis] = useState<PromptAnalysis | null>(null)
  const [selectedExample, setSelectedExample] = useState<PromptExample | null>(null)
  const [showExample, setShowExample] = useState(false)
  const [promptHistory, setPromptHistory] = useState<string[]>([])
  const [showAdvancedAnalysis, setShowAdvancedAnalysis] = useState(false)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [useAI, setUseAI] = useState(true)
  const [apiStatus, setApiStatus] = useState<'checking' | 'available' | 'unavailable' | null>(null)
  
  const { progress, updateProgress } = useAppStore()

  // Check Claude API availability on mount
  useEffect(() => {
    const checkAPIStatus = async () => {
      if (useAI) {
        setApiStatus('checking')
        try {
          const response = await fetch('/api/analyze-prompt', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ prompt: 'test' })
          })
          setApiStatus(response.status === 500 ? 'unavailable' : 'available')
        } catch {
          setApiStatus('unavailable')
        }
      }
    }
    checkAPIStatus()
  }, [useAI])

  const detectCategory = (prompt: string): string => {
    const lowerPrompt = prompt.toLowerCase()
    
    // Technical indicators
    if (/\b(code|function|algorithm|api|database|server|debug|optimize|implement)\b/.test(lowerPrompt)) {
      return 'technical'
    }
    
    // Analysis indicators
    if (/\b(analyze|data|statistics|metrics|trends|calculate|compare|chart|graph)\b/.test(lowerPrompt)) {
      return 'analysis'
    }
    
    // Creative indicators
    if (/\b(story|creative|imagine|describe|narrate|character|plot|scene|dialogue)\b/.test(lowerPrompt)) {
      return 'creative'
    }
    
    // Research indicators
    if (/\b(research|study|findings|literature|review|evidence|methodology|conclusion)\b/.test(lowerPrompt)) {
      return 'research'
    }
    
    // Default to writing
    return 'writing'
  }

  const analyzePrompt = async (prompt: string): Promise<PromptAnalysis> => {
    if (useAI) {
      try {
        setIsAnalyzing(true)
        const aiResult = await analyzePromptWithAI(prompt)
        
        // Convert AI result to our interface
        return {
          clarity: aiResult.clarity,
          specificity: aiResult.specificity,
          context: aiResult.context,
          constraints: aiResult.constraints,
          tone: aiResult.tone,
          structure: aiResult.structure,
          overall: aiResult.overall,
          category: aiResult.category,
          feedback: aiResult.feedback,
          suggestions: aiResult.suggestions,
          strengths: aiResult.strengths,
          improvements: aiResult.improvements,
          confidence: aiResult.confidence,
          improvedPrompt: aiResult.improvedPrompt,
          reasoning: aiResult.reasoning,
          grade: aiResult.grade
        }
      } catch (error) {
        console.error('AI analysis failed:', error)
        // Fallback to basic analysis
        return analyzePromptBasic(prompt)
      } finally {
        setIsAnalyzing(false)
      }
    } else {
      // Use basic algorithm
      return analyzePromptBasic(prompt)
    }
  }

  const analyzePromptBasic = (prompt: string): PromptAnalysis => {
    const words = prompt.split(' ').length
    const category = detectCategory(prompt)
    const weights = categoryWeights[category]
    
    // Advanced pattern matching with better recognition
    const patterns = {
      length: {
        specific: /\d+\s*(words?|characters?|lines?|pages?|paragraphs?)/i.test(prompt),
        approximate: /\b(short|long|brief|detailed|comprehensive|extensive)\b/i.test(prompt),
        count: words
      },
      context: {
        topic: /\b(about|regarding|concerning|on|for|related to|focused on|analyzing|examining|studying)\b/i.test(prompt),
        audience: /\b(for|targeting|aimed at|suitable for|appropriate for|readers|audience|level)\b/i.test(prompt),
        purpose: /\b(to|in order to|for the purpose of|with the goal of|objective|aim)\b/i.test(prompt)
      },
      constraints: {
        requirements: /\b(must|should|need to|require|include|exclude|avoid|focus|emphasize|specifically|particularly)\b/i.test(prompt),
        specific: /\b(exactly|precisely|specifically|particularly|especially|at least|minimum|maximum)\b/i.test(prompt),
        format: /\b(format|style|structure|layout|organization|citation|APA|MLA|Chicago)\b/i.test(prompt)
      },
      tone: {
        // Academic/Professional tones
        academic: /\b(academic|scholarly|formal|professional|objective|neutral|analytical|theoretical|research-based)\b/i.test(prompt),
        // Creative/Expressive tones
        creative: /\b(creative|imaginative|artistic|expressive|vivid|engaging|entertaining|humorous|playful)\b/i.test(prompt),
        // Technical/Precise tones
        technical: /\b(technical|precise|detailed|systematic|methodical|structured|organized|logical)\b/i.test(prompt),
        // Conversational tones
        conversational: /\b(conversational|casual|friendly|approachable|relatable|easy-going|informal|natural)\b/i.test(prompt),
        // Authoritative tones
        authoritative: /\b(authoritative|confident|assertive|decisive|commanding|direct|clear|concise)\b/i.test(prompt),
        // Emotional tones
        emotional: /\b(emotional|passionate|enthusiastic|inspiring|motivational|encouraging|supportive|empathetic)\b/i.test(prompt),
        // Voice and style indicators
        voice: /\b(active|passive|direct|indirect|clear|concise|detailed|elaborate|simple|complex)\b/i.test(prompt)
      },
      structure: {
        // Organization patterns
        organization: /\b(introduction|conclusion|section|part|step|phase|stage|chapter|paragraph|outline|framework)\b/i.test(prompt),
        // Flow and sequence
        flow: /\b(first|then|next|finally|beginning|middle|end|initially|subsequently|followed by|preceded by)\b/i.test(prompt),
        // Format specifications
        format: /\b(bullet points|list|paragraphs|sections|chapters|outline|structure|table|chart|diagram|timeline)\b/i.test(prompt),
        // Logical structure
        logical: /\b(logical|systematic|organized|structured|methodical|step-by-step|sequential|chronological)\b/i.test(prompt),
        // Content organization
        content: /\b(background|context|main points|key findings|summary|overview|details|examples|evidence)\b/i.test(prompt)
      }
    }

    // Enhanced scoring with better recognition of comprehensive prompts
    const clarity = Math.min(100, Math.max(0,
      (patterns.length.count >= 20 ? 40 : patterns.length.count >= 15 ? 30 : patterns.length.count >= 10 ? 20 : 0) +
      (patterns.context.topic ? 30 : 0) +
      (patterns.context.audience ? 20 : 0) +
      (patterns.context.purpose ? 20 : 0) +
      (patterns.tone.academic || patterns.tone.technical ? 10 : 0)
    ))

    const specificity = Math.min(100, Math.max(0,
      (patterns.length.specific ? 35 : patterns.length.approximate ? 20 : 0) +
      (patterns.constraints.requirements ? 30 : 0) +
      (patterns.constraints.specific ? 25 : 0) +
      (patterns.constraints.format ? 20 : 0) +
      (patterns.context.topic ? 10 : 0)
    ))

    const context = Math.min(100, Math.max(0,
      (patterns.context.topic ? 40 : 0) +
      (patterns.context.audience ? 30 : 0) +
      (patterns.context.purpose ? 30 : 0) +
      (patterns.length.count >= 15 ? 10 : 0)
    ))

    const constraints = Math.min(100, Math.max(0,
      (patterns.constraints.requirements ? 35 : 0) +
      (patterns.constraints.specific ? 30 : 0) +
      (patterns.constraints.format ? 25 : 0) +
      (patterns.length.count >= 15 ? 10 : 0)
    ))

    // Improved tone scoring with multiple tone detection
    const tone = Math.min(100, Math.max(0,
      (patterns.tone.academic ? 25 : 0) +
      (patterns.tone.creative ? 25 : 0) +
      (patterns.tone.technical ? 25 : 0) +
      (patterns.tone.conversational ? 20 : 0) +
      (patterns.tone.authoritative ? 20 : 0) +
      (patterns.tone.emotional ? 20 : 0) +
      (patterns.tone.voice ? 15 : 0) +
      (patterns.context.audience ? 10 : 0) +
      // Bonus for appropriate tone-category matching
      (category === 'writing' && patterns.tone.academic ? 10 : 0) +
      (category === 'creative' && patterns.tone.creative ? 10 : 0) +
      (category === 'technical' && patterns.tone.technical ? 10 : 0) +
      (category === 'analysis' && patterns.tone.academic ? 10 : 0)
    ))

    // Improved structure scoring with multiple structure detection
    const structure = Math.min(100, Math.max(0,
      (patterns.structure.organization ? 30 : 0) +
      (patterns.structure.flow ? 25 : 0) +
      (patterns.structure.format ? 25 : 0) +
      (patterns.structure.logical ? 20 : 0) +
      (patterns.structure.content ? 20 : 0) +
      (patterns.constraints.format ? 15 : 0) +
      // Bonus for comprehensive structure
      (patterns.structure.organization && patterns.structure.flow ? 10 : 0) +
      (patterns.structure.format && patterns.structure.logical ? 10 : 0)
    ))

    // Calculate weighted overall score with bonus for comprehensive prompts
    let overall = Math.round(
      clarity * weights.clarity +
      specificity * weights.specificity +
      context * weights.context +
      constraints * weights.constraints +
      tone * weights.tone +
      structure * weights.structure
    )

    // Bonus points for comprehensive prompts
    const comprehensiveBonus = 
      (patterns.length.count >= 20 ? 10 : 0) +
      (patterns.constraints.requirements && patterns.constraints.specific ? 10 : 0) +
      (patterns.context.topic && patterns.context.audience ? 10 : 0) +
      ((patterns.tone.academic || patterns.tone.technical || patterns.tone.creative) && patterns.constraints.format ? 10 : 0)

    overall = Math.min(100, overall + comprehensiveBonus)

    // Generate detailed feedback
    const feedback: string[] = []
    const suggestions: string[] = []
    const strengths: string[] = []
    const improvements: string[] = []

    // Strengths analysis with better thresholds
    if (clarity >= 60) strengths.push('Clear and well-structured prompt')
    if (specificity >= 60) strengths.push('Specific requirements and constraints')
    if (context >= 60) strengths.push('Good context and audience definition')
    if (constraints >= 60) strengths.push('Clear constraints and requirements')
    if (tone >= 60) strengths.push('Appropriate tone for the task')
    if (structure >= 60) strengths.push('Well-organized structure')
    if (overall >= 80) strengths.push('Comprehensive and detailed prompt')

    // Improvement areas with adjusted thresholds
    if (clarity < 40) {
      improvements.push('Clarity needs improvement')
      suggestions.push('Add more context about what you want to achieve')
    }
    if (specificity < 40) {
      improvements.push('Specificity could be enhanced')
      suggestions.push('Include specific requirements, length, or format details')
    }
    if (context < 40) {
      improvements.push('Context is insufficient')
      suggestions.push('Specify the topic, audience, or purpose more clearly')
    }
    if (constraints < 40) {
      improvements.push('Missing important constraints')
      suggestions.push('Add specific requirements or limitations')
    }
    if (tone < 40) {
      improvements.push('Tone guidance is missing')
      suggestions.push('Specify the desired tone or style')
    }
    if (structure < 40) {
      improvements.push('Structure could be better defined')
      suggestions.push('Include organization or format requirements')
    }

    // Category-specific feedback
    if (category === 'technical' && !/\b(error|exception|edge case|validation)\b/i.test(prompt)) {
      suggestions.push('Consider adding error handling requirements')
    }
    if (category === 'creative' && !/\b(emotion|mood|atmosphere|feeling)\b/i.test(prompt)) {
      suggestions.push('Add emotional or atmospheric elements')
    }
    if (category === 'analysis' && !/\b(insight|finding|conclusion|recommendation)\b/i.test(prompt)) {
      suggestions.push('Specify what insights or conclusions you want')
    }
    if (category === 'writing' && !/\b(citation|source|reference)\b/i.test(prompt)) {
      suggestions.push('Consider adding citation or source requirements')
    }

    // Overall assessment with better thresholds
    if (overall >= 85) {
      feedback.push('Excellent prompt! This should produce high-quality results.')
    } else if (overall >= 70) {
      feedback.push('Good prompt with room for minor improvements.')
    } else if (overall >= 50) {
      feedback.push('Fair prompt that needs some refinement.')
    } else {
      feedback.push('This prompt needs significant improvement for best results.')
    }

    const confidence = Math.min(100, Math.max(0, 
      overall + (words >= 25 ? 15 : words >= 15 ? 10 : 0) + (patterns.length.specific ? 10 : 0)
    ))

    // Calculate grade
    function calculateGrade(score: number): string {
      if (score >= 95) return 'A+'
      if (score >= 90) return 'A'
      if (score >= 87) return 'A-'
      if (score >= 83) return 'B+'
      if (score >= 80) return 'B'
      if (score >= 77) return 'B-'
      if (score >= 73) return 'C+'
      if (score >= 70) return 'C'
      if (score >= 67) return 'C-'
      if (score >= 63) return 'D+'
      if (score >= 60) return 'D'
      return 'F'
    }

    return {
      clarity,
      specificity,
      context,
      constraints,
      tone,
      structure,
      overall,
      category,
      feedback,
      suggestions,
      strengths,
      improvements,
      confidence,
      grade: calculateGrade(overall)
    }
  }

  const handleAnalyze = async () => {
    if (!userPrompt.trim()) return
    
    try {
      const result = await analyzePrompt(userPrompt)
      setAnalysis(result)
      
      // Update progress
      updateProgress({
        promptAttempts: progress.promptAttempts + 1,
        totalScore: progress.totalScore + Math.round(result.overall / 10)
      })
      
      // Add to history
      setPromptHistory([userPrompt, ...promptHistory.slice(0, 4)])
    } catch (error) {
      console.error('Analysis failed:', error)
      // Handle error appropriately
    }
  }

  const handleExampleClick = (example: PromptExample) => {
    setSelectedExample(example)
    setShowExample(true)
  }

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600'
    if (score >= 60) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getScoreBg = (score: number) => {
    if (score >= 80) return 'bg-green-100'
    if (score >= 60) return 'bg-yellow-100'
    return 'bg-red-100'
  }

  const getCategoryColor = (category: string) => {
    const colors = {
      writing: 'text-blue-600',
      analysis: 'text-purple-600',
      creative: 'text-pink-600',
      technical: 'text-green-600',
      research: 'text-orange-600'
    }
    return colors[category as keyof typeof colors] || 'text-gray-600'
  }

  const getGradeColor = (grade: string) => {
    if (grade.startsWith('A')) return 'text-green-600'
    if (grade.startsWith('B')) return 'text-blue-600'
    if (grade.startsWith('C')) return 'text-yellow-600'
    if (grade.startsWith('D')) return 'text-orange-600'
    return 'text-red-600'
  }

  const getGradeDescription = (grade: string) => {
    if (grade.startsWith('A')) return 'Excellent'
    if (grade.startsWith('B')) return 'Good'
    if (grade.startsWith('C')) return 'Average'
    if (grade.startsWith('D')) return 'Below Average'
    return 'Needs Improvement'
  }

  return (
    <div className="min-h-screen gradient-bg">
      {/* Header */}
      <div className="pt-20 pb-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center space-x-4 mb-8">
            <Link href="/" className="btn-secondary">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Link>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                Prompt Master
              </h1>
              <p className="text-gray-600">
                Perfect your AI prompting skills with intelligent analysis
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Prompt Input */}
            <div className="space-y-6">
              <div className="card">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  Write Your Prompt
                </h2>
                
                <div className="space-y-4">
                  <textarea
                    value={userPrompt}
                    onChange={(e) => setUserPrompt(e.target.value)}
                    placeholder="Enter your AI prompt here... (The system will automatically detect the category)"
                    className="w-full h-32 p-4 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                  
                  {/* AI Toggle */}
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          id="useAI"
                          checked={useAI}
                          onChange={(e) => setUseAI(e.target.checked)}
                          className="w-4 h-4 text-primary-600 bg-gray-100 border-gray-300 rounded focus:ring-primary-500 focus:ring-2"
                        />
                        <label htmlFor="useAI" className="text-sm font-medium text-gray-700">
                          Use AI Analysis
                        </label>
                      </div>
                      {useAI && (
                        <div className="flex items-center space-x-1 text-xs">
                          <Sparkles className="h-3 w-3 text-yellow-500" />
                          <span className="text-gray-600">
                            {apiStatus === 'available' ? 'Powered by Claude AI' : 
                             apiStatus === 'checking' ? 'Checking API...' :
                             'Claude API not configured (using fallback)'}
                          </span>
                        </div>
                      )}
                    </div>
                    {!useAI && (
                      <div className="text-xs text-gray-500">
                        Using built-in analysis
                      </div>
                    )}
                  </div>

                  <div className="flex space-x-4">
                    <button
                      onClick={handleAnalyze}
                      disabled={!userPrompt.trim() || isAnalyzing}
                      className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isAnalyzing ? (
                        <>
                          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                          Analyzing...
                        </>
                      ) : (
                        <>
                          <Brain className="h-4 w-4 mr-2" />
                          Analyze Prompt
                        </>
                      )}
                    </button>
                    <button
                      onClick={() => {
                        setUserPrompt('')
                        setAnalysis(null)
                      }}
                      className="btn-secondary"
                    >
                      <RotateCcw className="h-4 w-4 mr-2" />
                      Clear
                    </button>
                  </div>
                </div>
              </div>

              {/* Analysis Results */}
              {analysis && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="card"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-900">Analysis Results</h3>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(analysis.category)} bg-gray-100`}>
                      {analysis.category.charAt(0).toUpperCase() + analysis.category.slice(1)}
                    </span>
                  </div>
                  
                  {/* Overall Score and Grade */}
                  <div className={`${getScoreBg(analysis.overall)} rounded-lg p-4 mb-6`}>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center">
                        <div className={`text-3xl font-bold ${getScoreColor(analysis.overall)}`}>
                          {analysis.overall}/100
                        </div>
                        <div className="text-sm text-gray-600">Overall Score</div>
                        <div className="text-xs text-gray-500 mt-1">
                          Confidence: {analysis.confidence}%
                        </div>
                      </div>
                      <div className="text-center">
                        <div className={`text-4xl font-bold ${getGradeColor(analysis.grade || 'F')}`}>
                          {analysis.grade || 'F'}
                        </div>
                        <div className="text-sm text-gray-600">Grade</div>
                        <div className="text-xs text-gray-500 mt-1">
                          {getGradeDescription(analysis.grade || 'F')}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Detailed Scores */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="text-center p-3 bg-blue-50 rounded-lg">
                      <div className="text-lg font-semibold text-blue-600">{analysis.clarity}</div>
                      <div className="text-xs text-gray-600">Clarity</div>
                    </div>
                    <div className="text-center p-3 bg-purple-50 rounded-lg">
                      <div className="text-lg font-semibold text-purple-600">{analysis.specificity}</div>
                      <div className="text-xs text-gray-600">Specificity</div>
                    </div>
                    <div className="text-center p-3 bg-green-50 rounded-lg">
                      <div className="text-lg font-semibold text-green-600">{analysis.context}</div>
                      <div className="text-xs text-gray-600">Context</div>
                    </div>
                    <div className="text-center p-3 bg-yellow-50 rounded-lg">
                      <div className="text-lg font-semibold text-yellow-600">{analysis.constraints}</div>
                      <div className="text-xs text-gray-600">Constraints</div>
                    </div>
                    <div className="text-center p-3 bg-pink-50 rounded-lg">
                      <div className="text-lg font-semibold text-pink-600">{analysis.tone}</div>
                      <div className="text-xs text-gray-600">Tone</div>
                    </div>
                    <div className="text-center p-3 bg-orange-50 rounded-lg">
                      <div className="text-lg font-semibold text-orange-600">{analysis.structure}</div>
                      <div className="text-xs text-gray-600">Structure</div>
                    </div>
                  </div>

                  {/* Strengths */}
                  {analysis.strengths.length > 0 && (
                    <div className="mb-4">
                      <h4 className="font-semibold text-gray-900 mb-2 flex items-center">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                        Strengths:
                      </h4>
                      <ul className="space-y-1">
                        {analysis.strengths.map((strength, index) => (
                          <li key={index} className="text-sm text-gray-700 flex items-start">
                            <Star className="h-3 w-3 text-yellow-500 mr-2 mt-0.5" />
                            {strength}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Improvements */}
                  {analysis.improvements.length > 0 && (
                    <div className="mb-4">
                      <h4 className="font-semibold text-gray-900 mb-2 flex items-center">
                        <AlertTriangle className="h-4 w-4 text-yellow-500 mr-2" />
                        Areas for Improvement:
                      </h4>
                      <ul className="space-y-1">
                        {analysis.improvements.map((improvement, index) => (
                          <li key={index} className="text-sm text-gray-700 flex items-start">
                            <TrendingUp className="h-3 w-3 text-blue-500 mr-2 mt-0.5" />
                            {improvement}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Suggestions */}
                  {analysis.suggestions.length > 0 && (
                    <div className="mt-4">
                      <h4 className="font-semibold text-gray-900 mb-2 flex items-center">
                        <Lightbulb className="h-4 w-4 text-yellow-500 mr-2" />
                        Suggestions:
                      </h4>
                      <ul className="space-y-2">
                        {analysis.suggestions.map((suggestion, index) => (
                          <li key={index} className="text-sm text-gray-700 flex items-start">
                            <Lightbulb className="h-3 w-3 text-yellow-500 mr-2 mt-0.5" />
                            {suggestion}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Improved Prompt (AI only) */}
                  {analysis.improvedPrompt && analysis.improvedPrompt !== userPrompt && (
                    <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                      <h4 className="font-semibold text-green-800 mb-3 flex items-center">
                        <Sparkles className="h-4 w-4 text-green-600 mr-2" />
                        AI-Improved Prompt:
                      </h4>
                      <div className="bg-white p-3 rounded border border-green-200 mb-3">
                        <p className="text-sm text-gray-800 leading-relaxed">
                          {analysis.improvedPrompt}
                        </p>
                      </div>
                      {analysis.reasoning && (
                        <div className="text-xs text-green-700 bg-green-100 p-2 rounded">
                          <strong>Reasoning:</strong> {analysis.reasoning}
                        </div>
                      )}
                      <button
                        onClick={() => setUserPrompt(analysis.improvedPrompt!)}
                        className="mt-3 btn-secondary text-sm py-2 px-3"
                      >
                        <Copy className="h-3 w-3 mr-1" />
                        Use This Prompt
                      </button>
                    </div>
                  )}
                </motion.div>
              )}
            </div>

            {/* Examples and History */}
            <div className="space-y-6">
              {/* Prompt Categories */}
              <div className="card">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  Prompt Categories & Best Practices
                </h2>
                <div className="space-y-4">
                  {Object.entries(getPromptCategories()).map(([key, category]) => (
                    <div key={key} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="font-semibold text-gray-900">{category.name}</h3>
                        <span className={`px-2 py-1 rounded text-xs font-medium ${getCategoryColor(key)} bg-gray-100`}>
                          {key}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-3">{category.description}</p>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <h4 className="text-sm font-medium text-gray-700 mb-2">Examples:</h4>
                          <ul className="space-y-1">
                            {category.examples.slice(0, 2).map((example, index) => (
                              <li key={index} className="text-xs text-gray-600 bg-gray-50 p-2 rounded">
                                "{example}"
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h4 className="text-sm font-medium text-gray-700 mb-2">Best Practices:</h4>
                          <ul className="space-y-1">
                            {category.bestPractices.slice(0, 3).map((practice, index) => (
                              <li key={index} className="text-xs text-gray-600 flex items-start">
                                <CheckCircle className="h-3 w-3 text-green-500 mr-1 mt-0.5 flex-shrink-0" />
                                {practice}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Examples */}
              <div className="card">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  Prompt Examples
                </h2>
                <div className="space-y-4">
                  {promptExamples.map((example) => (
                    <div
                      key={example.id}
                      className="border border-gray-200 rounded-lg p-4 cursor-pointer hover:bg-gray-50 transition-colors"
                      onClick={() => handleExampleClick(example)}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold text-gray-900">{example.title}</h3>
                        <span className={`px-2 py-1 rounded text-xs font-medium ${getCategoryColor(example.category)} bg-gray-100`}>
                          {example.category}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{example.description}</p>
                      <div className="flex items-center text-xs text-gray-500">
                        <Settings className="h-3 w-3 mr-1" />
                        {example.difficulty}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* History */}
              {promptHistory.length > 0 && (
                <div className="card">
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">
                    Recent Prompts
                  </h2>
                  <div className="space-y-3">
                    {promptHistory.map((prompt, index) => (
                      <div
                        key={index}
                        className="p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors"
                        onClick={() => setUserPrompt(prompt)}
                      >
                        <p className="text-sm text-gray-700 line-clamp-2">{prompt}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Example Modal */}
      {selectedExample && showExample && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">{selectedExample.title}</h2>
                  <div className="flex items-center space-x-2 mt-1">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${getCategoryColor(selectedExample.category)} bg-gray-100`}>
                      {selectedExample.category}
                    </span>
                    <span className="text-xs text-gray-500">{selectedExample.difficulty}</span>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setSelectedExample(null)
                    setShowExample(false)
                  }}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">❌ Bad Prompt:</h3>
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <p className="text-red-800 italic">"{selectedExample.badPrompt}"</p>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">✅ Good Prompt:</h3>
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <p className="text-green-800 italic">"{selectedExample.goodPrompt}"</p>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Why the good prompt works:</h3>
                  <p className="text-gray-700">{selectedExample.explanation}</p>
                </div>

                <div className="flex space-x-4">
                  <button
                    onClick={() => {
                      setUserPrompt(selectedExample.goodPrompt)
                      setSelectedExample(null)
                      setShowExample(false)
                    }}
                    className="btn-primary"
                  >
                    Use This Prompt
                  </button>
                  <button
                    onClick={() => {
                      setSelectedExample(null)
                      setShowExample(false)
                    }}
                    className="btn-secondary"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
} 