'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Trophy, 
  Star, 
  Target, 
  TrendingUp, 
  Calendar,
  Award,
  CheckCircle,
  ArrowLeft
} from 'lucide-react'
import Link from 'next/link'
import { useAppStore, useProgress, useAchievements, useTotalScore } from '@/lib/store'
import { Achievement } from '@/types'
import { ErrorBoundary } from '@/components/common/ErrorBoundary'
import LoadingSpinner from '@/components/common/LoadingSpinner'

export default function DashboardPage() {
  const progress = useProgress()
  const achievements = useAchievements()
  const totalScore = useTotalScore()
  const [selectedAchievement, setSelectedAchievement] = useState<Achievement | null>(null)

  const stats = [
    {
      title: "Total Score",
      value: totalScore,
      icon: Trophy,
      color: "text-yellow-600",
      bgColor: "bg-yellow-100"
    },
    {
      title: "Lessons Completed",
      value: progress.lessonsCompleted.length,
      icon: CheckCircle,
      color: "text-green-600",
      bgColor: "bg-green-100"
    },
    {
      title: "Achievements",
      value: achievements.filter((a: Achievement) => a.unlocked).length,
      icon: Award,
      color: "text-purple-600",
      bgColor: "bg-purple-100"
    },
    {
      title: "Learning Streak",
      value: progress.streak,
      icon: TrendingUp,
      color: "text-blue-600",
      bgColor: "bg-blue-100"
    }
  ]

  const recentActivity = [
    {
      type: "lesson",
      title: "Completed AI Basics",
      description: "You finished the fundamentals lesson",
      time: "2 hours ago",
      icon: CheckCircle,
      color: "text-green-500"
    },
    {
      type: "achievement",
      title: "First Steps",
      description: "You unlocked your first achievement",
      time: "1 day ago",
      icon: Star,
      color: "text-yellow-500"
    },
    {
      type: "quiz",
      title: "Quiz Master",
      description: "You scored 100% on a quiz",
      time: "3 days ago",
      icon: Target,
      color: "text-blue-500"
    }
  ]

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="mb-8">
            <Link 
              href="/" 
              className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-4"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Link>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Your Dashboard</h1>
            <p className="text-lg text-gray-600">
              Track your progress and celebrate your achievements
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-lg shadow-md p-6"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  </div>
                  <div className={`p-3 rounded-full ${stat.bgColor}`}>
                    <stat.icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Achievements */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Achievements</h2>
              <div className="space-y-4">
                {achievements.map((achievement) => (
                  <motion.div
                    key={achievement.id}
                    whileHover={{ scale: 1.02 }}
                    className={`p-4 rounded-lg border cursor-pointer transition-all ${
                      achievement.unlocked 
                        ? 'border-green-200 bg-green-50' 
                        : 'border-gray-200 bg-gray-50'
                    }`}
                    onClick={() => setSelectedAchievement(achievement)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <span className="text-2xl">{achievement.icon}</span>
                        <div>
                          <h3 className={`font-medium ${
                            achievement.unlocked ? 'text-green-800' : 'text-gray-600'
                          }`}>
                            {achievement.name}
                          </h3>
                          <p className={`text-sm ${
                            achievement.unlocked ? 'text-green-600' : 'text-gray-500'
                          }`}>
                            {achievement.description}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        {achievement.unlocked && (
                          <CheckCircle className="h-5 w-5 text-green-500" />
                        )}
                        <span className="text-sm font-medium text-gray-500">
                          {achievement.points} pts
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Activity</h2>
              <div className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50"
                  >
                    <div className={`p-2 rounded-full bg-gray-100`}>
                      <activity.icon className={`h-4 w-4 ${activity.color}`} />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900">{activity.title}</h3>
                      <p className="text-sm text-gray-600">{activity.description}</p>
                    </div>
                    <span className="text-xs text-gray-500">{activity.time}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Achievement Modal */}
          {selectedAchievement && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
              <div className="bg-white rounded-lg max-w-md w-full mx-4 p-6">
                <div className="text-center">
                  <div className="text-4xl mb-4">{selectedAchievement.icon}</div>
                  <h2 className="text-xl font-bold text-gray-900 mb-2">
                    {selectedAchievement.name}
                  </h2>
                  <p className="text-gray-600 mb-4">
                    {selectedAchievement.description}
                  </p>
                  
                  <div className="flex items-center justify-center space-x-4 mb-6">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-purple-600">
                        {selectedAchievement.points}
                      </div>
                      <div className="text-sm text-gray-500">Points</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-600">
                        {selectedAchievement.category}
                      </div>
                      <div className="text-sm text-gray-500">Category</div>
                    </div>
                  </div>

                  {selectedAchievement.unlocked && (
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
                      <p className="text-green-800 text-sm">
                        Unlocked on {selectedAchievement.unlockedAt?.toLocaleDateString()}
                      </p>
                    </div>
                  )}

                  <button
                    onClick={() => setSelectedAchievement(null)}
                    className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </ErrorBoundary>
  )
} 