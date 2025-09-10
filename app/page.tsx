"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Music, Send, Mic, MicOff } from "lucide-react"

interface Message {
  id: string
  text: string
  isBot: boolean
  timestamp: Date
}

const musicianQuestions = [
  "Bonjour ! Je suis votre assistant musical. Comment puis-je vous aider aujourd'hui ?",
  "Parlez-moi de votre instrument principal. Depuis combien de temps en jouez-vous ?",
  "Comment décririez-vous votre style de jeu ? Plutôt technique ou expressif ?",
  "Avez-vous des difficultés particulières avec votre posture quand vous jouez ?",
  "Comment travaillez-vous votre présence sur scène ?",
  "Quelle est votre approche du ministère musical dans votre communauté ?",
  "Comment entretenez-vous votre instrument ? Avez-vous une routine particulière ?",
  "Quelles sont vos connaissances en théorie musicale ? Souhaitez-vous les approfondir ?",
  "Arrivez-vous facilement à reproduire des chants que vous entendez ?",
  "Quel aspect de votre pratique musicale aimeriez-vous améliorer en priorité ?",
]

export default function MusicianChatbot() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: musicianQuestions[0],
      isBot: true,
      timestamp: new Date(),
    },
  ])
  const [inputValue, setInputValue] = useState("")
  const [isListening, setIsListening] = useState(false)
  const [questionIndex, setQuestionIndex] = useState(0)
  const scrollAreaRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight
    }
  }, [messages])

  const handleSendMessage = () => {
    if (!inputValue.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      isBot: false,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputValue("")

    // Simulate bot response after a delay
    setTimeout(() => {
      const nextQuestionIndex = (questionIndex + 1) % musicianQuestions.length
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: musicianQuestions[nextQuestionIndex],
        isBot: true,
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, botMessage])
      setQuestionIndex(nextQuestionIndex)
    }, 1000)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSendMessage()
    }
  }

  const toggleListening = () => {
    setIsListening(!isListening)
    // Here you would implement speech-to-text functionality
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="bg-card border-b border-border p-4 flex items-center gap-3">
        <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
          <Music className="w-5 h-5 text-primary-foreground" />
        </div>
        <div>
          <h1 className="font-semibold text-card-foreground text-balance">Assistant Musical</h1>
          <p className="text-sm text-muted-foreground">Votre compagnon musical personnel</p>
        </div>
      </div>

      {/* Chat Messages */}
      <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
        <div className="space-y-4 max-w-2xl mx-auto">
          {messages.map((message) => (
            <div key={message.id} className={`flex ${message.isBot ? "justify-start" : "justify-end"}`}>
              <Card
                className={`max-w-[80%] p-3 ${
                  message.isBot ? "bg-card text-card-foreground" : "bg-primary text-primary-foreground"
                }`}
              >
                <p className="text-sm leading-relaxed text-pretty">{message.text}</p>
                <p
                  className={`text-xs mt-2 opacity-70 ${
                    message.isBot ? "text-muted-foreground" : "text-primary-foreground/70"
                  }`}
                >
                  {message.timestamp.toLocaleTimeString("fr-FR", {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </Card>
            </div>
          ))}
        </div>
      </ScrollArea>

      {/* Input Area */}
      <div className="border-t border-border p-4 bg-card">
        <div className="max-w-2xl mx-auto flex gap-2">
          <div className="flex-1 relative">
            <Input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Tapez votre réponse..."
              className="pr-12 bg-background border-border focus:ring-primary/20"
            />
            <Button
              size="sm"
              variant="ghost"
              onClick={toggleListening}
              className={`absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8 p-0 ${
                isListening ? "text-accent" : "text-muted-foreground"
              }`}
            >
              {isListening ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
            </Button>
          </div>
          <Button
            onClick={handleSendMessage}
            disabled={!inputValue.trim()}
            className="bg-primary hover:bg-primary/90 text-primary-foreground"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
