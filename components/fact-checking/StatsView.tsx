'use client'

import { motion } from 'framer-motion'
import { 
  TrendingUp, 
  Target, 
  Clock, 
  Trophy, 
  BarChart3, 
  ArrowLeft,
  Star
} from 'lucide-react'
import { useFactCheckingStats } from '@/lib/store'
import { FACT_CHECKING_LEVELS, getDifficultyColor } from '@/utils/fact-game'

interface StatsViewProps {
  onBack: () => void
}

export function StatsView({ onBack }: StatsViewProps) {
  const stats = useFactCheckingStats()

  const levelStatsArray = Object.entries(stats.levelStats).map(([level, data]) => ({
    level: parseInt(level),
    ...data,
    levelInfo: FACT_CHECKING_LEVELS[parseInt(level) - 1]
  })).sort((a, b) => a.level - b.level)

  const categoryStatsArray = Object.entries(stats.categoryStats).map(([category, data]) => ({
    category,
    ...data
  })).sort((a, b) => b.accuracy - a.accuracy)

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-center space-x-4 mb-8">
        <button onClick={onBack} className="btn-secondary">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Levels
        </button>
        <h1 className="text-3xl font-bold text-gray-900">Your Statistics</h1>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-blue-100 rounded-lg">
              <Target className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">{stats.totalQuestions}</div>
              <div className="text-sm text-gray-600">Total Questions</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-green-100 rounded-lg">
              <Trophy className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">{stats.totalCorrect}</div>
              <div className="text-sm text-gray-600">Correct Answers</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-purple-100 rounded-lg">
              <TrendingUp className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">{Math.round(stats.overallAccuracy)}%</div>
              <div className="text-sm text-gray-600">Overall Accuracy</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-yellow-100 rounded-lg">
              <Clock className="h-6 w-6 text-yellow-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">{Math.round(stats.averageResponseTime)}s</div>
              <div className="text-sm text-gray-600">Avg Response Time</div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Level Performance */}
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
            <BarChart3 className="h-5 w-5 mr-2" />
            Level Performance
          </h2>
          
          {levelStatsArray.length > 0 ? (
            <div className="space-y-4">
              {levelStatsArray.map((levelStat) => (
                <motion.div
                  key={levelStat.level}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="border rounded-lg p-4"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className="font-semibold text-gray-900">
                        Level {levelStat.level}
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        getDifficultyColor(levelStat.levelInfo.difficulty)
                      }`}>
                        {levelStat.levelInfo.difficulty}
                      </span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 text-yellow-500 fill-current" />
                      <span className="font-medium">{levelStat.bestScore}</span>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <div className="text-gray-600">Attempts</div>
                      <div className="font-medium">{levelStat.attempts}</div>
                    </div>
                    <div>
                      <div className="text-gray-600">Completed</div>
                      <div className="font-medium">{levelStat.completed}</div>
                    </div>
                    <div>
                      <div className="text-gray-600">Accuracy</div>
                      <div className="font-medium">{Math.round(levelStat.averageAccuracy)}%</div>
                    </div>
                  </div>
                  
                  {/* Progress bar */}
                  <div className="mt-3">
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${Math.min(100, levelStat.averageAccuracy)}%` }}
                      />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-gray-500">
              <BarChart3 className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No level data yet. Complete some levels to see your performance!</p>
            </div>
          )}
        </div>

        {/* Category Performance */}
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
            <Target className="h-5 w-5 mr-2" />
            Category Performance
          </h2>
          
          {categoryStatsArray.length > 0 ? (
            <div className="space-y-4">
              {categoryStatsArray.map((categoryStat, index) => (
                <motion.div
                  key={categoryStat.category}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="border rounded-lg p-4"
                >
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-medium text-gray-900">{categoryStat.category}</h3>
                    <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                      categoryStat.accuracy >= 80 ? 'bg-green-100 text-green-600' :
                      categoryStat.accuracy >= 60 ? 'bg-yellow-100 text-yellow-600' :
                      'bg-red-100 text-red-600'
                    }`}>
                      {Math.round(categoryStat.accuracy)}%
                    </div>
                  </div>
                  
                  <div className="flex justify-between text-sm text-gray-600 mb-2">
                    <span>{categoryStat.correct} correct</span>
                    <span>{categoryStat.total} total</span>
                  </div>
                  
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full transition-all duration-500 ${
                        categoryStat.accuracy >= 80 ? 'bg-green-500' :
                        categoryStat.accuracy >= 60 ? 'bg-yellow-500' :
                        'bg-red-500'
                      }`}
                      style={{ width: `${Math.min(100, categoryStat.accuracy)}%` }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-gray-500">
              <Target className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No category data yet. Answer some questions to see your category performance!</p>
            </div>
          )}
        </div>
      </div>

      {/* Performance Tips */}
      {stats.totalQuestions > 0 && (
        <div className="mt-8 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">📈 Performance Insights</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {stats.overallAccuracy < 70 && (
              <div className="bg-white rounded-lg p-4">
                <h4 className="font-medium text-red-600 mb-2">Focus on Accuracy</h4>
                <p className="text-sm text-gray-700">
                  Your accuracy is below 70%. Take more time to read questions carefully before answering.
                </p>
              </div>
            )}
            
            {stats.averageResponseTime > 10 && (
              <div className="bg-white rounded-lg p-4">
                <h4 className="font-medium text-yellow-600 mb-2">Improve Speed</h4>
                <p className="text-sm text-gray-700">
                  Try to answer questions more quickly to earn speed bonuses and higher scores.
                </p>
              </div>
            )}
            
            {categoryStatsArray.length > 1 && (
              <div className="bg-white rounded-lg p-4">
                <h4 className="font-medium text-blue-600 mb-2">Strengthen Weak Areas</h4>
                <p className="text-sm text-gray-700">
                  Focus on improving your weakest category: {categoryStatsArray[categoryStatsArray.length - 1]?.category}
                </p>
              </div>
            )}
            
            {stats.overallAccuracy >= 90 && (
              <div className="bg-white rounded-lg p-4">
                <h4 className="font-medium text-green-600 mb-2">Excellent Performance!</h4>
                <p className="text-sm text-gray-700">
                  You're doing great! Your accuracy is excellent. Keep challenging yourself with higher levels.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}