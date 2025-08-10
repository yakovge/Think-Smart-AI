// Mock AI agent implementation that works without external dependencies
// This provides realistic AI analysis simulation for development

export interface AIAnalysisResult {
  clarity: number;
  specificity: number;
  context: number;
  constraints: number;
  tone: number;
  structure: number;
  overall: number;
  category: string;
  feedback: string[];
  suggestions: string[];
  strengths: string[];
  improvements: string[];
  confidence: number;
  improvedPrompt: string;
  reasoning: string;
  grade?: string;
}

export interface PromptCategory {
  name: string;
  description: string;
  examples: string[];
  bestPractices: string[];
}

const promptCategories: Record<string, PromptCategory> = {
  writing: {
    name: 'Writing',
    description: 'Academic, creative, or professional writing prompts',
    examples: [
      'Write a 1200-word academic essay analyzing economic impacts with APA citations',
      'Create a compelling story about a character facing a moral dilemma',
      'Draft a professional email requesting a meeting with specific agenda items'
    ],
    bestPractices: [
      'Specify word count or length requirements',
      'Include citation style and format requirements',
      'Define the target audience and reading level',
      'Specify the desired tone and style',
      'Include specific topics or focus areas'
    ]
  },
  analysis: {
    name: 'Analysis',
    description: 'Data analysis, research, or analytical thinking prompts',
    examples: [
      'Analyze the correlation between X and Y variables with statistical significance testing',
      'Compare three different approaches to solving problem Z',
      'Evaluate the effectiveness of strategy A based on specific metrics'
    ],
    bestPractices: [
      'Define the scope and boundaries of analysis',
      'Specify required methodologies or frameworks',
      'Include specific metrics or evaluation criteria',
      'Define the expected output format',
      'Specify the depth and detail level required'
    ]
  },
  creative: {
    name: 'Creative',
    description: 'Storytelling, artistic, or imaginative prompts',
    examples: [
      'Write a 500-word fantasy story about a magical library',
      'Design a character with specific personality traits and backstory',
      'Create a scene description with particular mood and atmosphere'
    ],
    bestPractices: [
      'Define the creative constraints and boundaries',
      'Specify the desired emotional tone or mood',
      'Include character or setting requirements',
      'Define the creative style or genre',
      'Specify the target audience or purpose'
    ]
  },
  technical: {
    name: 'Technical',
    description: 'Programming, engineering, or technical problem-solving prompts',
    examples: [
      'Write a Python function to sort a list with specific time complexity requirements',
      'Design a database schema for an e-commerce system with specific entities',
      'Debug this code snippet and explain the issue and solution'
    ],
    bestPractices: [
      'Specify programming language and version requirements',
      'Include performance or efficiency requirements',
      'Define input/output formats and constraints',
      'Specify error handling requirements',
      'Include testing or validation requirements'
    ]
  },
  research: {
    name: 'Research',
    description: 'Academic research, investigation, or inquiry prompts',
    examples: [
      'Research the latest developments in renewable energy technology',
      'Find peer-reviewed studies on the effects of meditation on stress',
      'Investigate the historical context of event X with primary sources'
    ],
    bestPractices: [
      'Define the research scope and timeframe',
      'Specify required source types and credibility levels',
      'Include specific research questions or hypotheses',
      'Define the expected output format and structure',
      'Specify the depth and breadth of research required'
    ]
  }
};

// Smart prompt analysis algorithm that provides realistic scoring
function analyzePromptIntelligently(prompt: string): AIAnalysisResult {
  const lowerPrompt = prompt.toLowerCase();
  const words = prompt.split(/\s+/).length;
  
  // Analyze different aspects
  let clarity = 70;
  let specificity = 60;
  let context = 65;
  let constraints = 55;
  let tone = 75;
  let structure = 70;
  
  // Clarity analysis
  if (prompt.includes('?') || prompt.includes('how') || prompt.includes('what')) clarity += 10;
  if (words > 20) clarity += 5;
  if (words < 5) clarity -= 15;
  
  // Specificity analysis
  if (/\d+/.test(prompt)) specificity += 15; // Contains numbers
  if (/\b(use|include|specify|define|provide)\b/.test(lowerPrompt)) specificity += 10;
  if (/\b(example|sample|template|format)\b/.test(lowerPrompt)) specificity += 8;
  
  // Context analysis
  if (/\b(for|to|about|regarding|concerning)\b/.test(lowerPrompt)) context += 10;
  if (/\b(audience|readers|students|professionals|beginners)\b/.test(lowerPrompt)) context += 15;
  if (/\b(purpose|goal|objective|aim)\b/.test(lowerPrompt)) context += 10;
  
  // Constraints analysis
  if (/\b(limit|maximum|minimum|within|between)\b/.test(lowerPrompt)) constraints += 15;
  if (/\b(deadline|time|date|schedule)\b/.test(lowerPrompt)) constraints += 10;
  if (/\b(budget|cost|free|paid)\b/.test(lowerPrompt)) constraints += 8;
  
  // Tone analysis
  if (/\b(professional|formal|academic|business)\b/.test(lowerPrompt)) tone += 10;
  if (/\b(casual|friendly|conversational|informal)\b/.test(lowerPrompt)) tone += 8;
  if (/\b(urgent|important|critical|essential)\b/.test(lowerPrompt)) tone += 5;
  
  // Structure analysis
  if (/\b(first|second|third|finally|then|next)\b/.test(lowerPrompt)) structure += 10;
  if (/\b(introduction|conclusion|summary|overview)\b/.test(lowerPrompt)) structure += 12;
  if (/\b(step|phase|stage|part|section)\b/.test(lowerPrompt)) structure += 8;
  
  // Detect category and adjust scores
  const category = detectCategory(prompt);
  if (category === 'technical' && /\b(code|function|algorithm)\b/.test(lowerPrompt)) {
    specificity += 10;
    constraints += 8;
  }
  if (category === 'creative' && /\b(story|character|scene)\b/.test(lowerPrompt)) {
    clarity += 8;
    tone += 5;
  }
  
  // Ensure scores are within bounds
  clarity = Math.max(0, Math.min(100, clarity));
  specificity = Math.max(0, Math.min(100, specificity));
  context = Math.max(0, Math.min(100, context));
  constraints = Math.max(0, Math.min(100, constraints));
  tone = Math.max(0, Math.min(100, tone));
  structure = Math.max(0, Math.min(100, structure));
  
  // Calculate overall score
  const overall = Math.round((clarity + specificity + context + constraints + tone + structure) / 6);
  
  // Generate feedback based on scores
  const feedback: string[] = [];
  const suggestions: string[] = [];
  const strengths: string[] = [];
  const improvements: string[] = [];
  
  if (clarity >= 80) strengths.push('Clear and understandable instructions');
  if (clarity < 60) {
    improvements.push('Instructions could be clearer');
    suggestions.push('Use simpler language and shorter sentences');
  }
  
  if (specificity >= 75) strengths.push('Specific requirements provided');
  if (specificity < 60) {
    improvements.push('Lacks specific details');
    suggestions.push('Include numbers, examples, or specific criteria');
  }
  
  if (context >= 75) strengths.push('Good context and purpose definition');
  if (context < 60) {
    improvements.push('Missing context or audience information');
    suggestions.push('Specify who this is for and what the goal is');
  }
  
  if (constraints >= 70) strengths.push('Clear constraints defined');
  if (constraints < 60) {
    improvements.push('Missing constraints or limitations');
    suggestions.push('Include time limits, format requirements, or scope boundaries');
  }
  
  if (tone >= 75) strengths.push('Appropriate tone for the purpose');
  if (tone < 60) {
    improvements.push('Tone could be more appropriate');
    suggestions.push('Consider the audience and adjust formality level');
  }
  
  if (structure >= 75) strengths.push('Well-organized structure');
  if (structure < 60) {
    improvements.push('Could benefit from better organization');
    suggestions.push('Use clear sections, steps, or bullet points');
  }
  
  // Generate improved prompt
  let improvedPrompt = prompt;
  if (specificity < 70) {
    improvedPrompt += ' Please provide specific examples and include relevant details.';
  }
  if (context < 70) {
    improvedPrompt += ' Specify the target audience and intended purpose.';
  }
  if (constraints < 70) {
    improvedPrompt += ' Include any time constraints or format requirements.';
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
    confidence: 85,
    improvedPrompt,
    reasoning: `Analysis based on prompt engineering best practices. The prompt ${overall >= 70 ? 'shows good structure' : 'could benefit from improvements'} in key areas like clarity, specificity, and context.`
  };
}

export async function analyzePromptWithAI(prompt: string, useRealAPI: boolean = true): Promise<AIAnalysisResult> {
  // Try to use real Claude API if enabled
  if (useRealAPI && typeof window !== 'undefined') {
    try {
      const response = await fetch('/api/analyze-prompt', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt }),
      });

      if (response.ok) {
        const data = await response.json();
        return data;
      } else if (response.status === 401 || response.status === 500) {
        // Fall back to mock analysis if API is not configured
        console.warn('Claude API not available, using mock analysis');
      } else {
        throw new Error(`API error: ${response.status}`);
      }
    } catch (error) {
      console.error('Failed to use Claude API:', error);
      // Fall back to mock analysis
    }
  }
  
  // Simulate AI processing delay for mock analysis
  await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));
  
  // Use intelligent mock analysis as fallback
  const result = analyzePromptIntelligently(prompt);
  
  // Add grade calculation for mock analysis
  function calculateGrade(score: number): string {
    if (score >= 95) return 'A+';
    if (score >= 90) return 'A';
    if (score >= 87) return 'A-';
    if (score >= 83) return 'B+';
    if (score >= 80) return 'B';
    if (score >= 77) return 'B-';
    if (score >= 73) return 'C+';
    if (score >= 70) return 'C';
    if (score >= 67) return 'C-';
    if (score >= 63) return 'D+';
    if (score >= 60) return 'D';
    return 'F';
  }
  
  return {
    ...result,
    grade: calculateGrade(result.overall)
  };
}

export function getPromptCategories(): Record<string, PromptCategory> {
  return promptCategories;
}

export function detectCategory(prompt: string): string {
  const lowerPrompt = prompt.toLowerCase();
  
  // Technical indicators
  if (/\b(code|function|algorithm|api|database|server|debug|optimize|implement)\b/.test(lowerPrompt)) {
    return 'technical';
  }
  
  // Analysis indicators
  if (/\b(analyze|data|statistics|metrics|trends|calculate|compare|chart|graph)\b/.test(lowerPrompt)) {
    return 'analysis';
  }
  
  // Creative indicators
  if (/\b(story|creative|imagine|describe|narrate|character|plot|scene|dialogue)\b/.test(lowerPrompt)) {
    return 'creative';
  }
  
  // Research indicators
  if (/\b(research|study|findings|literature|review|evidence|methodology|conclusion)\b/.test(lowerPrompt)) {
    return 'research';
  }
  
  // Default to writing
  return 'writing';
}
