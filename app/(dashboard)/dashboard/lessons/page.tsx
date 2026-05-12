"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowLeft, Search, Play, Clock, CheckCircle, Lock, BookOpen, Video, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const courseModules = [
  {
    id: 1,
    title: "Introduction to Machine Learning",
    course: "Machine Learning Fundamentals",
    totalLessons: 8,
    completedLessons: 6,
    lessons: [
      { id: 1, title: "What is Machine Learning?", duration: "15:30", type: "video", completed: true },
      { id: 2, title: "Types of Machine Learning", duration: "22:45", type: "video", completed: true },
      { id: 3, title: "Setting Up Your Environment", duration: "18:20", type: "video", completed: true },
      { id: 4, title: "Python Basics for ML", duration: "35:00", type: "video", completed: true },
      { id: 5, title: "Introduction to NumPy", duration: "28:15", type: "video", completed: true },
      { id: 6, title: "Data Preprocessing Basics", duration: "25:40", type: "video", completed: true },
      { id: 7, title: "Your First ML Model", duration: "32:00", type: "video", completed: false },
      { id: 8, title: "Module Quiz", duration: "30 min", type: "quiz", completed: false },
    ]
  },
  {
    id: 2,
    title: "Supervised Learning Algorithms",
    course: "Machine Learning Fundamentals",
    totalLessons: 10,
    completedLessons: 3,
    lessons: [
      { id: 9, title: "Linear Regression Theory", duration: "28:00", type: "video", completed: true },
      { id: 10, title: "Linear Regression Implementation", duration: "45:30", type: "video", completed: true },
      { id: 11, title: "Logistic Regression", duration: "35:20", type: "video", completed: true },
      { id: 12, title: "Decision Trees", duration: "40:00", type: "video", completed: false },
      { id: 13, title: "Random Forests", duration: "38:15", type: "video", completed: false, locked: true },
      { id: 14, title: "Support Vector Machines", duration: "42:30", type: "video", completed: false, locked: true },
      { id: 15, title: "K-Nearest Neighbors", duration: "25:00", type: "video", completed: false, locked: true },
      { id: 16, title: "Naive Bayes", duration: "30:00", type: "video", completed: false, locked: true },
      { id: 17, title: "Model Evaluation", duration: "35:00", type: "reading", completed: false, locked: true },
      { id: 18, title: "Module Quiz", duration: "45 min", type: "quiz", completed: false, locked: true },
    ]
  },
  {
    id: 3,
    title: "Data Manipulation with Pandas",
    course: "Data Science with Python",
    totalLessons: 6,
    completedLessons: 6,
    lessons: [
      { id: 19, title: "Introduction to Pandas", duration: "20:00", type: "video", completed: true },
      { id: 20, title: "DataFrames and Series", duration: "32:15", type: "video", completed: true },
      { id: 21, title: "Data Selection and Filtering", duration: "28:40", type: "video", completed: true },
      { id: 22, title: "Data Cleaning Techniques", duration: "45:00", type: "video", completed: true },
      { id: 23, title: "Grouping and Aggregation", duration: "35:30", type: "video", completed: true },
      { id: 24, title: "Module Quiz", duration: "25 min", type: "quiz", completed: true },
    ]
  },
  {
    id: 4,
    title: "React Fundamentals",
    course: "Web Development Bootcamp",
    totalLessons: 8,
    completedLessons: 8,
    lessons: [
      { id: 25, title: "Introduction to React", duration: "18:00", type: "video", completed: true },
      { id: 26, title: "Components and Props", duration: "28:30", type: "video", completed: true },
      { id: 27, title: "State and Lifecycle", duration: "35:45", type: "video", completed: true },
      { id: 28, title: "Handling Events", duration: "22:15", type: "video", completed: true },
      { id: 29, title: "Conditional Rendering", duration: "18:40", type: "video", completed: true },
      { id: 30, title: "Lists and Keys", duration: "24:00", type: "video", completed: true },
      { id: 31, title: "Forms in React", duration: "30:20", type: "video", completed: true },
      { id: 32, title: "Module Quiz", duration: "30 min", type: "quiz", completed: true },
    ]
  },
]

const typeIcons = {
  video: Video,
  reading: FileText,
  quiz: BookOpen,
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05 }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
}

export default function LessonsPage() {
  const [searchQuery, setSearchQuery] = useState("")

  const filteredModules = courseModules.filter(module =>
    module.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    module.course.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const totalLessons = courseModules.reduce((acc, m) => acc + m.totalLessons, 0)
  const completedLessons = courseModules.reduce((acc, m) => acc + m.completedLessons, 0)
  const overallProgress = Math.round((completedLessons / totalLessons) * 100)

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
          <h1 className="text-2xl font-bold text-foreground">Lessons</h1>
          <p className="text-muted-foreground">Continue your learning journey</p>
        </div>
      </div>

      {/* Overall Progress */}
      <Card className="rounded-2xl border-border bg-gradient-to-br from-primary/5 to-accent/5">
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-1">Overall Progress</h3>
              <p className="text-muted-foreground">{completedLessons} of {totalLessons} lessons completed</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-3xl font-bold text-foreground">{overallProgress}%</p>
                <p className="text-sm text-muted-foreground">Complete</p>
              </div>
            </div>
          </div>
          <div className="mt-4">
            <Progress value={overallProgress} className="h-2" />
          </div>
        </CardContent>
      </Card>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <Input
          placeholder="Search lessons..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10 rounded-xl"
        />
      </div>

      {/* Modules List */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-4"
      >
        <Accordion type="single" collapsible className="space-y-4">
          {filteredModules.map((module) => {
            const progress = Math.round((module.completedLessons / module.totalLessons) * 100)
            return (
              <motion.div key={module.id} variants={itemVariants}>
                <AccordionItem value={`module-${module.id}`} className="border-0">
                  <Card className="rounded-2xl border-border overflow-hidden">
                    <AccordionTrigger className="px-5 py-4 hover:no-underline hover:bg-secondary/30 transition-colors [&[data-state=open]]:bg-secondary/30">
                      <div className="flex items-center gap-4 flex-1 text-left">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                          progress === 100 ? "bg-chart-5" : "bg-primary"
                        }`}>
                          {progress === 100 ? (
                            <CheckCircle className="w-6 h-6 text-white" />
                          ) : (
                            <BookOpen className="w-6 h-6 text-white" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-foreground">{module.title}</h3>
                          <p className="text-sm text-muted-foreground">{module.course}</p>
                          <div className="flex items-center gap-3 mt-2">
                            <span className="text-xs text-muted-foreground">
                              {module.completedLessons}/{module.totalLessons} lessons
                            </span>
                            <div className="flex-1 max-w-32 h-1.5 bg-secondary rounded-full overflow-hidden">
                              <div
                                className={`h-full rounded-full ${progress === 100 ? "bg-chart-5" : "bg-primary"}`}
                                style={{ width: `${progress}%` }}
                              />
                            </div>
                            <span className="text-xs font-medium text-foreground">{progress}%</span>
                          </div>
                        </div>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className="px-5 pb-4 space-y-2">
                        {module.lessons.map((lesson, index) => {
                          const TypeIcon = typeIcons[lesson.type as keyof typeof typeIcons]
                          return (
                            <motion.div
                              key={lesson.id}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: index * 0.03 }}
                              className={`flex items-center gap-3 p-3 rounded-xl transition-colors ${
                                lesson.locked
                                  ? "bg-secondary/30 opacity-60"
                                  : "bg-secondary/50 hover:bg-secondary cursor-pointer"
                              }`}
                            >
                              <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                                lesson.completed ? "bg-chart-5" : lesson.locked ? "bg-muted" : "bg-primary/10"
                              }`}>
                                {lesson.locked ? (
                                  <Lock className="w-4 h-4 text-muted-foreground" />
                                ) : lesson.completed ? (
                                  <CheckCircle className="w-4 h-4 text-white" />
                                ) : (
                                  <TypeIcon className="w-4 h-4 text-primary" />
                                )}
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className={`font-medium ${lesson.locked ? "text-muted-foreground" : "text-foreground"}`}>
                                  {lesson.title}
                                </p>
                                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                  <Badge variant="secondary" className="text-xs capitalize">
                                    {lesson.type}
                                  </Badge>
                                  <span className="flex items-center gap-1">
                                    <Clock className="w-3 h-3" />
                                    {lesson.duration}
                                  </span>
                                </div>
                              </div>
                              {!lesson.locked && !lesson.completed && (
                                <Button size="sm" className="rounded-lg">
                                  <Play className="w-4 h-4 mr-1" />
                                  Start
                                </Button>
                              )}
                              {lesson.completed && (
                                <Badge variant="outline" className="text-chart-5 border-chart-5">
                                  Done
                                </Badge>
                              )}
                            </motion.div>
                          )
                        })}
                      </div>
                    </AccordionContent>
                  </Card>
                </AccordionItem>
              </motion.div>
            )
          })}
        </Accordion>

        {filteredModules.length === 0 && (
          <div className="text-center py-12">
            <BookOpen className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-2">No lessons found</h3>
            <p className="text-muted-foreground">Try adjusting your search</p>
          </div>
        )}
      </motion.div>
    </div>
  )
}
