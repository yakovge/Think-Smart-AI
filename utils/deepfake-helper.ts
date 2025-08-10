import { DeepfakeImage } from '@/types'
import { addDeepfakeImage } from '@/data/deepfake-images'

/**
 * Utility function to easily add new deepfake images
 * Usage: addNewDeepfakeImage({
 *   id: 'person-4',
 *   url: '/images/deepfake/person-4.jpg',
 *   isReal: false,
 *   category: 'person',
 *   difficulty: 'medium',
 *   clues: ['Your clues here'],
 *   explanation: 'Your explanation here'
 * })
 */
export const addNewDeepfakeImage = (image: DeepfakeImage): void => {
  addDeepfakeImage(image)
  console.log(`✅ Added deepfake image: ${image.id}`)
}

/**
 * Template for creating new deepfake images
 */
export const createDeepfakeImageTemplate = (
  id: string,
  isReal: boolean,
  category: 'person' | 'object' | 'scene',
  difficulty: 'easy' | 'medium' | 'hard',
  clues: string[],
  explanation: string
): DeepfakeImage => {
  return {
    id,
    url: `/images/deepfake/${id}.jpg`,
    isReal,
    category,
    difficulty,
    clues,
    explanation
  }
}

/**
 * Quick add function for common deepfake patterns
 */
export const quickAddDeepfake = (
  id: string,
  isReal: boolean,
  explanation: string,
  clues: string[]
): void => {
  const image = createDeepfakeImageTemplate(
    id,
    isReal,
    'person',
    'medium',
    clues,
    explanation
  )
  addNewDeepfakeImage(image)
}

// Example usage:
// quickAddDeepfake(
//   'person-4',
//   false,
//   'Notice the unnatural reflections and perfect symmetry.',
//   ['Unnatural reflections', 'Perfect symmetry', 'Too smooth skin']
// ) 