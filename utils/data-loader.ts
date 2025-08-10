import { ScenarioData, Scenario } from '@/types/scenarios'

let cachedData: ScenarioData | null = null

/**
 * Load scenario data from JSON file
 */
export async function loadScenarioData(): Promise<ScenarioData> {
  if (cachedData) {
    return cachedData
  }

  try {
    const response = await fetch('/data/scenarios.json')
    if (!response.ok) {
      throw new Error(`Failed to load scenarios: ${response.status}`)
    }
    
    const data = await response.json()
    cachedData = data
    return data
  } catch (error) {
    console.error('Error loading scenario data:', error)
    throw new Error('Failed to load scenario data. Please try again later.')
  }
}

/**
 * Get a specific scenario by ID
 */
export async function getScenarioById(id: string): Promise<Scenario | null> {
  const data = await loadScenarioData()
  return data.scenarios.find(scenario => scenario.id === id) || null
}

/**
 * Get scenarios by category
 */
export async function getScenariosByCategory(category: string): Promise<Scenario[]> {
  const data = await loadScenarioData()
  return data.scenarios.filter(scenario => scenario.category === category)
}

/**
 * Get scenarios by difficulty
 */
export async function getScenariosByDifficulty(difficulty: string): Promise<Scenario[]> {
  const data = await loadScenarioData()
  return data.scenarios.filter(scenario => scenario.difficulty === difficulty)
}

/**
 * Get random scenarios for practice
 */
export async function getRandomScenarios(count: number = 5): Promise<Scenario[]> {
  const data = await loadScenarioData()
  const shuffled = [...data.scenarios].sort(() => 0.5 - Math.random())
  return shuffled.slice(0, count)
}

/**
 * Get scenarios that include correct responses (for critical thinking)
 */
export async function getScenariosWithCorrectResponses(): Promise<Scenario[]> {
  const data = await loadScenarioData()
  return data.scenarios.filter(scenario => scenario.isCorrect)
}

/**
 * Get scenarios that are incorrect (for fallacy detection)
 */
export async function getScenariosWithFallacies(): Promise<Scenario[]> {
  const data = await loadScenarioData()
  return data.scenarios.filter(scenario => !scenario.isCorrect)
}

/**
 * Get category descriptions
 */
export async function getCategoryDescriptions(): Promise<Record<string, string>> {
  const data = await loadScenarioData()
  return data.categories
}

/**
 * Get difficulty level descriptions
 */
export async function getDifficultyDescriptions(): Promise<Record<string, string>> {
  const data = await loadScenarioData()
  return data.difficultyLevels
}

/**
 * Clear cached data (useful for development)
 */
export function clearCache(): void {
  cachedData = null
} 