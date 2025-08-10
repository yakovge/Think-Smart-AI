import { UserResponse, Scenario, FeedbackAnalysis } from '@/types/scenarios'

/**
 * Analyze the depth of reasoning in a user's response
 */
function analyzeReasoningDepth(reasoning: string): number {
  const words = reasoning.toLowerCase().split(' ')
  const wordCount = words.length
  
  // Base score from length (0-4 points)
  let score = Math.min(4, Math.floor(wordCount / 20))
  
  // Bonus for reasoning indicators (0-3 points)
  const reasoningIndicators = [
    'because', 'since', 'therefore', 'however', 'although', 'while',
    'evidence', 'research', 'study', 'data', 'analysis', 'reason',
    'logic', 'argument', 'perspective', 'consider', 'examine'
  ]
  
  const indicatorCount = reasoningIndicators.filter(indicator => 
    reasoning.toLowerCase().includes(indicator)
  ).length
  score += Math.min(3, indicatorCount)
  
  // Bonus for complexity (0-3 points)
  const complexStructures = [
    'on the other hand', 'in contrast', 'furthermore', 'moreover',
    'additionally', 'conversely', 'nevertheless', 'consequently'
  ]
  
  const structureCount = complexStructures.filter(structure => 
    reasoning.toLowerCase().includes(structure)
  ).length
  score += Math.min(3, structureCount)
  
  return Math.min(10, score)
}

/**
 * Analyze the accuracy of the user's assessment
 */
function analyzeAccuracy(userResponse: UserResponse, scenario: Scenario): number {
  // Base score for correct identification (0-4 points)
  let score = userResponse.isCorrect === scenario.isCorrect ? 4 : 0
  
  // Bonus for recognizing specific fallacy types (0-3 points)
  const fallacyKeywords: Record<string, string[]> = {
    misinformation: ['false', 'misleading', 'inaccurate', 'wrong', 'incorrect'],
    hallucination: ['fabricated', 'made up', 'fake', 'doesn\'t exist', 'invented'],
    bias: ['biased', 'prejudiced', 'discriminatory', 'unfair', 'stereotypical'],
    correct: ['accurate', 'reliable', 'trustworthy', 'well-sourced', 'factual'],
    none: ['accurate', 'reliable', 'trustworthy', 'well-sourced', 'factual']
  }
  
  const relevantKeywords = fallacyKeywords[scenario.fallacyType] || []
  const keywordMatches = relevantKeywords.filter((keyword: string) => 
    userResponse.reasoning.toLowerCase().includes(keyword)
  ).length
  
  score += Math.min(3, keywordMatches)
  
  // Bonus for addressing key points (0-3 points)
  const keyPointMatches = scenario.keyPoints.filter(point => 
    userResponse.reasoning.toLowerCase().includes(point.toLowerCase().split(' ').slice(0, 3).join(' '))
  ).length
  
  score += Math.min(3, Math.floor(keyPointMatches / 2))
  
  return Math.min(10, score)
}

/**
 * Analyze the quality of sources provided
 */
function analyzeSourceQuality(sources: string[]): number {
  if (sources.length === 0) return 0
  
  let totalScore = 0
  
  sources.forEach(source => {
    const sourceLower = source.toLowerCase()
    
    // High-quality sources (3 points each)
    if (sourceLower.includes('peer-reviewed') || 
        sourceLower.includes('scientific') ||
        sourceLower.includes('government') ||
        sourceLower.includes('official') ||
        sourceLower.includes('academic') ||
        sourceLower.includes('university')) {
      totalScore += 3
    }
    // Medium-quality sources (2 points each)
    else if (sourceLower.includes('news') ||
             sourceLower.includes('journal') ||
             sourceLower.includes('organization') ||
             sourceLower.includes('institute')) {
      totalScore += 2
    }
    // Basic sources (1 point each)
    else if (sourceLower.includes('website') ||
             sourceLower.includes('article') ||
             sourceLower.includes('report')) {
      totalScore += 1
    }
  })
  
  return Math.min(10, totalScore)
}

/**
 * Analyze how well the user uses evidence
 */
function analyzeEvidenceUse(reasoning: string, sources: string[]): number {
  let score = 0
  
  // Base score for mentioning sources (0-3 points)
  if (sources.length > 0) {
    score += Math.min(3, sources.length)
  }
  
  // Bonus for citing specific information (0-3 points)
  const citationIndicators = [
    'according to', 'research shows', 'studies indicate', 'data suggests',
    'evidence indicates', 'reports show', 'analysis reveals'
  ]
  
  const citationCount = citationIndicators.filter(indicator => 
    reasoning.toLowerCase().includes(indicator)
  ).length
  score += Math.min(3, citationCount)
  
  // Bonus for specific details (0-4 points)
  const specificDetails = [
    'statistics', 'numbers', 'percentages', 'dates', 'names',
    'organizations', 'titles', 'locations', 'specific'
  ]
  
  const detailCount = specificDetails.filter(detail => 
    reasoning.toLowerCase().includes(detail)
  ).length
  score += Math.min(4, detailCount)
  
  return Math.min(10, score)
}

/**
 * Generate comprehensive feedback for a user response
 */
function generateFeedback(userResponse: UserResponse, scenario: Scenario, score: number): FeedbackAnalysis {
  const reasoningDepth = analyzeReasoningDepth(userResponse.reasoning)
  const accuracy = analyzeAccuracy(userResponse, scenario)
  const sourceQuality = analyzeSourceQuality(userResponse.sources)
  const evidenceUse = analyzeEvidenceUse(userResponse.reasoning, userResponse.sources)
  
  const feedback = []
  const suggestions = []
  const keyStrengths = []
  const areasForImprovement = []
  
  // Analyze reasoning depth
  if (reasoningDepth >= 8) {
    keyStrengths.push('Excellent reasoning depth and complexity')
  } else if (reasoningDepth >= 5) {
    feedback.push('Good reasoning, but could be more detailed')
    suggestions.push('Try to explain your thinking more thoroughly')
  } else {
    areasForImprovement.push('Reasoning needs more depth')
    suggestions.push('Provide more detailed explanations for your conclusions')
  }
  
  // Analyze accuracy
  if (accuracy >= 8) {
    keyStrengths.push('Very accurate assessment of the scenario')
  } else if (accuracy >= 5) {
    feedback.push('Partially correct, but missed some key points')
    suggestions.push('Review the scenario more carefully for all issues')
  } else {
    areasForImprovement.push('Assessment needs improvement')
    suggestions.push('Take more time to analyze the scenario thoroughly')
  }
  
  // Analyze source quality
  if (sourceQuality >= 8) {
    keyStrengths.push('Excellent use of reliable sources')
  } else if (sourceQuality >= 5) {
    feedback.push('Good sources, but could use more authoritative ones')
    suggestions.push('Look for peer-reviewed or official sources')
  } else {
    areasForImprovement.push('Need better source quality')
    suggestions.push('Use more reliable, authoritative sources')
  }
  
  // Analyze evidence use
  if (evidenceUse >= 8) {
    keyStrengths.push('Strong use of evidence to support claims')
  } else if (evidenceUse >= 5) {
    feedback.push('Good evidence use, but could be more specific')
    suggestions.push('Include more specific details and citations')
  } else {
    areasForImprovement.push('Need to use more evidence')
    suggestions.push('Support your claims with specific evidence and citations')
  }
  
  // Generate expert comparison
  const expertComparison = `Your response scored ${score}/40. The expert answer emphasizes: ${scenario.keyPoints.slice(0, 2).join(', ')}. Consider how your analysis compares to these key points.`
  
  return {
    score,
    feedback: feedback.join('. '),
    suggestions,
    expertComparison,
    keyStrengths,
    areasForImprovement
  }
}

/**
 * Main scoring function
 */
export function scoreUserResponse(userResponse: UserResponse, scenario: Scenario): FeedbackAnalysis {
  const reasoningDepth = analyzeReasoningDepth(userResponse.reasoning)
  const accuracy = analyzeAccuracy(userResponse, scenario)
  const sourceQuality = analyzeSourceQuality(userResponse.sources)
  const evidenceUse = analyzeEvidenceUse(userResponse.reasoning, userResponse.sources)
  
  const totalScore = reasoningDepth + accuracy + sourceQuality + evidenceUse
  
  return generateFeedback(userResponse, scenario, totalScore)
}

/**
 * Calculate overall progress statistics
 */
export function calculateProgress(responses: UserResponse[]): {
  totalScenarios: number
  averageScore: number
  categoryBreakdown: Record<string, { count: number; averageScore: number }>
  difficultyBreakdown: Record<string, { count: number; averageScore: number }>
} {
  if (responses.length === 0) {
    return {
      totalScenarios: 0,
      averageScore: 0,
      categoryBreakdown: {},
      difficultyBreakdown: {}
    }
  }
  
  const totalScore = responses.reduce((sum, response) => sum + response.score, 0)
  const averageScore = totalScore / responses.length
  
  const categoryBreakdown: Record<string, { count: number; totalScore: number }> = {}
  const difficultyBreakdown: Record<string, { count: number; totalScore: number }> = {}
  
  responses.forEach(response => {
    // Note: This would need scenario data to be complete
    // For now, we'll use a simplified approach
    const category = 'unknown'
    const difficulty = 'unknown'
    
    if (!categoryBreakdown[category]) {
      categoryBreakdown[category] = { count: 0, totalScore: 0 }
    }
    if (!difficultyBreakdown[difficulty]) {
      difficultyBreakdown[difficulty] = { count: 0, totalScore: 0 }
    }
    
    categoryBreakdown[category].count++
    categoryBreakdown[category].totalScore += response.score
    difficultyBreakdown[difficulty].count++
    difficultyBreakdown[difficulty].totalScore += response.score
  })
  
  return {
    totalScenarios: responses.length,
    averageScore,
    categoryBreakdown: Object.fromEntries(
      Object.entries(categoryBreakdown).map(([category, data]) => [
        category,
        { count: data.count, averageScore: data.totalScore / data.count }
      ])
    ),
    difficultyBreakdown: Object.fromEntries(
      Object.entries(difficultyBreakdown).map(([difficulty, data]) => [
        difficulty,
        { count: data.count, averageScore: data.totalScore / data.count }
      ])
    )
  }
} 