"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowLeft, Sparkles, Brain, Edit3, Languages, Lightbulb, FileText, Wand2, BookOpen, MessageSquare, Copy, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const tools = [
  {
    id: "explain",
    name: "Explain",
    icon: Lightbulb,
    description: "Simplify complex topics",
    color: "bg-primary"
  },
  {
    id: "write",
    name: "Write & Edit",
    icon: Edit3,
    description: "Generate and improve text",
    color: "bg-chart-2"
  },
  {
    id: "translate",
    name: "Translate",
    icon: Languages,
    description: "Multi-language translation",
    color: "bg-accent"
  },
  {
    id: "summarize",
    name: "Summarize",
    icon: FileText,
    description: "Condense long content",
    color: "bg-chart-4"
  },
]

const explainExamples = [
  "Explain quantum computing like I'm 5",
  "What is blockchain technology?",
  "How does machine learning work?",
  "Explain neural networks simply",
]

const writeOptions = [
  { value: "tweet", label: "Tweet" },
  { value: "poem", label: "Poem" },
  { value: "email", label: "Email" },
  { value: "essay", label: "Essay" },
  { value: "paragraph", label: "Paragraph" },
]

const languages = [
  { value: "es", label: "Spanish" },
  { value: "fr", label: "French" },
  { value: "de", label: "German" },
  { value: "zh", label: "Chinese" },
  { value: "ja", label: "Japanese" },
  { value: "ko", label: "Korean" },
  { value: "ar", label: "Arabic" },
  { value: "hi", label: "Hindi" },
]

export default function ToolsPage() {
  const [activeTool, setActiveTool] = useState("explain")
  const [input, setInput] = useState("")
  const [output, setOutput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [copied, setCopied] = useState(false)
  const [writeType, setWriteType] = useState("paragraph")
  const [targetLanguage, setTargetLanguage] = useState("es")

  const handleGenerate = () => {
    if (!input.trim()) return
    
    setIsLoading(true)
    
    setTimeout(() => {
      let result = ""
      
      if (activeTool === "explain") {
        result = `Great question! Let me explain this in simple terms.\n\n**What is it?**\n${input} is a complex concept, but here's a simple way to understand it:\n\nImagine you're teaching a computer to recognize cats. Instead of programming every rule manually, you show it thousands of cat pictures. The computer learns patterns on its own - that's the essence of machine learning!\n\n**Key Points:**\n1. Computers learn from data, not explicit rules\n2. They improve with more examples\n3. They can find patterns humans might miss\n\n**Real-world Example:**\nWhen Netflix recommends a show, it's using machine learning to predict what you'll enjoy based on your viewing history.\n\nWould you like me to explain any part in more detail?`
      } else if (activeTool === "write") {
        if (writeType === "tweet") {
          result = `Here's a tweet about "${input}":\n\n---\n\nJust discovered the power of ${input}! The future is here, and it's more exciting than we imagined. Who else is ready to embrace this change? #Innovation #Technology #Learning\n\n---\n\nCharacter count: 198/280`
        } else if (writeType === "poem") {
          result = `A poem inspired by "${input}":\n\n---\n\nIn circuits deep where data flows,\nA mind awakens, learns and grows,\nNot born of flesh but code and light,\nIt sees the world with different sight.\n\nThrough patterns found in endless streams,\nIt weaves reality from dreams,\nA partner in our human quest,\nTo build a future that's the best.\n\n---`
        } else {
          result = `Here's a paragraph about "${input}":\n\n---\n\nArtificial intelligence represents one of the most transformative technologies of our time. At its core, AI enables machines to learn from experience, adjust to new inputs, and perform human-like tasks. From voice assistants that understand natural language to algorithms that can diagnose diseases, AI is reshaping industries and creating new possibilities we never imagined. As we continue to develop these technologies, the collaboration between human creativity and machine intelligence promises to unlock solutions to some of humanity's greatest challenges.\n\n---`
        }
      } else if (activeTool === "translate") {
        const translations: Record<string, string> = {
          es: "Esta es una traducción al español de tu texto. La inteligencia artificial está transformando la forma en que aprendemos y trabajamos.",
          fr: "Ceci est une traduction française de votre texte. L'intelligence artificielle transforme notre façon d'apprendre et de travailler.",
          de: "Dies ist eine deutsche Übersetzung Ihres Textes. Künstliche Intelligenz verändert die Art, wie wir lernen und arbeiten.",
          zh: "这是您文本的中文翻译。人工智能正在改变我们学习和工作的方式。",
          ja: "これはあなたのテキストの日本語訳です。人工知能は私たちの学習や仕事の方法を変えています。",
          ko: "이것은 귀하의 텍스트를 한국어로 번역한 것입니다. 인공지능은 우리가 배우고 일하는 방식을 변화시키고 있습니다.",
          ar: "هذه ترجمة عربية لنصك. يغير الذكاء الاصطناعي طريقة تعلمنا وعملنا.",
          hi: "यह आपके पाठ का हिंदी अनुवाद है। कृत्रिम बुद्धिमत्ता हमारे सीखने और काम करने के तरीके को बदल रही है।"
        }
        result = `**Original:**\n${input}\n\n**Translation (${languages.find(l => l.value === targetLanguage)?.label}):**\n${translations[targetLanguage]}`
      } else if (activeTool === "summarize") {
        result = `**Summary:**\n\nThe text discusses the key concepts of ${input.slice(0, 50)}... Here are the main points:\n\n**Key Takeaways:**\n1. The importance of understanding fundamentals\n2. How theory connects to practical applications\n3. Future implications and developments\n\n**Quick Overview:**\nThis content covers essential information about the topic, highlighting both theoretical foundations and real-world applications. The main argument centers around the transformative potential of the subject matter.\n\n**Word count:** Original: ${input.split(' ').length} words → Summary: 47 words`
      }
      
      setOutput(result)
      setIsLoading(false)
    }, 1500)
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(output)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleExampleClick = (example: string) => {
    setInput(example)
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
          <h1 className="text-2xl font-bold text-foreground">AI Tools</h1>
          <p className="text-muted-foreground">Powerful AI tools to enhance your learning</p>
        </div>
      </div>

      {/* Tool Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {tools.map((tool) => (
          <motion.button
            key={tool.id}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              setActiveTool(tool.id)
              setOutput("")
            }}
            className={`p-4 rounded-2xl border text-left transition-all ${
              activeTool === tool.id
                ? "border-primary bg-primary/5 shadow-md"
                : "border-border bg-card hover:border-primary/50"
            }`}
          >
            <div className={`w-10 h-10 rounded-xl ${tool.color} flex items-center justify-center mb-3`}>
              <tool.icon className="w-5 h-5 text-white" />
            </div>
            <h3 className="font-semibold text-foreground">{tool.name}</h3>
            <p className="text-sm text-muted-foreground">{tool.description}</p>
          </motion.button>
        ))}
      </div>

      {/* Active Tool Interface */}
      <Card className="rounded-2xl border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" />
            {tools.find(t => t.id === activeTool)?.name}
          </CardTitle>
          <CardDescription>
            {activeTool === "explain" && "Enter a topic or concept you want explained in simple terms"}
            {activeTool === "write" && "Enter a topic or idea to generate content"}
            {activeTool === "translate" && "Enter text to translate to another language"}
            {activeTool === "summarize" && "Paste text you want to summarize"}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Options for specific tools */}
          {activeTool === "write" && (
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Content Type</label>
              <Select value={writeType} onValueChange={setWriteType}>
                <SelectTrigger className="rounded-xl w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {writeOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          {activeTool === "translate" && (
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Target Language</label>
              <Select value={targetLanguage} onValueChange={setTargetLanguage}>
                <SelectTrigger className="rounded-xl w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {languages.map((lang) => (
                    <SelectItem key={lang.value} value={lang.value}>
                      {lang.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          {/* Input */}
          <div>
            <Textarea
              placeholder={
                activeTool === "explain" ? "e.g., Explain quantum computing..." :
                activeTool === "write" ? "e.g., Write about artificial intelligence..." :
                activeTool === "translate" ? "Enter text to translate..." :
                "Paste your text here..."
              }
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="min-h-[120px] rounded-xl"
            />
          </div>

          {/* Example prompts for explain tool */}
          {activeTool === "explain" && !input && (
            <div className="flex flex-wrap gap-2">
              {explainExamples.map((example) => (
                <Button
                  key={example}
                  variant="outline"
                  size="sm"
                  className="rounded-full text-xs"
                  onClick={() => handleExampleClick(example)}
                >
                  {example}
                </Button>
              ))}
            </div>
          )}

          {/* Generate Button */}
          <Button
            onClick={handleGenerate}
            disabled={!input.trim() || isLoading}
            className="rounded-xl"
          >
            {isLoading ? (
              <>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full mr-2"
                />
                Generating...
              </>
            ) : (
              <>
                <Wand2 className="w-4 h-4 mr-2" />
                Generate
              </>
            )}
          </Button>

          {/* Output */}
          {output && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6"
            >
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium text-foreground">Result</label>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={copyToClipboard}
                  className="rounded-lg"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 mr-1 text-chart-5" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 mr-1" />
                      Copy
                    </>
                  )}
                </Button>
              </div>
              <div className="p-4 rounded-xl bg-secondary/50 border border-border">
                <div className="whitespace-pre-wrap text-sm text-foreground">{output}</div>
              </div>
            </motion.div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
