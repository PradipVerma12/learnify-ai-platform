"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowLeft, Clock, BookOpen, FileText, GraduationCap, MessageCircle, Award, Play, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const recentActivities = [
  {
    id: 1,
    type: "lesson",
    title: "Completed: Neural Networks Basics",
    description: "Machine Learning Fundamentals",
    time: "2 hours ago",
    icon: GraduationCap,
    color: "bg-primary"
  },
  {
    id: 2,
    type: "assignment",
    title: "Submitted: Data Analysis Report",
    description: "Data Science with Python",
    time: "5 hours ago",
    icon: FileText,
    color: "bg-chart-2"
  },
  {
    id: 3,
    type: "quiz",
    title: "Scored 95% on Python Quiz",
    description: "Data Science with Python",
    time: "Yesterday",
    icon: Award,
    color: "bg-chart-4"
  },
  {
    id: 4,
    type: "chat",
    title: "AI Chat: Explained recursion",
    description: "30 minute session",
    time: "Yesterday",
    icon: MessageCircle,
    color: "bg-accent"
  },
  {
    id: 5,
    type: "course",
    title: "Started: Deep Learning Specialization",
    description: "By Dr. Andrew Ng",
    time: "2 days ago",
    icon: BookOpen,
    color: "bg-chart-5"
  },
  {
    id: 6,
    type: "video",
    title: "Watched: React Hooks Tutorial",
    description: "Web Development Bootcamp",
    time: "2 days ago",
    icon: Play,
    color: "bg-chart-3"
  },
  {
    id: 7,
    type: "lesson",
    title: "Completed: CSS Grid Layout",
    description: "Web Development Bootcamp",
    time: "3 days ago",
    icon: GraduationCap,
    color: "bg-primary"
  },
  {
    id: 8,
    type: "assignment",
    title: "Submitted: HTML/CSS Project",
    description: "Web Development Bootcamp",
    time: "3 days ago",
    icon: FileText,
    color: "bg-chart-2"
  },
  {
    id: 9,
    type: "event",
    title: "Attended: Live Q&A Session",
    description: "Career Advice with Experts",
    time: "4 days ago",
    icon: Calendar,
    color: "bg-chart-1"
  },
  {
    id: 10,
    type: "quiz",
    title: "Scored 88% on React Quiz",
    description: "Web Development Bootcamp",
    time: "5 days ago",
    icon: Award,
    color: "bg-chart-4"
  },
  {
    id: 11,
    type: "chat",
    title: "AI Chat: Data structures help",
    description: "45 minute session",
    time: "5 days ago",
    icon: MessageCircle,
    color: "bg-accent"
  },
  {
    id: 12,
    type: "lesson",
    title: "Completed: Linear Regression",
    description: "Machine Learning Fundamentals",
    time: "1 week ago",
    icon: GraduationCap,
    color: "bg-primary"
  },
]

const groupByDate = (activities: typeof recentActivities) => {
  const groups: { [key: string]: typeof recentActivities } = {}
  
  activities.forEach(activity => {
    const dateKey = activity.time.includes("ago") || activity.time === "Yesterday" 
      ? (activity.time.includes("hours") ? "Today" : activity.time.includes("Yesterday") ? "Yesterday" : "This Week")
      : activity.time.includes("week") ? "Last Week" : "Earlier"
    
    if (!groups[dateKey]) {
      groups[dateKey] = []
    }
    groups[dateKey].push(activity)
  })
  
  return groups
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05 }
  }
}

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0 }
}

export default function RecentlyPage() {
  const groupedActivities = groupByDate(recentActivities)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/dashboard">
          <Button variant="ghost" size="icon" className="rounded-xl">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-foreground">Recent Activity</h1>
          <p className="text-muted-foreground">Your learning history</p>
        </div>
      </div>

      {/* Activity Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Lessons", value: recentActivities.filter(a => a.type === "lesson").length, icon: GraduationCap, color: "bg-primary" },
          { label: "Assignments", value: recentActivities.filter(a => a.type === "assignment").length, icon: FileText, color: "bg-chart-2" },
          { label: "Quizzes", value: recentActivities.filter(a => a.type === "quiz").length, icon: Award, color: "bg-chart-4" },
          { label: "AI Chats", value: recentActivities.filter(a => a.type === "chat").length, icon: MessageCircle, color: "bg-accent" },
        ].map((stat) => (
          <Card key={stat.label} className="rounded-2xl border-border">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl ${stat.color} flex items-center justify-center`}>
                  <stat.icon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Activity Timeline */}
      <div className="space-y-8">
        {Object.entries(groupedActivities).map(([date, activities]) => (
          <div key={date}>
            <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <Clock className="w-5 h-5 text-primary" />
              {date}
            </h2>
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-3"
            >
              {activities.map((activity) => (
                <motion.div key={activity.id} variants={itemVariants}>
                  <Card className="rounded-2xl border-border hover:shadow-md transition-shadow">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-xl ${activity.color} flex items-center justify-center flex-shrink-0`}>
                          <activity.icon className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-foreground">{activity.title}</p>
                          <p className="text-sm text-muted-foreground">{activity.description}</p>
                        </div>
                        <div className="text-right flex-shrink-0">
                          <p className="text-sm text-muted-foreground">{activity.time}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        ))}
      </div>

      {/* Load More */}
      <div className="text-center">
        <Button variant="outline" className="rounded-xl">
          Load More Activity
        </Button>
      </div>
    </div>
  )
}
