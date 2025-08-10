// App configuration
export const APP_CONFIG = {
  name: 'ThinkSmart.AI',
  version: '0.1.0',
  description: 'Learn AI with critical thinking',
  url: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
  apiUrl: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api',
} as const

// Game configuration
export const GAME_CONFIG = {
  escapeRoom: {
    timeLimit: 600, // 10 minutes in seconds
    maxHints: 3,
    bonusPoints: 500,
  },
  scoring: {
    lessonCompletion: 100,
    scenarioCompletion: 150,
    deepfakeAccuracy: 10, // points per correct answer
    promptExcellence: 50,
    streakBonus: 25,
  },
  achievements: {
    firstLesson: { id: 'first-lesson', points: 50 },
    scenarioMaster: { id: 'scenario-master', points: 200 },
    deepfakeDetective: { id: 'deepfake-detective', points: 300 },
    promptWizard: { id: 'prompt-wizard', points: 250 },
    escapeMaster: { id: 'escape-master', points: 500 },
    streakChampion: { id: 'streak-champion', points: 100 },
  },
} as const

// UI configuration
export const UI_CONFIG = {
  colors: {
    primary: {
      50: '#eff6ff',
      100: '#dbeafe',
      500: '#3b82f6',
      600: '#2563eb',
      700: '#1d4ed8',
    },
    secondary: {
      50: '#fdf4ff',
      100: '#fae8ff',
      500: '#8b5cf6',
      600: '#7c3aed',
      700: '#6d28d9',
    },
    success: {
      50: '#f0fdf4',
      100: '#dcfce7',
      500: '#10b981',
      600: '#059669',
      700: '#047857',
    },
    warning: {
      50: '#fffbeb',
      100: '#fef3c7',
      500: '#f59e0b',
      600: '#d97706',
      700: '#b45309',
    },
    danger: {
      50: '#fef2f2',
      100: '#fee2e2',
      500: '#ef4444',
      600: '#dc2626',
      700: '#b91c1c',
    },
  },
  animations: {
    duration: {
      fast: 150,
      normal: 300,
      slow: 500,
    },
    easing: {
      ease: 'ease',
      easeIn: 'ease-in',
      easeOut: 'ease-out',
      easeInOut: 'ease-in-out',
    },
  },
  breakpoints: {
    sm: 640,
    md: 768,
    lg: 1024,
    xl: 1280,
    '2xl': 1536,
  },
} as const

// Navigation configuration
export const NAVIGATION = {
  main: [
    { id: 'lessons', title: 'Lessons', href: '/lessons', description: 'Learn AI fundamentals' },
    { id: 'scenarios', title: 'Scenarios', href: '/scenarios', description: 'Practice AI detection' },
    { id: 'deepfake', title: 'Deepfake Detective', href: '/deepfake', description: 'Spot AI-generated content' },
    { id: 'prompts', title: 'Prompt Master', href: '/prompts', description: 'Master AI prompting' },
    { id: 'escape-room', title: 'Escape Room', href: '/escape-room', description: 'Solve AI puzzles' },
  ],
  footer: [
    { id: 'dashboard', title: 'Dashboard', href: '/dashboard' },
    { id: 'leaderboard', title: 'Leaderboard', href: '/leaderboard' },
    { id: 'help', title: 'Help Center', href: '/help' },
    { id: 'about', title: 'About Us', href: '/about' },
    { id: 'contact', title: 'Contact', href: '/contact' },
    { id: 'privacy', title: 'Privacy Policy', href: '/privacy' },
    { id: 'terms', title: 'Terms of Service', href: '/terms' },
    { id: 'feedback', title: 'Feedback', href: '/feedback' },
  ],
} as const

// Content categories
export const CONTENT_CATEGORIES = {
  lessons: ['Fundamentals', 'Skills', 'Ethics', 'Advanced'],
  scenarios: ['misinformation', 'bias', 'hallucination', 'manipulation'],
  puzzles: ['ai-detection', 'logic', 'pattern', 'text'],
  difficulties: ['easy', 'medium', 'hard'] as const,
} as const

// Local storage keys
export const STORAGE_KEYS = {
  userProgress: 'thinksmart-user-progress',
  userSettings: 'thinksmart-user-settings',
  gameState: 'thinksmart-game-state',
  achievements: 'thinksmart-achievements',
  analytics: 'thinksmart-analytics',
} as const

// API endpoints
export const API_ENDPOINTS = {
  lessons: '/api/lessons',
  scenarios: '/api/scenarios',
  puzzles: '/api/puzzles',
  progress: '/api/progress',
  achievements: '/api/achievements',
  analytics: '/api/analytics',
  user: '/api/user',
} as const

// Error messages
export const ERROR_MESSAGES = {
  network: 'Network error. Please check your connection.',
  unauthorized: 'You are not authorized to access this resource.',
  notFound: 'The requested resource was not found.',
  serverError: 'Server error. Please try again later.',
  validation: 'Please check your input and try again.',
  timeout: 'Request timed out. Please try again.',
} as const

// Success messages
export const SUCCESS_MESSAGES = {
  lessonCompleted: 'Lesson completed successfully!',
  scenarioCompleted: 'Scenario completed successfully!',
  achievementUnlocked: 'Achievement unlocked!',
  progressSaved: 'Progress saved successfully!',
  settingsUpdated: 'Settings updated successfully!',
} as const

// Validation rules
export const VALIDATION_RULES = {
  username: {
    minLength: 3,
    maxLength: 20,
    pattern: /^[a-zA-Z0-9_-]+$/,
  },
  email: {
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  },
  password: {
    minLength: 8,
    pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]/,
  },
} as const

// Performance thresholds
export const PERFORMANCE = {
  maxParticles: 50,
  animationFrameRate: 60,
  debounceDelay: 300,
  throttleDelay: 100,
  cacheExpiry: 5 * 60 * 1000, // 5 minutes
} as const 