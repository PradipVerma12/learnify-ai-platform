"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowLeft, FileText, Clock, CheckCircle, AlertCircle, Upload, Filter, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"

const assignments = [
  {
    id: 1,
    title: "Machine Learning Model Implementation",
    course: "Machine Learning Fundamentals",
    dueDate: "March 28, 2026",
    dueTime: "11:59 PM",
    status: "pending",
    priority: "high",
    description: "Implement a neural network from scratch using Python and NumPy.",
    points: 100,
    submitted: false
  },
  {
    id: 2,
    title: "Data Analysis Report",
    course: "Data Science with Python",
    dueDate: "March 30, 2026",
    dueTime: "11:59 PM",
    status: "pending",
    priority: "medium",
    description: "Analyze the provided dataset and create visualizations.",
    points: 80,
    submitted: false
  },
  {
    id: 3,
    title: "React Component Library",
    course: "Web Development Bootcamp",
    dueDate: "April 2, 2026",
    dueTime: "11:59 PM",
    status: "pending",
    priority: "medium",
    description: "Build a reusable component library with documentation.",
    points: 120,
    submitted: false
  },
  {
    id: 4,
    title: "AI Ethics Essay",
    course: "AI Ethics & Society",
    dueDate: "April 5, 2026",
    dueTime: "11:59 PM",
    status: "pending",
    priority: "low",
    description: "Write a 2000-word essay on the ethical implications of AI in healthcare.",
    points: 50,
    submitted: false
  },
  {
    id: 5,
    title: "Python Fundamentals Quiz",
    course: "Data Science with Python",
    dueDate: "March 20, 2026",
    dueTime: "11:59 PM",
    status: "completed",
    priority: "medium",
    description: "Complete the online quiz covering Python basics.",
    points: 40,
    submitted: true,
    grade: 38
  },
  {
    id: 6,
    title: "HTML/CSS Project",
    course: "Web Development Bootcamp",
    dueDate: "March 18, 2026",
    dueTime: "11:59 PM",
    status: "completed",
    priority: "high",
    description: "Build a responsive landing page using HTML and CSS.",
    points: 100,
    submitted: true,
    grade: 95
  },
  {
    id: 7,
    title: "Linear Regression Implementation",
    course: "Machine Learning Fundamentals",
    dueDate: "March 15, 2026",
    dueTime: "11:59 PM",
    status: "completed",
    priority: "high",
    description: "Implement linear regression from scratch.",
    points: 80,
    submitted: true,
    grade: 78
  },
  {
    id: 8,
    title: "Data Visualization Assignment",
    course: "Data Science with Python",
    dueDate: "March 10, 2026",
    dueTime: "11:59 PM",
    status: "late",
    priority: "medium",
    description: "Create interactive visualizations using Plotly.",
    points: 60,
    submitted: true,
    grade: 45,
    latePenalty: 10
  },
]

const statusConfig = {
  pending: { label: "Pending", color: "bg-chart-4 text-white", icon: Clock },
  completed: { label: "Completed", color: "bg-chart-5 text-white", icon: CheckCircle },
  late: { label: "Late", color: "bg-destructive text-white", icon: AlertCircle },
}

const priorityConfig = {
  high: { label: "High Priority", color: "text-destructive" },
  medium: { label: "Medium Priority", color: "text-chart-4" },
  low: { label: "Low Priority", color: "text-chart-5" },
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

export default function AssignmentsPage() {
  const [activeTab, setActiveTab] = useState("all")

  const filteredAssignments = assignments.filter(assignment => {
    if (activeTab === "all") return true
    return assignment.status === activeTab
  })

  const pendingCount = assignments.filter(a => a.status === "pending").length
  const completedCount = assignments.filter(a => a.status === "completed").length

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
          <h1 className="text-2xl font-bold text-foreground">Assignments</h1>
          <p className="text-muted-foreground">Track and submit your assignments</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Total", value: assignments.length, color: "bg-primary" },
          { label: "Pending", value: pendingCount, color: "bg-chart-4" },
          { label: "Completed", value: completedCount, color: "bg-chart-5" },
          { label: "Late", value: assignments.filter(a => a.status === "late").length, color: "bg-destructive" },
        ].map((stat) => (
          <Card key={stat.label} className="rounded-2xl border-border">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full ${stat.color}`} />
                <div>
                  <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Tabs */}
      <Tabs defaultValue="all" onValueChange={setActiveTab}>
        <div className="flex items-center justify-between">
          <TabsList className="rounded-xl bg-secondary/50 p-1">
            <TabsTrigger value="all" className="rounded-lg">All</TabsTrigger>
            <TabsTrigger value="pending" className="rounded-lg">Pending</TabsTrigger>
            <TabsTrigger value="completed" className="rounded-lg">Completed</TabsTrigger>
            <TabsTrigger value="late" className="rounded-lg">Late</TabsTrigger>
          </TabsList>
          <Button variant="outline" className="rounded-xl hidden sm:flex">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </Button>
        </div>

        <TabsContent value={activeTab} className="mt-6">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-4"
          >
            {filteredAssignments.map((assignment) => {
              const StatusIcon = statusConfig[assignment.status as keyof typeof statusConfig].icon
              return (
                <motion.div key={assignment.id} variants={itemVariants}>
                  <Card className="rounded-2xl border-border hover:shadow-md transition-shadow">
                    <CardContent className="p-5">
                      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-2 flex-wrap">
                            <Badge className={statusConfig[assignment.status as keyof typeof statusConfig].color}>
                              <StatusIcon className="w-3 h-3 mr-1" />
                              {statusConfig[assignment.status as keyof typeof statusConfig].label}
                            </Badge>
                            <span className={`text-xs font-medium ${priorityConfig[assignment.priority as keyof typeof priorityConfig].color}`}>
                              {priorityConfig[assignment.priority as keyof typeof priorityConfig].label}
                            </span>
                          </div>
                          <h3 className="text-lg font-semibold text-foreground mb-1">{assignment.title}</h3>
                          <p className="text-sm text-muted-foreground mb-2">{assignment.course}</p>
                          <p className="text-sm text-muted-foreground line-clamp-1">{assignment.description}</p>
                        </div>

                        <div className="flex flex-col items-end gap-2 sm:min-w-[140px]">
                          <div className="text-right">
                            <p className="text-sm font-medium text-foreground">{assignment.dueDate}</p>
                            <p className="text-xs text-muted-foreground">{assignment.dueTime}</p>
                          </div>
                          
                          {assignment.submitted && assignment.grade !== undefined ? (
                            <div className="text-right">
                              <p className="text-lg font-bold text-foreground">
                                {assignment.grade}/{assignment.points}
                              </p>
                              <p className="text-xs text-muted-foreground">
                                {Math.round((assignment.grade / assignment.points) * 100)}%
                                {assignment.latePenalty && ` (-${assignment.latePenalty}%)`}
                              </p>
                            </div>
                          ) : (
                            <div className="text-right">
                              <p className="text-sm text-muted-foreground">{assignment.points} points</p>
                            </div>
                          )}

                          {!assignment.submitted && (
                            <Button size="sm" className="rounded-lg mt-2">
                              <Upload className="w-4 h-4 mr-1" />
                              Submit
                            </Button>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </motion.div>

          {filteredAssignments.length === 0 && (
            <div className="text-center py-12">
              <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">No assignments found</h3>
              <p className="text-muted-foreground">Try adjusting your filters</p>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
