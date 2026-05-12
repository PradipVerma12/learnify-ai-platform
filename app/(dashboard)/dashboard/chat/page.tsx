"use client"

import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import { ArrowLeft, Send, Mic, Paperclip, Brain, User, Copy, ThumbsUp, ThumbsDown, RotateCcw, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ScrollArea } from "@/components/ui/scroll-area"

interface Message {
  id: number
  role: "user" | "assistant"
  content: string
  timestamp: Date
}

const suggestedPrompts = [
  "Explain machine learning in simple terms",
  "Help me understand recursion",
  "What are the best practices for React?",
  "Summarize the key concepts of data science",
]

const initialMessages: Message[] = [
  {
    id: 1,
    role: "assistant",
    content: "Hello! I'm your AI Learning Assistant. I'm here to help you with any questions about your courses, explain complex concepts, or assist with your assignments. How can I help you today?",
    timestamp: new Date(Date.now() - 300000)
  }
]

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>(initialMessages)
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const simulateAIResponse = (userMessage: string) => {
    setIsTyping(true)
    
    // Simulate typing delay
    setTimeout(() => {
      let response = ""
      
      if (userMessage.toLowerCase().includes("machine learning")) {
        response = "Machine Learning is a subset of artificial intelligence that enables computers to learn and improve from experience without being explicitly programmed. Here's a simple breakdown:\n\n**Types of Machine Learning:**\n1. **Supervised Learning** - Learning from labeled data (like learning with a teacher)\n2. **Unsupervised Learning** - Finding patterns in unlabeled data\n3. **Reinforcement Learning** - Learning through trial and error with rewards\n\n**Real-world Examples:**\n- Email spam filters\n- Netflix recommendations\n- Voice assistants like Siri\n\nWould you like me to dive deeper into any of these areas?"
      } else if (userMessage.toLowerCase().includes("recursion")) {
        response = "Recursion is a programming technique where a function calls itself to solve a problem. Think of it like a Russian nesting doll - each doll contains a smaller version of itself!\n\n**Key Components:**\n1. **Base Case** - The condition that stops the recursion\n2. **Recursive Case** - Where the function calls itself\n\n**Example in Python:**\n```python\ndef factorial(n):\n    if n <= 1:  # Base case\n        return 1\n    return n * factorial(n-1)  # Recursive case\n```\n\n**How factorial(5) works:**\n5 × 4 × 3 × 2 × 1 = 120\n\nWould you like more examples or a deeper explanation?"
      } else if (userMessage.toLowerCase().includes("react")) {
        response = "Here are some React best practices to follow:\n\n**1. Component Organization**\n- Keep components small and focused\n- Use meaningful component names\n- Separate concerns (UI vs. logic)\n\n**2. State Management**\n- Lift state up when needed\n- Use useState for local state\n- Consider useReducer for complex state\n\n**3. Performance**\n- Use React.memo for expensive components\n- Implement useMemo and useCallback wisely\n- Lazy load components with React.lazy()\n\n**4. Code Quality**\n- Use TypeScript for type safety\n- Write meaningful prop names\n- Document your components\n\nWant me to elaborate on any of these points?"
      } else {
        response = "That's a great question! Let me help you understand this better.\n\nBased on your query, here are some key points to consider:\n\n1. **Understanding the Basics** - Start with the fundamental concepts before diving deeper\n2. **Practice** - Apply what you learn through hands-on exercises\n3. **Ask Questions** - Don't hesitate to seek clarification\n\nI'd be happy to provide more specific guidance. Could you tell me:\n- What course or topic are you studying?\n- Is there a particular concept you're struggling with?\n- Do you prefer examples or theoretical explanations?\n\nI'm here to help you succeed in your learning journey!"
      }
      
      const newMessage: Message = {
        id: Date.now(),
        role: "assistant",
        content: response,
        timestamp: new Date()
      }
      
      setMessages(prev => [...prev, newMessage])
      setIsTyping(false)
    }, 1500)
  }

  const handleSubmit = () => {
    if (!input.trim()) return
    
    const userMessage: Message = {
      id: Date.now(),
      role: "user",
      content: input,
      timestamp: new Date()
    }
    
    setMessages(prev => [...prev, userMessage])
    simulateAIResponse(input)
    setInput("")
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSubmit()
    }
  }

  const handlePromptClick = (prompt: string) => {
    setInput(prompt)
    textareaRef.current?.focus()
  }

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)]">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-border">
        <div className="flex items-center gap-4">
          <Link href="/dashboard">
            <Button variant="ghost" size="icon" className="rounded-xl">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
              <Brain className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-semibold text-foreground">AI Learning Assistant</h1>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span className="w-2 h-2 rounded-full bg-chart-5 animate-pulse" />
                Online
              </div>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="rounded-xl">
            <RotateCcw className="w-4 h-4 mr-2" />
            New Chat
          </Button>
        </div>
      </div>

      {/* Messages */}
      <ScrollArea className="flex-1 py-4">
        <div className="space-y-6 max-w-3xl mx-auto">
          <AnimatePresence initial={false}>
            {messages.map((message) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className={`flex gap-3 ${message.role === "user" ? "flex-row-reverse" : ""}`}
              >
                {message.role === "assistant" ? (
                  <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center flex-shrink-0">
                    <Brain className="w-4 h-4 text-primary-foreground" />
                  </div>
                ) : (
                  <Avatar className="w-8 h-8 flex-shrink-0">
                    <AvatarImage src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop" />
                    <AvatarFallback>JD</AvatarFallback>
                  </Avatar>
                )}
                
                <div className={`flex-1 max-w-[80%] ${message.role === "user" ? "text-right" : ""}`}>
                  <div
                    className={`inline-block p-4 rounded-2xl ${
                      message.role === "user"
                        ? "bg-primary text-primary-foreground rounded-br-md"
                        : "bg-secondary text-foreground rounded-bl-md"
                    }`}
                  >
                    <div className="text-sm whitespace-pre-wrap">{message.content}</div>
                  </div>
                  
                  {message.role === "assistant" && (
                    <div className="flex items-center gap-2 mt-2">
                      <Button variant="ghost" size="icon" className="w-7 h-7 rounded-lg">
                        <Copy className="w-3.5 h-3.5" />
                      </Button>
                      <Button variant="ghost" size="icon" className="w-7 h-7 rounded-lg">
                        <ThumbsUp className="w-3.5 h-3.5" />
                      </Button>
                      <Button variant="ghost" size="icon" className="w-7 h-7 rounded-lg">
                        <ThumbsDown className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Typing Indicator */}
          {isTyping && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex gap-3"
            >
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center flex-shrink-0">
                <Brain className="w-4 h-4 text-primary-foreground" />
              </div>
              <div className="bg-secondary rounded-2xl rounded-bl-md p-4">
                <div className="flex gap-1">
                  {[0, 1, 2].map((i) => (
                    <motion.div
                      key={i}
                      className="w-2 h-2 rounded-full bg-muted-foreground"
                      animate={{ y: [0, -5, 0] }}
                      transition={{
                        duration: 0.6,
                        repeat: Infinity,
                        delay: i * 0.2
                      }}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          )}
          
          <div ref={messagesEndRef} />
        </div>
      </ScrollArea>

      {/* Suggested Prompts */}
      {messages.length <= 1 && (
        <div className="pb-4">
          <p className="text-sm text-muted-foreground mb-3">Suggested prompts:</p>
          <div className="flex flex-wrap gap-2">
            {suggestedPrompts.map((prompt) => (
              <motion.button
                key={prompt}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handlePromptClick(prompt)}
                className="px-4 py-2 rounded-xl bg-secondary text-sm text-foreground hover:bg-secondary/80 transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5 inline mr-2 text-primary" />
                {prompt}
              </motion.button>
            ))}
          </div>
        </div>
      )}

      {/* Input Area */}
      <div className="pt-4 border-t border-border">
        <div className="flex gap-3 items-end max-w-3xl mx-auto">
          <Button variant="outline" size="icon" className="rounded-xl flex-shrink-0">
            <Paperclip className="w-5 h-5" />
          </Button>
          
          <div className="flex-1 relative">
            <Textarea
              ref={textareaRef}
              placeholder="Ask me anything..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              className="min-h-[52px] max-h-32 rounded-xl resize-none pr-12"
              rows={1}
            />
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-2 bottom-2 rounded-lg"
            >
              <Mic className="w-5 h-5" />
            </Button>
          </div>
          
          <Button 
            onClick={handleSubmit}
            disabled={!input.trim() || isTyping}
            className="rounded-xl flex-shrink-0"
          >
            <Send className="w-5 h-5" />
          </Button>
        </div>
        <p className="text-xs text-muted-foreground text-center mt-3">
          AI may make mistakes. Please verify important information.
        </p>
      </div>
    </div>
  )
}
