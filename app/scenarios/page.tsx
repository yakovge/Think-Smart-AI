'use client'

import { useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { FactCheckingGame } from '@/components/fact-checking/FactCheckingGame'
import { LevelSelector } from '@/components/fact-checking/LevelSelector'
import { StatsView } from '@/components/fact-checking/StatsView'

type ViewState = 'levels' | 'game' | 'stats'

export default function ScenariosPage() {
  const [currentView, setCurrentView] = useState<ViewState>('levels')
  const [selectedLevel, setSelectedLevel] = useState<number>(1)

  const handleSelectLevel = (level: number) => {
    setSelectedLevel(level)
    setCurrentView('game')
  }

  const handleGameComplete = (completed: boolean) => {
    // Return to level selector
    setCurrentView('levels')
  }

  const handleReturnHome = () => {
    setCurrentView('levels')
  }

  const handleViewStats = () => {
    setCurrentView('stats')
  }

  const handleBackToLevels = () => {
    setCurrentView('levels')
  }

  return (
    <div className="min-h-screen gradient-bg">
      <div className="pt-20 pb-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header - only show on levels view */}
          {currentView === 'levels' && (
            <div className="flex items-center space-x-4 mb-8">
              <Link href="/" className="btn-secondary">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back Home
              </Link>
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                  Fact-Checking Challenge
                </h1>
                <p className="text-gray-600">
                  Test your ability to distinguish truth from fiction with AI-powered fact-checking
                </p>
              </div>
            </div>
          )}

          {/* Game header - only show during game */}
          {currentView === 'game' && (
            <div className="flex items-center space-x-4 mb-8">
              <button onClick={handleReturnHome} className="btn-secondary">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Exit Game
              </button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  Level {selectedLevel} - Fact Checking
                </h1>
                <p className="text-gray-600">
                  Determine whether each statement is true or false
                </p>
              </div>
            </div>
          )}

          {/* Content based on current view */}
          {currentView === 'levels' && (
            <LevelSelector 
              onSelectLevel={handleSelectLevel}
              onViewStats={handleViewStats}
            />
          )}

          {currentView === 'game' && (
            <FactCheckingGame 
              level={selectedLevel}
              onGameComplete={handleGameComplete}
              onReturnHome={handleReturnHome}
            />
          )}

          {currentView === 'stats' && (
            <StatsView onBack={handleBackToLevels} />
          )}
        </div>
      </div>
    </div>
  )
} 