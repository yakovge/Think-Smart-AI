'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Navigation } from './Navigation'
import AnimatedBackground from '@/components/ui/AnimatedBackground'

export interface PageLayoutProps {
  children: React.ReactNode
  showBackground?: boolean
  className?: string
}

export function PageLayout({ 
  children, 
  showBackground = true, 
  className = '' 
}: PageLayoutProps) {
  return (
    <div className="min-h-screen relative overflow-visible">
      {showBackground && <AnimatedBackground />}
      
      <Navigation />
      
      <main className={`pt-20 pb-8 px-4 sm:px-6 lg:px-8 overflow-visible ${className}`}>
        <div className="max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  )
}

export function PageHeader({ 
  title, 
  description, 
  children 
}: { 
  title: string
  description?: string
  children?: React.ReactNode 
}) {
  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            {title}
          </h1>
          {description && (
            <p className="text-gray-600 text-lg">
              {description}
            </p>
          )}
        </div>
        {children}
      </div>
    </div>
  )
}

export function PageSection({ 
  title, 
  children, 
  className = '' 
}: { 
  title?: string
  children: React.ReactNode
  className?: string 
}) {
  return (
    <section className={`mb-8 ${className}`}>
      {title && (
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">
          {title}
        </h2>
      )}
      {children}
    </section>
  )
} 