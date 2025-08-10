'use client'

import { motion } from 'framer-motion'
import { Loader2 } from 'lucide-react'

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg' | 'xl'
  type?: 'spinner' | 'dots' | 'pulse'
  text?: string
  className?: string
}

const sizeClasses = {
  sm: 'w-4 h-4',
  md: 'w-6 h-6',
  lg: 'w-8 h-8',
  xl: 'w-12 h-12'
}

export default function LoadingSpinner({ 
  size = 'md', 
  type = 'spinner', 
  text,
  className = '' 
}: LoadingSpinnerProps) {
  const renderSpinner = () => {
    switch (type) {
      case 'dots':
        return (
          <div className="flex space-x-1">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className={`bg-current rounded-full ${sizeClasses[size]}`}
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.5, 1, 0.5]
                }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                  delay: i * 0.2
                }}
              />
            ))}
          </div>
        )
      
      case 'pulse':
        return (
          <motion.div
            className={`bg-current rounded-full ${sizeClasses[size]}`}
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.5, 1, 0.5]
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        )
      
      default:
        return (
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: 1,
              repeat: Infinity,
              ease: "linear"
            }}
          >
            <Loader2 className={sizeClasses[size]} />
          </motion.div>
        )
    }
  }

  return (
    <div className={`flex flex-col items-center justify-center space-y-3 ${className}`}>
      <div className="text-primary-600">
        {renderSpinner()}
      </div>
      {text && (
        <motion.p
          className="text-sm text-gray-600 text-center"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          {text}
        </motion.p>
      )}
    </div>
  )
}

// Specialized loading components
export function PageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <LoadingSpinner size="lg" text="Loading..." />
    </div>
  )
}

export function CardLoader() {
  return (
    <div className="p-6">
      <LoadingSpinner size="md" text="Loading content..." />
    </div>
  )
}

export function ButtonLoader() {
  return (
    <div className="flex items-center space-x-2">
      <LoadingSpinner size="sm" type="spinner" />
      <span>Loading...</span>
    </div>
  )
} 