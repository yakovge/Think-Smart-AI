'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/utils/cn'

interface CardProps {
  children: React.ReactNode
  className?: string
  onClick?: () => void
  disabled?: boolean
  loading?: boolean
  hover?: boolean
  padding?: 'none' | 'sm' | 'md' | 'lg'
  shadow?: 'none' | 'sm' | 'md' | 'lg'
  border?: boolean
  gradient?: string
}

const paddingClasses = {
  none: '',
  sm: 'p-3',
  md: 'p-4',
  lg: 'p-6'
}

const shadowClasses = {
  none: '',
  sm: 'shadow-sm',
  md: 'shadow-md',
  lg: 'shadow-lg'
}

export default function Card({
  children,
  className = '',
  onClick,
  disabled = false,
  loading = false,
  hover = false,
  padding = 'md',
  shadow = 'md',
  border = true,
  gradient
}: CardProps) {
  const baseClasses = cn(
    'relative rounded-lg transition-all duration-200',
    border && 'border border-gray-200',
    shadowClasses[shadow],
    paddingClasses[padding],
    gradient && `bg-gradient-to-r ${gradient}`,
    !gradient && 'bg-white',
    hover && !disabled && 'hover:shadow-lg hover:-translate-y-1 cursor-pointer',
    disabled && 'opacity-50 cursor-not-allowed',
    loading && 'pointer-events-none',
    className
  )

  const content = (
    <>
      {loading && (
        <div className="absolute inset-0 bg-white/80 backdrop-blur-sm rounded-lg flex items-center justify-center z-10">
          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary-600"></div>
        </div>
      )}
      {children}
    </>
  )

  if (onClick && !disabled) {
    return (
      <motion.div
        className={baseClasses}
        onClick={onClick}
        whileHover={hover ? { scale: 1.02 } : undefined}
        whileTap={hover ? { scale: 0.98 } : undefined}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            onClick()
          }
        }}
        aria-disabled={disabled}
      >
        {content}
      </motion.div>
    )
  }

  return (
    <div className={baseClasses}>
      {content}
    </div>
  )
}

// Specialized card components
interface FeatureCardProps {
  icon: React.ComponentType<{ className?: string }>
  title: string
  description: string
  color: string
  href?: string
  onClick?: () => void
  disabled?: boolean
}

export function FeatureCard({
  icon: Icon,
  title,
  description,
  color,
  href,
  onClick,
  disabled = false
}: FeatureCardProps) {
  const handleClick = () => {
    if (onClick) onClick()
  }

  return (
    <Card
      onClick={handleClick}
      disabled={disabled}
      hover={true}
      className="group"
    >
      <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
        <Icon className="h-6 w-6 text-white" />
      </div>
      <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600 mb-4">{description}</p>
      {href && (
        <div className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium group-hover:translate-x-1 transition-transform">
          Learn More
          <svg className="h-4 w-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      )}
    </Card>
  )
}

interface StatsCardProps {
  title: string
  value: string | number
  description?: string
  trend?: 'up' | 'down' | 'neutral'
  trendValue?: string
  icon?: React.ComponentType<{ className?: string }>
}

export function StatsCard({
  title,
  value,
  description,
  trend,
  trendValue,
  icon: Icon
}: StatsCardProps) {
  const getTrendColor = () => {
    switch (trend) {
      case 'up': return 'text-green-600'
      case 'down': return 'text-red-600'
      default: return 'text-gray-600'
    }
  }

  const getTrendIcon = () => {
    switch (trend) {
      case 'up': return '↗'
      case 'down': return '↘'
      default: return '→'
    }
  }

  return (
    <Card className="text-center">
      {Icon && (
        <div className="mx-auto mb-4">
          <Icon className="h-8 w-8 text-primary-600" />
        </div>
      )}
      <h3 className="text-sm font-medium text-gray-600 mb-2">{title}</h3>
      <div className="text-3xl font-bold text-gray-900 mb-1">{value}</div>
      {description && (
        <p className="text-sm text-gray-500 mb-2">{description}</p>
      )}
      {trend && trendValue && (
        <div className={`text-sm font-medium ${getTrendColor()}`}>
          {getTrendIcon()} {trendValue}
        </div>
      )}
    </Card>
  )
} 