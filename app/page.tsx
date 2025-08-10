'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Brain, 
  Video, 
  Search, 
  Target, 
  Trophy, 
  Shield, 
  Play, 
  ArrowRight,
  Sparkles,
  Users,
  BookOpen,
  Zap,
  Lock,
  Star,
  TrendingUp,
  Award
} from 'lucide-react'
import Link from 'next/link'
import { PageLayout, PageHeader } from '@/components/layout/PageLayout'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { useAppStore } from '@/lib/store'

interface Feature {
  icon: React.ComponentType<{ className?: string }>
  title: string
  description: string
  color: string
  href: string
  badge?: string
}

interface Stat {
  number: string
  label: string
  icon: React.ComponentType<{ className?: string }>
}

const features: Feature[] = [
  {
    icon: Video,
    title: "Video Lessons",
    description: "Learn from animated characters about AI prompting, hallucinations, ethics, and more",
    color: "from-blue-500 to-cyan-500",
    href: "/lessons"
  },
  {
    icon: Search,
    title: "AI Scenarios",
    description: "Practice detecting AI misinformation and logical fallacies in interactive scenarios",
    color: "from-purple-500 to-pink-500",
    href: "/scenarios"
  },
  {
    icon: Shield,
    title: "Deepfake Detective",
    description: "Train your eye to spot AI-generated images and videos with visual cues",
    color: "from-green-500 to-emerald-500",
    href: "/deepfake"
  },
  {
    icon: Target,
    title: "Prompt Master",
    description: "Perfect your AI prompting skills with real-time feedback and suggestions",
    color: "from-orange-500 to-red-500",
    href: "/prompts"
  },
  {
    icon: Lock,
    title: "AI Escape Room",
    description: "Solve AI-themed puzzles and escape the virtual room using critical thinking",
    color: "from-indigo-500 to-purple-500",
    href: "/escape-room"
  }
]

const stats: Stat[] = [
  { number: "10+", label: "Interactive Lessons", icon: BookOpen },
  { number: "50+", label: "AI Scenarios", icon: Search },
  { number: "100+", label: "Deepfake Images", icon: Shield },
  { number: "1000+", label: "Students Learning", icon: Users }
]

export default function HomePage() {
  const { progress, achievements } = useAppStore()

  const completedLessons = progress.lessonsCompleted.length
  const unlockedAchievements = achievements.filter(a => a.unlocked).length
  const totalScore = progress.totalScore

  return (
    <PageLayout>
      {/* Hero Section */}
      <PageHeader
        title="Learn AI with Critical Thinking"
        description="An engaging educational platform that teaches teens and kids to use AI critically, safely, and effectively. Interactive lessons, real-world scenarios, and fun challenges await!"
      >
        <div className="flex items-center space-x-4">
          <Badge variant="success" size="lg">
            <Sparkles className="h-4 w-4 mr-1" />
            New Features
          </Badge>
        </div>
      </PageHeader>

      {/* Features Grid */}
      <section className="mb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={feature.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="group"
              >
                <Link href={feature.href}>
                  <Card className="h-full cursor-pointer transition-all duration-300 hover:shadow-lg">
                    <div className="flex items-start space-x-4">
                      <div className={`p-3 rounded-lg bg-gradient-to-r ${feature.color} text-white`}>
                        <Icon className="h-6 w-6" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <h3 className="text-lg font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">
                            {feature.title}
                          </h3>
                          {feature.badge && (
                            <Badge variant="info" size="sm">
                              {feature.badge}
                            </Badge>
                          )}
                        </div>
                        <p className="text-gray-600 text-sm leading-relaxed">
                          {feature.description}
                        </p>
                        <div className="flex items-center mt-4 text-primary-600 group-hover:text-primary-700 transition-colors">
                          <span className="text-sm font-medium">Learn More</span>
                          <ArrowRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </div>
                  </Card>
                </Link>
              </motion.div>
            )
          })}
        </div>
      </section>

      {/* Stats Section */}
      <section className="mb-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
                  <div className="flex justify-center mb-3">
                    <div className="p-3 rounded-full bg-primary-100 text-primary-600">
                      <Icon className="h-6 w-6" />
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-gray-900 mb-1">
                    {stat.number}
                  </div>
                  <div className="text-sm text-gray-600">
                    {stat.label}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </section>

      {/* Progress Section */}
      <section className="mb-16">
        <Card>
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Your Learning Journey
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-600 mb-2">
                  {completedLessons}
                </div>
                <div className="text-sm text-gray-600">Lessons Completed</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 mb-2">
                  {unlockedAchievements}
                </div>
                <div className="text-sm text-gray-600">Achievements Unlocked</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600 mb-2">
                  {totalScore}
                </div>
                <div className="text-sm text-gray-600">Total Score</div>
              </div>
            </div>
            <Link href="/dashboard">
              <Button size="lg" icon={<Trophy className="h-5 w-5" />}>
                View Dashboard
              </Button>
            </Link>
          </div>
        </Card>
      </section>

      {/* CTA Section */}
      <section className="text-center">
        <Card className="bg-gradient-to-r from-primary-600 to-primary-700 text-white">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold mb-4">
              Ready to Master AI?
            </h2>
            <p className="text-primary-100 text-lg mb-6">
              Join thousands of students learning to use AI responsibly and effectively.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/lessons">
                <Button variant="secondary" size="lg" icon={<Play className="h-5 w-5" />}>
                  Start Learning
                </Button>
              </Link>
              <Link href="/scenarios">
                <Button variant="outline" size="lg" icon={<Zap className="h-5 w-5" />}>
                  Try Scenarios
                </Button>
              </Link>
            </div>
          </div>
        </Card>
      </section>
    </PageLayout>
  )
} 