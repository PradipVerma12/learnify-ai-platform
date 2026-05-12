"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowLeft, Bell, Pin, Clock, User, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const announcements = [
  {
    id: 1,
    title: "Platform Maintenance Scheduled",
    content: "We will be performing scheduled maintenance on Saturday, March 28th from 2:00 AM to 6:00 AM EST. During this time, some features may be temporarily unavailable.",
    author: "Learnify AI Team",
    avatar: null,
    date: "March 25, 2026",
    time: "10:30 AM",
    category: "System",
    isPinned: true,
    isNew: true
  },
  {
    id: 2,
    title: "New Course: Advanced AI Ethics",
    content: "We're excited to announce our newest course on Advanced AI Ethics, featuring guest lectures from leading researchers in the field. Enrollment opens next week!",
    author: "Dr. Sarah Chen",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    date: "March 24, 2026",
    time: "3:45 PM",
    category: "Course",
    isPinned: true,
    isNew: true
  },
  {
    id: 3,
    title: "Machine Learning Assignment Deadline Extended",
    content: "Due to popular request, the deadline for Assignment #5 has been extended to April 2nd. Please use this extra time to refine your submissions.",
    author: "Prof. Michael Ross",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
    date: "March 23, 2026",
    time: "9:00 AM",
    category: "Assignment",
    isPinned: false,
    isNew: true
  },
  {
    id: 4,
    title: "Live Q&A Session This Friday",
    content: "Join us this Friday at 4:00 PM EST for a live Q&A session with industry experts. Topics will include career advice, interview tips, and the future of AI in education.",
    author: "Emma Watson",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
    date: "March 22, 2026",
    time: "2:15 PM",
    category: "Event",
    isPinned: false,
    isNew: false
  },
  {
    id: 5,
    title: "New E-book Library Additions",
    content: "We have added 50 new e-books to our library, covering topics from machine learning to data visualization. Check out the E-book section to explore!",
    author: "Learnify AI Team",
    avatar: null,
    date: "March 20, 2026",
    time: "11:00 AM",
    category: "Resource",
    isPinned: false,
    isNew: false
  },
  {
    id: 6,
    title: "Study Group Feature Now Available",
    content: "You can now create and join study groups directly from your dashboard. Collaborate with fellow learners, share notes, and track progress together.",
    author: "Learnify AI Team",
    avatar: null,
    date: "March 18, 2026",
    time: "4:30 PM",
    category: "Feature",
    isPinned: false,
    isNew: false
  },
]

const categoryColors: Record<string, string> = {
  System: "bg-chart-1 text-white",
  Course: "bg-primary text-primary-foreground",
  Assignment: "bg-chart-4 text-white",
  Event: "bg-accent text-white",
  Resource: "bg-chart-5 text-white",
  Feature: "bg-chart-2 text-white",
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

export default function AnnouncementsPage() {
  const pinnedAnnouncements = announcements.filter(a => a.isPinned)
  const regularAnnouncements = announcements.filter(a => !a.isPinned)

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
          <h1 className="text-2xl font-bold text-foreground">Announcements</h1>
          <p className="text-muted-foreground">Stay updated with the latest news</p>
        </div>
      </div>

      {/* Pinned Announcements */}
      {pinnedAnnouncements.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
            <Pin className="w-5 h-5 text-primary" />
            Pinned
          </h2>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-4"
          >
            {pinnedAnnouncements.map((announcement) => (
              <motion.div key={announcement.id} variants={itemVariants}>
                <Card className="rounded-2xl border-border border-l-4 border-l-primary hover:shadow-md transition-shadow">
                  <CardContent className="p-5">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge className={categoryColors[announcement.category]}>
                            {announcement.category}
                          </Badge>
                          {announcement.isNew && (
                            <Badge variant="outline" className="text-primary border-primary">
                              New
                            </Badge>
                          )}
                        </div>
                        <h3 className="text-lg font-semibold text-foreground mb-2">{announcement.title}</h3>
                        <p className="text-muted-foreground mb-4 line-clamp-2">{announcement.content}</p>
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-2">
                            {announcement.avatar ? (
                              <Avatar className="w-6 h-6">
                                <AvatarImage src={announcement.avatar} />
                                <AvatarFallback>{announcement.author[0]}</AvatarFallback>
                              </Avatar>
                            ) : (
                              <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                                <Bell className="w-3 h-3 text-primary-foreground" />
                              </div>
                            )}
                            <span className="text-sm text-muted-foreground">{announcement.author}</span>
                          </div>
                          <div className="flex items-center gap-1 text-sm text-muted-foreground">
                            <Clock className="w-3.5 h-3.5" />
                            {announcement.date}
                          </div>
                        </div>
                      </div>
                      <Button variant="ghost" size="icon" className="rounded-xl flex-shrink-0">
                        <ChevronRight className="w-5 h-5" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      )}

      {/* All Announcements */}
      <div>
        <h2 className="text-lg font-semibold text-foreground mb-4">All Announcements</h2>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-4"
        >
          {regularAnnouncements.map((announcement) => (
            <motion.div key={announcement.id} variants={itemVariants}>
              <Card className="rounded-2xl border-border hover:shadow-md transition-shadow">
                <CardContent className="p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge className={categoryColors[announcement.category]}>
                          {announcement.category}
                        </Badge>
                        {announcement.isNew && (
                          <Badge variant="outline" className="text-primary border-primary">
                            New
                          </Badge>
                        )}
                      </div>
                      <h3 className="text-lg font-semibold text-foreground mb-2">{announcement.title}</h3>
                      <p className="text-muted-foreground mb-4 line-clamp-2">{announcement.content}</p>
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                          {announcement.avatar ? (
                            <Avatar className="w-6 h-6">
                              <AvatarImage src={announcement.avatar} />
                              <AvatarFallback>{announcement.author[0]}</AvatarFallback>
                            </Avatar>
                          ) : (
                            <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                              <Bell className="w-3 h-3 text-primary-foreground" />
                            </div>
                          )}
                          <span className="text-sm text-muted-foreground">{announcement.author}</span>
                        </div>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Clock className="w-3.5 h-3.5" />
                          {announcement.date}
                        </div>
                      </div>
                    </div>
                    <Button variant="ghost" size="icon" className="rounded-xl flex-shrink-0">
                      <ChevronRight className="w-5 h-5" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}
