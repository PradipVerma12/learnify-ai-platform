"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowLeft, User, Star, HardDrive, MessageSquare, HelpCircle, LogOut, ChevronRight, Shield, Bell, Moon, Mail, Award } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"

const menuItems = [
  { icon: User, label: "Account Settings", href: "#", description: "Manage your profile" },
  { icon: Star, label: "Starred Items", href: "#", description: "Your saved content", badge: "12" },
  { icon: HardDrive, label: "Storage", href: "#", description: "Manage downloads" },
  { icon: MessageSquare, label: "Feedback", href: "#", description: "Share your thoughts" },
  { icon: HelpCircle, label: "Help Center", href: "#", description: "Get support" },
]

const achievements = [
  { title: "7 Day Streak", icon: "🔥", earned: true },
  { title: "First Course", icon: "📚", earned: true },
  { title: "Quiz Master", icon: "🏆", earned: true },
  { title: "Night Owl", icon: "🦉", earned: true },
  { title: "Top 10%", icon: "⭐", earned: false },
  { title: "1000 Hours", icon: "⏰", earned: false },
]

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

export default function ProfilePage() {
  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/dashboard">
          <Button variant="ghost" size="icon" className="rounded-xl">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-foreground">Profile</h1>
          <p className="text-muted-foreground">Manage your account</p>
        </div>
      </div>

      {/* Profile Card */}
      <Card className="rounded-2xl border-border overflow-hidden">
        <div className="h-24 bg-gradient-to-r from-primary to-accent" />
        <CardContent className="pt-0 pb-6">
          <div className="flex flex-col sm:flex-row items-center sm:items-end gap-4 -mt-12">
            <Avatar className="w-24 h-24 border-4 border-card">
              <AvatarImage src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop" />
              <AvatarFallback className="text-2xl">JD</AvatarFallback>
            </Avatar>
            <div className="flex-1 text-center sm:text-left">
              <h2 className="text-xl font-bold text-foreground">Pradip Verma</h2>
              <p className="text-muted-foreground">vpradip702@email.com</p>
              <div className="flex items-center justify-center sm:justify-start gap-2 mt-2">
                <Badge className="bg-primary">Premium</Badge>
                <Badge variant="outline">Member since 2025</Badge>
              </div>
            </div>
            <Button variant="outline" className="rounded-xl">
              Edit Profile
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Courses", value: "6" },
          { label: "Completed", value: "3" },
          { label: "Hours", value: "48.5" },
          { label: "Certificates", value: "2" },
        ].map((stat) => (
          <Card key={stat.label} className="rounded-2xl border-border">
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Achievements */}
      <Card className="rounded-2xl border-border">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Award className="w-5 h-5 text-primary" />
            Achievements
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
            {achievements.map((achievement) => (
              <motion.div
                key={achievement.title}
                whileHover={{ scale: 1.05 }}
                className={`p-3 rounded-xl text-center ${
                  achievement.earned ? "bg-secondary" : "bg-secondary/30 opacity-50"
                }`}
              >
                <span className="text-2xl block mb-1">{achievement.icon}</span>
                <p className="text-xs font-medium text-foreground truncate">{achievement.title}</p>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Storage */}
      <Card className="rounded-2xl border-border">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <HardDrive className="w-5 h-5 text-primary" />
            Storage
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">2.4 GB of 5 GB used</span>
              <span className="font-medium text-foreground">48%</span>
            </div>
            <Progress value={48} className="h-2" />
            <div className="flex gap-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-primary" />
                <span className="text-muted-foreground">Downloads (1.8 GB)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-chart-2" />
                <span className="text-muted-foreground">Notes (0.6 GB)</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Settings */}
      <Card className="rounded-2xl border-border">
        <CardHeader>
          <CardTitle className="text-lg">Quick Settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {[
            { icon: Bell, label: "Push Notifications", description: "Get notified about updates" },
            { icon: Mail, label: "Email Notifications", description: "Receive weekly digest" },
            { icon: Moon, label: "Dark Mode", description: "Toggle dark theme" },
          ].map((setting, index) => (
            <div key={setting.label} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center">
                  <setting.icon className="w-5 h-5 text-muted-foreground" />
                </div>
                <div>
                  <p className="font-medium text-foreground">{setting.label}</p>
                  <p className="text-sm text-muted-foreground">{setting.description}</p>
                </div>
              </div>
              <Switch defaultChecked={index < 2} />
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Menu Items */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-2"
      >
        {menuItems.map((item) => (
          <motion.div key={item.label} variants={itemVariants}>
            <Link href={item.href}>
              <Card className="rounded-2xl border-border hover:bg-secondary/30 transition-colors cursor-pointer">
                <CardContent className="p-4">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center">
                      <item.icon className="w-5 h-5 text-muted-foreground" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="font-medium text-foreground">{item.label}</p>
                        {item.badge && (
                          <Badge variant="secondary" className="text-xs">{item.badge}</Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-muted-foreground" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          </motion.div>
        ))}
      </motion.div>

      {/* Logout */}
      <Card className="rounded-2xl border-border border-destructive/20 hover:bg-destructive/5 transition-colors cursor-pointer">
        <Link href="/">
          <CardContent className="p-4">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-destructive/10 flex items-center justify-center">
                <LogOut className="w-5 h-5 text-destructive" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-destructive">Log Out</p>
                <p className="text-sm text-muted-foreground">Sign out of your account</p>
              </div>
            </div>
          </CardContent>
        </Link>
      </Card>

      {/* Footer Links */}
      <div className="flex flex-wrap justify-center gap-4 py-6 text-sm text-muted-foreground">
        <Link href="#" className="hover:text-foreground transition-colors">About</Link>
        <Link href="#" className="hover:text-foreground transition-colors">Privacy Policy</Link>
        <Link href="#" className="hover:text-foreground transition-colors">Terms of Service</Link>
        <Link href="#" className="hover:text-foreground transition-colors">Report an Issue</Link>
      </div>
    </div>
  )
}
