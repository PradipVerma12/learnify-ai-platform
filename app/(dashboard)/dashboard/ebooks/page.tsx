"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowLeft, Search, BookOpen, Download, ExternalLink, Star, Filter, Grid, List } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const ebooks = [
  {
    id: 1,
    title: "Deep Learning with Python",
    author: "François Chollet",
    cover: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=300&h=400&fit=crop",
    category: "AI & ML",
    pages: 384,
    rating: 4.9,
    downloads: 15420,
    description: "A comprehensive guide to deep learning using Keras and TensorFlow.",
    isNew: true
  },
  {
    id: 2,
    title: "Hands-On Machine Learning",
    author: "Aurélien Géron",
    cover: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=300&h=400&fit=crop",
    category: "AI & ML",
    pages: 856,
    rating: 4.8,
    downloads: 28500,
    description: "Practical machine learning with Scikit-Learn, Keras, and TensorFlow.",
    isNew: false
  },
  {
    id: 3,
    title: "Python Data Science Handbook",
    author: "Jake VanderPlas",
    cover: "https://images.unsplash.com/photo-1589998059171-988d887df646?w=300&h=400&fit=crop",
    category: "Data Science",
    pages: 548,
    rating: 4.7,
    downloads: 22300,
    description: "Essential tools for working with data in Python.",
    isNew: false
  },
  {
    id: 4,
    title: "Clean Code",
    author: "Robert C. Martin",
    cover: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=300&h=400&fit=crop",
    category: "Programming",
    pages: 464,
    rating: 4.9,
    downloads: 45000,
    description: "A handbook of agile software craftsmanship.",
    isNew: false
  },
  {
    id: 5,
    title: "Introduction to Algorithms",
    author: "Thomas H. Cormen",
    cover: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=300&h=400&fit=crop",
    category: "Computer Science",
    pages: 1312,
    rating: 4.8,
    downloads: 35600,
    description: "The definitive guide to algorithms and data structures.",
    isNew: false
  },
  {
    id: 6,
    title: "React Design Patterns",
    author: "Michele Bertoli",
    cover: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=400&fit=crop",
    category: "Web Dev",
    pages: 318,
    rating: 4.6,
    downloads: 12800,
    description: "Build modular applications with reusable components.",
    isNew: true
  },
  {
    id: 7,
    title: "The Art of Statistics",
    author: "David Spiegelhalter",
    cover: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=300&h=400&fit=crop",
    category: "Data Science",
    pages: 426,
    rating: 4.7,
    downloads: 18200,
    description: "Learning from data in an uncertain world.",
    isNew: false
  },
  {
    id: 8,
    title: "System Design Interview",
    author: "Alex Xu",
    cover: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=400&fit=crop",
    category: "Engineering",
    pages: 320,
    rating: 4.9,
    downloads: 52000,
    description: "An insider's guide to system design interviews.",
    isNew: true
  },
]

const categories = ["All", "AI & ML", "Data Science", "Programming", "Web Dev", "Computer Science", "Engineering"]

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

export default function EbooksPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")

  const filteredBooks = ebooks.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         book.author.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === "All" || book.category === selectedCategory
    return matchesSearch && matchesCategory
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
          <h1 className="text-2xl font-bold text-foreground">E-book Library</h1>
          <p className="text-muted-foreground">Access thousands of learning resources</p>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="Search books..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 rounded-xl"
          />
        </div>
        <div className="flex gap-2">
          <Button
            variant={viewMode === "grid" ? "default" : "outline"}
            size="icon"
            className="rounded-xl"
            onClick={() => setViewMode("grid")}
          >
            <Grid className="w-4 h-4" />
          </Button>
          <Button
            variant={viewMode === "list" ? "default" : "outline"}
            size="icon"
            className="rounded-xl"
            onClick={() => setViewMode("list")}
          >
            <List className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Categories */}
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <Button
            key={category}
            variant={selectedCategory === category ? "default" : "outline"}
            size="sm"
            className="rounded-full"
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </Button>
        ))}
      </div>

      {/* Books Grid/List */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className={viewMode === "grid" 
          ? "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6"
          : "space-y-4"
        }
      >
        {filteredBooks.map((book) => (
          <motion.div key={book.id} variants={itemVariants}>
            {viewMode === "grid" ? (
              <motion.div
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
                className="group cursor-pointer"
              >
                <div className="relative aspect-[3/4] rounded-xl overflow-hidden mb-3">
                  <img
                    src={book.cover}
                    alt={book.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  {book.isNew && (
                    <Badge className="absolute top-3 left-3 bg-primary">New</Badge>
                  )}
                  <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
                    <Button size="sm" className="flex-1 rounded-lg">
                      <BookOpen className="w-4 h-4 mr-1" />
                      Read
                    </Button>
                    <Button size="sm" variant="secondary" className="rounded-lg">
                      <Download className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                <h3 className="font-semibold text-foreground line-clamp-1">{book.title}</h3>
                <p className="text-sm text-muted-foreground mb-2">{book.author}</p>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-chart-4 text-chart-4" />
                    {book.rating}
                  </div>
                  <span>•</span>
                  <span>{book.pages} pages</span>
                </div>
              </motion.div>
            ) : (
              <Card className="rounded-2xl border-border hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex gap-4">
                    <div className="relative w-20 h-28 rounded-lg overflow-hidden flex-shrink-0">
                      <img
                        src={book.cover}
                        alt={book.title}
                        className="w-full h-full object-cover"
                      />
                      {book.isNew && (
                        <Badge className="absolute top-1 left-1 bg-primary text-[10px] px-1.5 py-0.5">New</Badge>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-foreground mb-1">{book.title}</h3>
                      <p className="text-sm text-muted-foreground mb-1">{book.author}</p>
                      <Badge variant="secondary" className="text-xs mb-2">{book.category}</Badge>
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{book.description}</p>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Star className="w-3.5 h-3.5 fill-chart-4 text-chart-4" />
                          {book.rating}
                        </div>
                        <span>{book.pages} pages</span>
                        <span>{book.downloads.toLocaleString()} downloads</span>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2 flex-shrink-0">
                      <Button size="sm" className="rounded-lg">
                        <BookOpen className="w-4 h-4 mr-1" />
                        Read
                      </Button>
                      <Button size="sm" variant="outline" className="rounded-lg">
                        <Download className="w-4 h-4 mr-1" />
                        Download
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </motion.div>
        ))}
      </motion.div>

      {filteredBooks.length === 0 && (
        <div className="text-center py-12">
          <BookOpen className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">No books found</h3>
          <p className="text-muted-foreground">Try adjusting your search or filters</p>
        </div>
      )}
    </div>
  )
}
