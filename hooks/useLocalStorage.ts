import { useState, useEffect, useCallback } from 'react'

interface UseLocalStorageOptions {
  serialize?: (value: any) => string
  deserialize?: (value: string) => any
  onError?: (error: Error) => void
}

export function useLocalStorage<T>(
  key: string,
  initialValue: T,
  options: UseLocalStorageOptions = {}
): [T, (value: T | ((val: T) => T)) => void, () => void] {
  const {
    serialize = JSON.stringify,
    deserialize = JSON.parse,
    onError = console.error,
  } = options

  // Get from local storage then parse stored json or return initialValue
  const [storedValue, setStoredValue] = useState<T>(() => {
    if (typeof window === 'undefined') {
      return initialValue
    }

    try {
      const item = window.localStorage.getItem(key)
      return item ? deserialize(item) : initialValue
    } catch (error) {
      onError(error as Error)
      return initialValue
    }
  })

  // Return a wrapped version of useState's setter function that persists the new value to localStorage
  const setValue = useCallback(
    (value: T | ((val: T) => T)) => {
      try {
        // Allow value to be a function so we have the same API as useState
        const valueToStore = value instanceof Function ? value(storedValue) : value
        
        // Save state
        setStoredValue(valueToStore)
        
        // Save to local storage
        if (typeof window !== 'undefined') {
          window.localStorage.setItem(key, serialize(valueToStore))
        }
      } catch (error) {
        onError(error as Error)
      }
    },
    [key, serialize, storedValue, onError]
  )

  // Remove value from localStorage
  const removeValue = useCallback(() => {
    try {
      setStoredValue(initialValue)
      if (typeof window !== 'undefined') {
        window.localStorage.removeItem(key)
      }
    } catch (error) {
      onError(error as Error)
    }
  }, [key, initialValue, onError])

  // Listen for changes to this localStorage key from other tabs/windows
  useEffect(() => {
    if (typeof window === 'undefined') return

    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === key && e.newValue !== null) {
        try {
          setStoredValue(deserialize(e.newValue))
        } catch (error) {
          onError(error as Error)
        }
      }
    }

    window.addEventListener('storage', handleStorageChange)
    return () => window.removeEventListener('storage', handleStorageChange)
  }, [key, deserialize, onError])

  return [storedValue, setValue, removeValue]
}

// Specialized hooks for common use cases
export function useUserProgress() {
  return useLocalStorage('thinksmart-user-progress', {
    lessonsCompleted: [],
    scenariosCompleted: [],
    deepfakeRounds: 0,
    promptAttempts: 0,
    totalScore: 0,
    badges: [],
    streak: 0,
    lastActivity: new Date().toISOString(),
  })
}

export function useUserSettings() {
  return useLocalStorage('thinksmart-user-settings', {
    dyslexicFont: false,
    highContrast: false,
    reducedMotion: false,
    fontSize: 'medium' as const,
    soundEnabled: true,
    keyboardNavigation: false,
  })
}

export function useGameState() {
  return useLocalStorage('thinksmart-game-state', {
    currentLesson: undefined,
    currentScenario: undefined,
    deepfakeScore: 0,
    promptScore: 0,
    escapeRoomProgress: {
      solvedPuzzles: [],
      timeRemaining: 600,
      hintsUsed: 0,
      completed: false,
    },
  })
} 