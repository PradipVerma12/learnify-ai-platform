"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowLeft, Search, Filter, Clock, Users, Star, Play, BookOpen } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const courses = [
  {
    id: 1,
    title: "Machine Learning Fundamentals",
    instructor: "Dr. Sarah Chen",
    image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400&h=250&fit=crop",
    progress: 75,
    duration: "24 hours",
    students: 15420,
    rating: 4.9,
    category: "AI & ML",
    status: "in-progress"
  },
  {
    id: 2,
    title: "Data Science with Python",
    instructor: "Prof. Michael Ross",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=400&h=250&fit=crop",
    progress: 45,
    duration: "32 hours",
    students: 12300,
    rating: 4.8,
    category: "Data Science",
    status: "in-progress"
  },
  {
    id: 3,
    title: "Web Development Bootcamp",
    instructor: "Emma Watson",
    image: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=400&h=250&fit=crop",
    progress: 90,
    duration: "48 hours",
    students: 28500,
    rating: 4.9,
    category: "Web Dev",
    status: "in-progress"
  },
  {
    id: 4,
    title: "AI Ethics & Society",
    instructor: "Dr. James Liu",
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=400&h=250&fit=crop",
    progress: 30,
    duration: "16 hours",
    students: 8200,
    rating: 4.7,
    category: "AI & ML",
    status: "in-progress"
  },
  {
    id: 5,
    title: "Deep Learning Specialization",
    instructor: "Dr. Andrew Ng",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=250&fit=crop",
    progress: 0,
    duration: "64 hours",
    students: 45000,
    rating: 4.95,
    category: "AI & ML",
    status: "not-started"
  },
  {
    id: 6,
    title: "Cloud Computing Essentials",
    instructor: "Mark Johnson",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=250&fit=crop",
    progress: 100,
    duration: "20 hours",
    students: 9800,
    rating: 4.6,
    category: "Cloud",
    status: "completed"
  },
  {
    id: 7,
    title: "React Native Mobile Development",
    instructor: "Lisa Park",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=250&fit=crop",
    progress: 100,
    duration: "28 hours",
    students: 11200,
    rating: 4.8,
    category: "Mobile",
    status: "completed"
  },
  {
    id: 8,
    title: "Blockchain Fundamentals",
    instructor: "Chris Martin",
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=400&h=250&fit=crop",
    progress: 0,
    duration: "18 hours",
    students: 7500,
    rating: 4.5,
    category: "Blockchain",
    status: "not-started"
  },
]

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

export default function CoursesPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [activeTab, setActiveTab] = useState("all")

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         course.instructor.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesTab = activeTab === "all" || 
                      (activeTab === "in-progress" && course.status === "in-progress") ||
                      (activeTab === "completed" && course.status === "completed") ||
                      (activeTab === "not-started" && course.status === "not-started")
    return matchesSearch && matchesTab
  })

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
          <h1 className="text-2xl font-bold text-foreground">My Courses</h1>
          <p className="text-muted-foreground">Track your learning progress</p>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="Search courses..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 rounded-xl"
          />
        </div>
        <Button variant="outline" className="rounded-xl">
          <Filter className="w-4 h-4 mr-2" />
          Filters
        </Button>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="all" onValueChange={setActiveTab}>
        <TabsList className="rounded-xl bg-secondary/50 p-1">
          <TabsTrigger value="all" className="rounded-lg">All ({courses.length})</TabsTrigger>
          <TabsTrigger value="in-progress" className="rounded-lg">In Progress ({courses.filter(c => c.status === "in-progress").length})</TabsTrigger>
          <TabsTrigger value="completed" className="rounded-lg">Completed ({courses.filter(c => c.status === "completed").length})</TabsTrigger>
          <TabsTrigger value="not-started" className="rounded-lg">Not Started ({courses.filter(c => c.status === "not-started").length})</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-6">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {filteredCourses.map((course) => (
              <motion.div key={course.id} variants={itemVariants}>
                <Link href={`/dashboard/courses/${course.id}`}>
                  <motion.div
                    whileHover={{ y: -4 }}
                    whileTap={{ scale: 0.98 }}
                    className="bg-card rounded-2xl border border-border overflow-hidden hover:shadow-lg transition-shadow group"
                  >
                    {/* Course Image */}
                    <div className="relative h-40 overflow-hidden">
                      <img
                        src={course.image}
                        alt={course.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <Badge className="absolute top-3 left-3 bg-primary/90">{course.category}</Badge>
                      <div className="absolute bottom-3 right-3 w-10 h-10 rounded-full bg-white/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <Play className="w-5 h-5 text-primary fill-primary" />
                      </div>
                    </div>

                    {/* Course Info */}
                    <div className="p-4">
                      <h3 className="font-semibold text-foreground line-clamp-2 mb-1">{course.title}</h3>
                      <p className="text-sm text-muted-foreground mb-3">{course.instructor}</p>

                      {/* Stats */}
                      <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                        <div className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          {course.duration}
                        </div>
                        <div className="flex items-center gap-1">
                          <Users className="w-3.5 h-3.5" />
                          {course.students.toLocaleString()}
                        </div>
                        <div className="flex items-center gap-1">
                          <Star className="w-3.5 h-3.5 fill-chart-4 text-chart-4" />
                          {course.rating}
                        </div>
                      </div>

                      {/* Progress */}
                      <div>
                        <div className="flex justify-between text-xs mb-1">
                          <span className="text-muted-foreground">Progress</span>
                          <span className="font-medium text-foreground">{course.progress}%</span>
                        </div>
                        <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              course.progress === 100 ? "bg-chart-5" : "bg-primary"
                            }`}
                            style={{ width: `${course.progress}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </Link>
              </motion.div>
            ))}
          </motion.div>

          {filteredCourses.length === 0 && (
            <div className="text-center py-12">
              <BookOpen className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">No courses found</h3>
              <p className="text-muted-foreground">Try adjusting your search or filters</p>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
