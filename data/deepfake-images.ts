import { DeepfakeImage } from '@/types'

export const deepfakeImages: DeepfakeImage[] = [
  // Temporarily commented out until image files are added
  // {
  //   id: 'person-1',
  //   url: '/images/deepfake/person-1.jpg',
  //   isReal: false,
  //   category: 'person',
  //   difficulty: 'easy',
  //   clues: ['Unnatural eye reflections', 'Inconsistent lighting on face', 'Blurry edges around hair'],
  //   explanation: 'This is a deepfake. Notice the unnatural reflections in the eyes and inconsistent lighting across the face. Real photos have more natural light distribution.'
  // },
  // {
  //   id: 'person-2',
  //   url: '/images/deepfake/person-2.jpg',
  //   isReal: true,
  //   category: 'person',
  //   difficulty: 'easy',
  //   clues: ['Natural skin texture', 'Consistent lighting', 'Realistic shadows'],
  //   explanation: 'This is a real photo. The skin texture looks natural, lighting is consistent, and shadows follow realistic patterns.'
  // },
  // {
  //   id: 'person-3',
  //   url: '/images/deepfake/person-3.jpg',
  //   isReal: false,
  //   category: 'person',
  //   difficulty: 'medium',
  //   clues: ['Necklace melting into skin', 'Overly perfect teeth', 'Unnatural skin texture'],
  //   explanation: 'Notice that it looks as if her necklace "melt" into her skin, creating "V" shape on her neck. In addition, her teeth look overly perfect.'
  // },
  // {
  //   id: 'person-4',
  //   url: '/images/deepfake/person-4.jpg',
  //   isReal: false,
  //   category: 'person',
  //   difficulty: 'medium',
  //   clues: ['Overly perfect teeth', 'Unnatural skin smoothness', 'Perfect symmetry in facial features'],
  //   explanation: 'This is an AI-generated image. Notice the unnaturally perfect teeth with uniform whiteness and shape, plus the overly smooth skin texture that lacks natural imperfections.'
  // },
  {
    id: 'object-1',
    url: '/images/deepfake/object-1.jpg',
    isReal: false,
    category: 'object',
    difficulty: 'medium',
    clues: ['Perfect symmetry', 'Too smooth surfaces', 'Unrealistic reflections'],
    explanation: 'This is AI-generated. The object has unnaturally perfect symmetry and surfaces that are too smooth to be real.'
  },
  {
    id: 'object-2',
    url: '/images/deepfake/object-2.jpg',
    isReal: true,
    category: 'object',
    difficulty: 'medium',
    clues: ['Natural lighting patterns', 'Realistic depth of field', 'Natural shadows and highlights'],
    explanation: 'This is a real photo. The light falls naturally on the dog and background. Shadows and highlights match the direction of sunlight. Leaves, stems, and grass have natural blur and depth of field.'
  },
  // {
  //   id: 'scene-1',
  //   url: '/images/deepfake/scene-1.jpg',
  //   isReal: false,
  //   category: 'scene',
  //   difficulty: 'hard',
  //   clues: ['Inconsistent perspective', 'Floating objects', 'Unrealistic shadows'],
  //   explanation: 'This is a deepfake scene. Notice how some objects seem to float and the perspective doesn\'t quite make sense.'
  // }
]

// Helper functions for managing deepfake images
export const getDeepfakeImageById = (id: string): DeepfakeImage | undefined => {
  return deepfakeImages.find(image => image.id === id)
}

export const getDeepfakeImagesByCategory = (category: DeepfakeImage['category']): DeepfakeImage[] => {
  return deepfakeImages.filter(image => image.category === category)
}

export const getDeepfakeImagesByDifficulty = (difficulty: DeepfakeImage['difficulty']): DeepfakeImage[] => {
  return deepfakeImages.filter(image => image.difficulty === difficulty)
}

export const getRandomDeepfakeImage = (): DeepfakeImage => {
  return deepfakeImages[Math.floor(Math.random() * deepfakeImages.length)]
}

export const addDeepfakeImage = (image: DeepfakeImage): void => {
  deepfakeImages.push(image)
}

export const removeDeepfakeImage = (id: string): void => {
  const index = deepfakeImages.findIndex(image => image.id === id)
  if (index > -1) {
    deepfakeImages.splice(index, 1)
  }
} 