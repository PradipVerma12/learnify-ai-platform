"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import {
  Bell,
  BookOpen,
  Calendar,
  FileText,
  GraduationCap,
  BookMarked,
  ListTodo,
  Clock,
  MessageCircle,
  Sparkles,
  TrendingUp,
  Award,
  Target
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const menuItems = [
  { icon: Bell, label: "Announcements", href: "/dashboard/announcements", color: "bg-chart-1", count: 3 },
  { icon: BookOpen, label: "Courses", href: "/dashboard/courses", color: "bg-primary", count: 12 },
  { icon: Calendar, label: "Schedule", href: "/dashboard/schedule", color: "bg-chart-2", count: 5 },
  { icon: FileText, label: "Assignments", href: "/dashboard/assignments", color: "bg-chart-4", count: 4 },
  { icon: GraduationCap, label: "Lessons", href: "/dashboard/lessons", color: "bg-accent", count: 24 },
  { icon: BookMarked, label: "E-books", href: "/dashboard/ebooks", color: "bg-chart-3", count: 8 },
  { icon: ListTodo, label: "Planner", href: "/dashboard/planner", color: "bg-chart-5", count: 7 },
  { icon: Clock, label: "Recently", href: "/dashboard/recently", color: "bg-muted-foreground", count: 15 },
]

const recentActivities = [
  { type: "course", title: "Completed Machine Learning Chapter 5", time: "2 hours ago", icon: BookOpen },
  { type: "assignment", title: "Submitted Data Science Project", time: "5 hours ago", icon: FileText },
  { type: "lesson", title: "Watched React Hooks Tutorial", time: "Yesterday", icon: GraduationCap },
  { type: "quiz", title: "Scored 95% on Python Quiz", time: "2 days ago", icon: Award },
]

const upcomingTasks = [
  { title: "Complete AI Ethics Module", due: "Today", priority: "high" },
  { title: "Submit Project Proposal", due: "Tomorrow", priority: "medium" },
  { title: "Review Statistics Notes", due: "In 3 days", priority: "low" },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05
    }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
}

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Welcome back, John!</h1>
          <p className="text-muted-foreground mt-1">{"Here's what's happening with your learning today."}</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary/10 text-primary">
            <TrendingUp className="w-4 h-4" />
            <span className="font-medium">7 day streak!</span>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {[
          { label: "Hours Learned", value: "48.5", change: "+12%", icon: Clock },
          { label: "Courses Active", value: "6", change: "+2", icon: BookOpen },
          { label: "Assignments Done", value: "23", change: "+5", icon: FileText },
          { label: "Current Streak", value: "7 days", change: "Best!", icon: Target }
        ].map((stat) => (
          <motion.div key={stat.label} variants={itemVariants}>
            <Card className="rounded-2xl border-border">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <stat.icon className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-xs font-medium text-chart-5">{stat.change}</span>
                </div>
                <div className="mt-3">
                  <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Menu Grid */}
      <div>
        <h2 className="text-lg font-semibold text-foreground mb-4">Quick Access</h2>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4"
        >
          {menuItems.map((item) => (
            <motion.div key={item.href} variants={itemVariants}>
              <Link href={item.href}>
                <motion.div
                  whileHover={{ y: -4, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="bg-card rounded-2xl border border-border p-4 hover:shadow-lg transition-shadow cursor-pointer"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className={`w-12 h-12 rounded-xl ${item.color} flex items-center justify-center`}>
                      <item.icon className="w-6 h-6 text-white" />
                    </div>
                    {item.count > 0 && (
                      <span className="px-2 py-1 text-xs font-medium rounded-full bg-secondary text-foreground">
                        {item.count}
                      </span>
                    )}
                  </div>
                  <h3 className="font-semibold text-foreground">{item.label}</h3>
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* AI Tools Quick Access */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Card className="rounded-2xl border-border bg-gradient-to-br from-primary/5 to-accent/5">
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center">
                  <Sparkles className="w-7 h-7 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">AI Learning Assistant</h3>
                  <p className="text-muted-foreground">Get instant help with any topic</p>
                </div>
              </div>
              <div className="flex gap-3 w-full sm:w-auto">
                <Link href="/dashboard/chat" className="flex-1 sm:flex-initial">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full px-4 py-2.5 rounded-xl bg-primary text-primary-foreground font-medium flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Start Chat
                  </motion.button>
                </Link>
                <Link href="/dashboard/tools" className="flex-1 sm:flex-initial">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full px-4 py-2.5 rounded-xl bg-secondary text-foreground font-medium flex items-center justify-center gap-2"
                  >
                    <Sparkles className="w-4 h-4" />
                    AI Tools
                  </motion.button>
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Bottom Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Course Progress */}
        <Card className="rounded-2xl border-border">
          <CardHeader>
            <CardTitle className="text-lg">Course Progress</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { name: "Machine Learning Fundamentals", progress: 75, color: "bg-primary" },
              { name: "Data Science with Python", progress: 45, color: "bg-chart-2" },
              { name: "Web Development Bootcamp", progress: 90, color: "bg-chart-5" },
              { name: "AI Ethics & Society", progress: 30, color: "bg-accent" }
            ].map((course) => (
              <div key={course.name}>
                <div className="flex justify-between text-sm mb-2">
                  <span className="font-medium text-foreground">{course.name}</span>
                  <span className="text-muted-foreground">{course.progress}%</span>
                </div>
                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${course.progress}%` }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className={`h-full ${course.color} rounded-full`}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card className="rounded-2xl border-border">
          <CardHeader>
            <CardTitle className="text-lg">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.map((activity, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center flex-shrink-0">
                    <activity.icon className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-foreground truncate">{activity.title}</p>
                    <p className="text-sm text-muted-foreground">{activity.time}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Tasks */}
        <Card className="rounded-2xl border-border">
          <CardHeader>
            <CardTitle className="text-lg">Upcoming Tasks</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {upcomingTasks.map((task, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center justify-between p-3 rounded-xl bg-secondary/50"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-2 h-2 rounded-full ${
                      task.priority === "high" ? "bg-destructive" : 
                      task.priority === "medium" ? "bg-chart-4" : "bg-chart-5"
                    }`} />
                    <span className="font-medium text-foreground">{task.title}</span>
                  </div>
                  <span className="text-sm text-muted-foreground">{task.due}</span>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Leaderboard */}
        <Card className="rounded-2xl border-border">
          <CardHeader>
            <CardTitle className="text-lg">Top Learners This Week</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { name: "Sarah Johnson", points: 2450, avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop" },
                { name: "Pradip Verma", points: 2200, avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop", isYou: true },
                { name: "Mike Chen", points: 1980, avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop" },
              ].map((user, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`flex items-center gap-3 p-3 rounded-xl ${user.isYou ? "bg-primary/10 border border-primary/20" : ""}`}
                >
                  <span className="text-lg font-bold text-muted-foreground w-6">#{index + 1}</span>
                  <Avatar className="w-10 h-10">
                    <AvatarImage src={user.avatar} />
                    <AvatarFallback>{user.name[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="font-medium text-foreground">{user.name} {user.isYou && <span className="text-primary text-sm">(You)</span>}</p>
                  </div>
                  <span className="font-semibold text-primary">{user.points} pts</span>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
