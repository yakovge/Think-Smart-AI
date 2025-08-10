'use client'

import { motion } from 'framer-motion'
import { 
  Lock, 
  Star, 
  Trophy, 
  Target, 
  Timer, 
  Zap,
  CheckCircle,
  Play,
  BarChart3
} from 'lucide-react'
import { useFactCheckingProgress, useFactCheckingStats } from '@/lib/store'
import { FactCheckingLevel } from '@/types'
import { 
  FACT_CHECKING_LEVELS, 
  getDifficultyColor, 
  getLevelStatus,
  getOverallProgress,
  isLevelUnlocked 
} from '@/utils/fact-game'

interface LevelSelectorProps {
  onSelectLevel: (level: number) => void
  onViewStats: () => void
}

export function LevelSelector({ onSelectLevel, onViewStats }: LevelSelectorProps) {
  const { currentLevel, maxUnlockedLevel } = useFactCheckingProgress()
  const stats = useFactCheckingStats()
  
  // Update levels with user progress
  const levelsWithProgress = FACT_CHECKING_LEVELS.map(level => {
    const levelStats = stats.levelStats[level.level]
    return {
      ...level,
      unlocked: isLevelUnlocked(level.level, Object.keys(stats.levelStats).map(Number)),
      completed: !!levelStats?.completed,
      bestScore: levelStats?.bestScore || 0,
      bestAccuracy: levelStats?.averageAccuracy || 0,
      totalAttempts: levelStats?.attempts || 0
    }
  })

  const completedLevels = levelsWithProgress.filter(l => l.completed).map(l => l.level)
  const overallProgress = getOverallProgress(completedLevels)

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header Stats */}
      <div className="bg-white rounded-lg shadow-sm border p-6 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600">{overallProgress}%</div>
            <div className="text-sm text-gray-600">Overall Progress</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600">{completedLevels.length}/10</div>
            <div className="text-sm text-gray-600">Levels Completed</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-600">{Math.round(stats.overallAccuracy)}%</div>
            <div className="text-sm text-gray-600">Overall Accuracy</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-yellow-600">{stats.totalCorrect}</div>
            <div className="text-sm text-gray-600">Total Correct</div>
          </div>
        </div>

        <div className="mt-6">
          <button onClick={onViewStats} className="btn-secondary w-full md:w-auto">
            <BarChart3 className="h-4 w-4 mr-2" />
            View Detailed Stats
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-2xl font-bold text-gray-900">Fact-Checking Levels</h2>
          <span className="text-sm text-gray-600">{overallProgress}% Complete</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div 
            className="bg-gradient-to-r from-blue-500 to-purple-500 h-3 rounded-full transition-all duration-700"
            style={{ width: `${overallProgress}%` }}
          />
        </div>
      </div>

      {/* Level Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {levelsWithProgress.map((level, index) => {
          const status = getLevelStatus(level, completedLevels)
          const isCurrentLevel = level.level === currentLevel
          
          return (
            <motion.div
              key={level.level}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`
                relative bg-white rounded-lg shadow-sm border-2 transition-all duration-300 hover:shadow-lg
                ${status === 'locked' ? 'border-gray-200 opacity-60' : 
                  status === 'completed' ? 'border-green-200 bg-green-50' : 
                  isCurrentLevel ? 'border-blue-300 bg-blue-50' : 'border-gray-200 hover:border-blue-200'}
              `}
            >
              {/* Level Header */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center space-x-2 mb-1">
                      <h3 className="text-lg font-semibold text-gray-900">
                        Level {level.level}
                      </h3>
                      {status === 'completed' && (
                        <CheckCircle className="h-5 w-5 text-green-500" />
                      )}
                      {status === 'locked' && (
                        <Lock className="h-5 w-5 text-gray-400" />
                      )}
                    </div>
                    <h4 className="font-medium text-gray-800 mb-2">{level.name}</h4>
                  </div>
                  
                  {status === 'completed' && (
                    <div className="text-right">
                      <div className="flex items-center space-x-1 text-yellow-500 mb-1">
                        <Star className="h-4 w-4 fill-current" />
                        <span className="text-sm font-medium">{level.bestScore}</span>
                      </div>
                      <div className="text-xs text-gray-600">
                        {Math.round(level.bestAccuracy)}% accuracy
                      </div>
                    </div>
                  )}
                </div>

                <p className="text-sm text-gray-600 mb-4">{level.description}</p>

                {/* Level Stats */}
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="flex items-center space-x-2 text-xs text-gray-600">
                    <Target className="h-3 w-3" />
                    <span>{level.questionsPerLevel} questions</span>
                  </div>
                  <div className="flex items-center space-x-2 text-xs text-gray-600">
                    <Timer className="h-3 w-3" />
                    <span>{level.timePerQuestion}s each</span>
                  </div>
                  <div className="flex items-center space-x-2 text-xs text-gray-600">
                    <Zap className="h-3 w-3" />
                    <span>{level.pointsPerCorrect} pts</span>
                  </div>
                  <div className="flex items-center space-x-2 text-xs text-gray-600">
                    <Trophy className="h-3 w-3" />
                    <span>{level.totalAttempts} attempts</span>
                  </div>
                </div>

                {/* Difficulty Badge */}
                <div className="mb-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(level.difficulty)}`}>
                    {level.difficulty}
                  </span>
                </div>

                {/* Topics */}
                <div className="mb-4">
                  <div className="text-xs text-gray-500 mb-2">Topics:</div>
                  <div className="flex flex-wrap gap-1">
                    {level.topics.slice(0, 2).map((topic, i) => (
                      <span key={i} className="px-2 py-1 bg-gray-100 text-xs rounded text-gray-600">
                        {topic}
                      </span>
                    ))}
                    {level.topics.length > 2 && (
                      <span className="px-2 py-1 bg-gray-100 text-xs rounded text-gray-600">
                        +{level.topics.length - 2} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Action Button */}
                <div className="flex space-x-2">
                  <button
                    onClick={() => onSelectLevel(level.level)}
                    disabled={status === 'locked'}
                    className={`
                      flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-lg font-medium transition-colors
                      ${status === 'locked' 
                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                        : status === 'completed'
                        ? 'bg-green-500 hover:bg-green-600 text-white'
                        : 'bg-blue-500 hover:bg-blue-600 text-white'
                      }
                    `}
                  >
                    {status === 'locked' ? (
                      <>
                        <Lock className="h-4 w-4" />
                        <span className="text-sm">Locked</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-4 w-4" />
                        <span className="text-sm">
                          {status === 'completed' ? 'Play Again' : 'Start Level'}
                        </span>
                      </>
                    )}
                  </button>
                </div>

                {/* Unlock Requirement */}
                {status === 'locked' && level.level > 1 && (
                  <div className="mt-3 text-xs text-gray-500 text-center">
                    Complete Level {level.level - 1} to unlock
                  </div>
                )}
              </div>

              {/* Current Level Indicator */}
              {isCurrentLevel && status === 'available' && (
                <div className="absolute -top-2 -right-2 bg-blue-500 text-white text-xs font-bold py-1 px-2 rounded-full">
                  NEXT
                </div>
              )}
            </motion.div>
          )
        })}
      </div>

      {/* Tips Section */}
      <div className="mt-12 bg-blue-50 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-blue-900 mb-4">💡 Tips for Success</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <h4 className="font-medium text-blue-800 mb-2">Reading Carefully</h4>
            <p className="text-sm text-blue-700">
              Take time to read each fact completely. Look for specific numbers, dates, and claims that can be verified.
            </p>
          </div>
          <div>
            <h4 className="font-medium text-blue-800 mb-2">Trust Your Knowledge</h4>
            <p className="text-sm text-blue-700">
              Use your existing knowledge, but be wary of "facts" that sound too good to be true or contradict common knowledge.
            </p>
          </div>
          <div>
            <h4 className="font-medium text-blue-800 mb-2">Speed vs Accuracy</h4>
            <p className="text-sm text-blue-700">
              While speed matters for bonus points, accuracy is more important. Think through your answer before responding.
            </p>
          </div>
          <div>
            <h4 className="font-medium text-blue-800 mb-2">Learn from Explanations</h4>
            <p className="text-sm text-blue-700">
              Read the explanations after each question. They'll help you understand the reasoning and improve your skills.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}