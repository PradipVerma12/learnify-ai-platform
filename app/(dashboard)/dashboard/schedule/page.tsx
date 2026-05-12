"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowLeft, ChevronLeft, ChevronRight, Clock, MapPin, Video, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]

const scheduleEvents = [
  {
    id: 1,
    title: "Machine Learning Live Session",
    instructor: "Dr. Sarah Chen",
    time: "09:00 AM - 10:30 AM",
    type: "live",
    date: new Date(2026, 2, 25), // March 25, 2026
    color: "bg-primary"
  },
  {
    id: 2,
    title: "Python Workshop",
    instructor: "Prof. Michael Ross",
    time: "11:00 AM - 12:30 PM",
    type: "workshop",
    date: new Date(2026, 2, 25),
    color: "bg-chart-2"
  },
  {
    id: 3,
    title: "Data Science Project Review",
    instructor: "Emma Watson",
    time: "02:00 PM - 03:00 PM",
    type: "meeting",
    date: new Date(2026, 2, 25),
    color: "bg-accent"
  },
  {
    id: 4,
    title: "AI Ethics Discussion",
    instructor: "Dr. James Liu",
    time: "10:00 AM - 11:00 AM",
    type: "live",
    date: new Date(2026, 2, 26),
    color: "bg-chart-4"
  },
  {
    id: 5,
    title: "Web Dev Office Hours",
    instructor: "Lisa Park",
    time: "03:00 PM - 04:00 PM",
    type: "office-hours",
    date: new Date(2026, 2, 26),
    color: "bg-chart-5"
  },
  {
    id: 6,
    title: "Deep Learning Lecture",
    instructor: "Dr. Andrew Ng",
    time: "09:00 AM - 11:00 AM",
    type: "live",
    date: new Date(2026, 2, 27),
    color: "bg-primary"
  },
  {
    id: 7,
    title: "Group Study: React",
    instructor: "Community",
    time: "04:00 PM - 05:30 PM",
    type: "study-group",
    date: new Date(2026, 2, 28),
    color: "bg-chart-3"
  },
]

export default function SchedulePage() {
  const [currentDate, setCurrentDate] = useState(new Date(2026, 2, 25)) // March 2026
  const [selectedDate, setSelectedDate] = useState(new Date(2026, 2, 25))

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear()
    const month = date.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startingDay = firstDay.getDay()
    return { daysInMonth, startingDay }
  }

  const { daysInMonth, startingDay } = getDaysInMonth(currentDate)

  const prevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1))
  }

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1))
  }

  const getEventsForDate = (date: Date) => {
    return scheduleEvents.filter(event => 
      event.date.getDate() === date.getDate() &&
      event.date.getMonth() === date.getMonth() &&
      event.date.getFullYear() === date.getFullYear()
    )
  }

  const selectedDateEvents = getEventsForDate(selectedDate)

  const hasEvents = (day: number) => {
    const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day)
    return getEventsForDate(date).length > 0
  }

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
          <h1 className="text-2xl font-bold text-foreground">Schedule</h1>
          <p className="text-muted-foreground">Manage your learning schedule</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar */}
        <Card className="lg:col-span-2 rounded-2xl border-border">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-xl">
              {months[currentDate.getMonth()]} {currentDate.getFullYear()}
            </CardTitle>
            <div className="flex gap-2">
              <Button variant="outline" size="icon" className="rounded-xl" onClick={prevMonth}>
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="icon" className="rounded-xl" onClick={nextMonth}>
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {/* Days of week header */}
            <div className="grid grid-cols-7 mb-2">
              {daysOfWeek.map(day => (
                <div key={day} className="text-center text-sm font-medium text-muted-foreground py-2">
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar grid */}
            <div className="grid grid-cols-7 gap-1">
              {/* Empty cells for days before month starts */}
              {Array.from({ length: startingDay }, (_, i) => (
                <div key={`empty-${i}`} className="aspect-square" />
              ))}

              {/* Days of the month */}
              {Array.from({ length: daysInMonth }, (_, i) => {
                const day = i + 1
                const isSelected = selectedDate.getDate() === day && 
                                   selectedDate.getMonth() === currentDate.getMonth() &&
                                   selectedDate.getFullYear() === currentDate.getFullYear()
                const isToday = day === 25 && currentDate.getMonth() === 2 && currentDate.getFullYear() === 2026
                const hasEvent = hasEvents(day)

                return (
                  <motion.button
                    key={day}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedDate(new Date(currentDate.getFullYear(), currentDate.getMonth(), day))}
                    className={`aspect-square rounded-xl flex flex-col items-center justify-center relative transition-colors ${
                      isSelected 
                        ? "bg-primary text-primary-foreground" 
                        : isToday
                        ? "bg-primary/10 text-primary"
                        : "hover:bg-secondary text-foreground"
                    }`}
                  >
                    <span className="text-sm font-medium">{day}</span>
                    {hasEvent && !isSelected && (
                      <div className="absolute bottom-1.5 w-1.5 h-1.5 rounded-full bg-primary" />
                    )}
                  </motion.button>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Classes */}
        <Card className="rounded-2xl border-border">
          <CardHeader>
            <CardTitle className="text-lg">
              {selectedDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {selectedDateEvents.length > 0 ? (
              <div className="space-y-4">
                {selectedDateEvents.map((event, index) => (
                  <motion.div
                    key={event.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`p-4 rounded-xl border-l-4 ${event.color} bg-secondary/30`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-semibold text-foreground">{event.title}</h4>
                      <Badge variant="secondary" className="text-xs capitalize">
                        {event.type.replace("-", " ")}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{event.instructor}</p>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {event.time}
                      </div>
                      <div className="flex items-center gap-1">
                        <Video className="w-3.5 h-3.5" />
                        Online
                      </div>
                    </div>
                    <Button size="sm" className="w-full mt-3 rounded-lg" variant="outline">
                      Join Session
                    </Button>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <Clock className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="font-medium text-foreground mb-1">No events scheduled</h3>
                <p className="text-sm text-muted-foreground">Enjoy your free time!</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* All Upcoming Events */}
      <Card className="rounded-2xl border-border">
        <CardHeader>
          <CardTitle className="text-lg">All Upcoming Events</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {scheduleEvents.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="flex items-center gap-4 p-4 rounded-xl bg-secondary/30 hover:bg-secondary/50 transition-colors"
              >
                <div className={`w-1 h-12 rounded-full ${event.color}`} />
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-foreground truncate">{event.title}</h4>
                  <p className="text-sm text-muted-foreground">{event.instructor}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-foreground">
                    {event.date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </p>
                  <p className="text-xs text-muted-foreground">{event.time.split(" - ")[0]}</p>
                </div>
                <Button size="sm" variant="outline" className="rounded-lg hidden sm:flex">
                  <Video className="w-4 h-4 mr-1" />
                  Join
                </Button>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
