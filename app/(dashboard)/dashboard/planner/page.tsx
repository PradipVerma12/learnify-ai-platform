"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import { ArrowLeft, Plus, Check, Trash2, Clock, Calendar, Flag, GripVertical, Edit2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"

interface Task {
  id: number
  title: string
  completed: boolean
  priority: "high" | "medium" | "low"
  dueDate?: string
  category: string
}

const initialTasks: Task[] = [
  { id: 1, title: "Complete Machine Learning Assignment", completed: false, priority: "high", dueDate: "Today", category: "Study" },
  { id: 2, title: "Review Data Science notes", completed: false, priority: "medium", dueDate: "Today", category: "Study" },
  { id: 3, title: "Watch React tutorial video", completed: true, priority: "low", dueDate: "Yesterday", category: "Learning" },
  { id: 4, title: "Submit Python project", completed: false, priority: "high", dueDate: "Tomorrow", category: "Assignment" },
  { id: 5, title: "Read Chapter 5 of AI Ethics book", completed: false, priority: "medium", dueDate: "This Week", category: "Reading" },
  { id: 6, title: "Practice coding problems", completed: true, priority: "low", dueDate: "Yesterday", category: "Practice" },
  { id: 7, title: "Attend live Q&A session", completed: false, priority: "medium", dueDate: "Friday", category: "Event" },
]

const priorityConfig = {
  high: { label: "High", color: "bg-destructive text-white", flagColor: "text-destructive" },
  medium: { label: "Medium", color: "bg-chart-4 text-white", flagColor: "text-chart-4" },
  low: { label: "Low", color: "bg-chart-5 text-white", flagColor: "text-chart-5" },
}

const categories = ["All", "Study", "Learning", "Assignment", "Reading", "Practice", "Event"]

export default function PlannerPage() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks)
  const [newTask, setNewTask] = useState("")
  const [selectedPriority, setSelectedPriority] = useState<"high" | "medium" | "low">("medium")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [filter, setFilter] = useState<"all" | "pending" | "completed">("all")

  const addTask = () => {
    if (!newTask.trim()) return
    const task: Task = {
      id: Date.now(),
      title: newTask,
      completed: false,
      priority: selectedPriority,
      dueDate: "Today",
      category: "Study"
    }
    setTasks([task, ...tasks])
    setNewTask("")
  }

  const toggleTask = (id: number) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ))
  }

  const deleteTask = (id: number) => {
    setTasks(tasks.filter(task => task.id !== id))
  }

  const filteredTasks = tasks.filter(task => {
    const matchesFilter = filter === "all" || 
                         (filter === "pending" && !task.completed) ||
                         (filter === "completed" && task.completed)
    const matchesCategory = selectedCategory === "All" || task.category === selectedCategory
    return matchesFilter && matchesCategory
  })

  const pendingCount = tasks.filter(t => !t.completed).length
  const completedCount = tasks.filter(t => t.completed).length
  const todayTasks = tasks.filter(t => t.dueDate === "Today" && !t.completed).length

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
          <h1 className="text-2xl font-bold text-foreground">Task Planner</h1>
          <p className="text-muted-foreground">Organize your learning tasks</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Total Tasks", value: tasks.length, color: "bg-primary" },
          { label: "Pending", value: pendingCount, color: "bg-chart-4" },
          { label: "Completed", value: completedCount, color: "bg-chart-5" },
          { label: "Due Today", value: todayTasks, color: "bg-destructive" },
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

      {/* Add Task */}
      <Card className="rounded-2xl border-border">
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1 relative">
              <Input
                placeholder="Add a new task..."
                value={newTask}
                onChange={(e) => setNewTask(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && addTask()}
                className="rounded-xl pr-24"
              />
              <div className="absolute right-2 top-1/2 -translate-y-1/2 flex gap-1">
                {(["high", "medium", "low"] as const).map((p) => (
                  <button
                    key={p}
                    onClick={() => setSelectedPriority(p)}
                    className={`p-1 rounded ${selectedPriority === p ? "bg-secondary" : ""}`}
                  >
                    <Flag className={`w-4 h-4 ${priorityConfig[p].flagColor}`} />
                  </button>
                ))}
              </div>
            </div>
            <Button onClick={addTask} className="rounded-xl">
              <Plus className="w-4 h-4 mr-2" />
              Add Task
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex gap-2">
          {(["all", "pending", "completed"] as const).map((f) => (
            <Button
              key={f}
              variant={filter === f ? "default" : "outline"}
              size="sm"
              className="rounded-full capitalize"
              onClick={() => setFilter(f)}
            >
              {f}
            </Button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "secondary" : "ghost"}
              size="sm"
              className="rounded-full text-xs"
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </Button>
          ))}
        </div>
      </div>

      {/* Tasks List */}
      <Card className="rounded-2xl border-border">
        <CardHeader>
          <CardTitle className="text-lg">Tasks ({filteredTasks.length})</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <AnimatePresence mode="popLayout">
            {filteredTasks.length > 0 ? (
              <div className="divide-y divide-border">
                {filteredTasks.map((task, index) => (
                  <motion.div
                    key={task.id}
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                    layout
                    className="group"
                  >
                    <div className={`flex items-center gap-4 p-4 ${task.completed ? "opacity-60" : ""}`}>
                      <GripVertical className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity cursor-grab" />
                      
                      <Checkbox
                        checked={task.completed}
                        onCheckedChange={() => toggleTask(task.id)}
                        className="w-5 h-5 rounded-full"
                      />
                      
                      <div className="flex-1 min-w-0">
                        <p className={`font-medium ${task.completed ? "line-through text-muted-foreground" : "text-foreground"}`}>
                          {task.title}
                        </p>
                        <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                          <Badge variant="secondary" className="text-xs">{task.category}</Badge>
                          {task.dueDate && (
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              {task.dueDate}
                            </span>
                          )}
                        </div>
                      </div>
                      
                      <Flag className={`w-4 h-4 ${priorityConfig[task.priority].flagColor}`} />
                      
                      <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button variant="ghost" size="icon" className="w-8 h-8 rounded-lg">
                          <Edit2 className="w-4 h-4" />
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="w-8 h-8 rounded-lg text-destructive hover:text-destructive"
                          onClick={() => deleteTask(task.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <Check className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium text-foreground mb-2">No tasks found</h3>
                <p className="text-muted-foreground">
                  {filter === "completed" ? "Complete some tasks to see them here" : "Add a task to get started"}
                </p>
              </div>
            )}
          </AnimatePresence>
        </CardContent>
      </Card>
    </div>
  )
}
