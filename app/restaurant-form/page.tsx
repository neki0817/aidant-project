"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { FileText, ArrowLeft, ArrowRight, Bot, User, CheckCircle, Check } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Input } from "@/components/ui/input" // Import Input component

interface Question {
  id: string
  text: string
  type: "input" | "choice" | "multiple-choice"
  options?: string[]
  placeholder?: string
}

interface ChatMessage {
  id: string
  type: "ai" | "user"
  content: string
  timestamp: Date
  questionId?: string
}

const questions: Question[] = [
  {
    id: "storeName",
    text: "店舗名を教えてください。",
    type: "input",
    placeholder: "例：カフェ・ド・パリ",
  },
  {
    id: "establishedYear",
    text: "設立年を教えてください。",
    type: "input",
    placeholder: "例：2023",
  },
  {
    id: "establishedMonth",
    text: "設立月を教えてください。",
    type: "input",
    placeholder: "例：11",
  },
  {
    id: "representativeName",
    text: "代表者名を教えてください。",
    type: "input",
    placeholder: "例：田中 太郎",
  },
  {
    id: "employeeCount",
    text: "従業員数を教えてください。",
    type: "choice",
    options: ["0名（個人経営）", "1-2名", "3-5名", "6名以上（対象外）"],
  },
  {
    id: "businessType",
    text: "店舗の業態を教えてください。",
    type: "choice",
    options: [
      "レストラン（洋食・和食・中華等）",
      "カフェ・喫茶店",
      "居酒屋・バー",
      "ファストフード・テイクアウト",
      "弁当・惣菜店",
      "その他",
    ],
  },
  {
    id: "businessStyles",
    text: "主な営業スタイルを教えてください。（複数選択可）",
    type: "multiple-choice",
    options: ["店内飲食", "テイクアウト", "デリバリー", "ケータリング", "通販・EC"],
  },
  {
    id: "location",
    text: "店舗の立地を教えてください。",
    type: "choice",
    options: ["住宅街", "商業地区", "オフィス街", "駅前・駅ナカ", "商業施設内", "その他"],
  },
  {
    id: "concept",
    text: "店舗の経営理念やコンセプトを教えてください。",
    type: "input",
    placeholder: "例：地域の皆様に愛される、温かい雰囲気のカフェを目指しています。",
  },
]

export default function RestaurantForm() {
  const router = useRouter()
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string | string[]>>({})
  const [currentAnswer, setCurrentAnswer] = useState<string>("")
  const [selectedMultiple, setSelectedMultiple] = useState<string[]>([])
  const [isCompleted, setIsCompleted] = useState(false)
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    // 初回のAIメッセージを表示
    const welcomeMessage: ChatMessage = {
      id: "welcome",
      type: "ai",
      content: "企業概要の入力を開始します！店舗の基本情報について、いくつかの質問にお答えください。",
      timestamp: new Date(),
    }

    setMessages([welcomeMessage])

    // 最初の質問を表示
    setTimeout(() => {
      if (currentQuestionIndex === 0 && messages.length <= 1) {
        showNextQuestion()
      }
    }, 1500)
  }, [])

  const showNextQuestion = () => {
    if (currentQuestionIndex >= questions.length) {
      completeForm()
      return
    }

    const question = questions[currentQuestionIndex]

    // 既に同じ質問が表示されているかチェック
    const questionExists = messages.some((msg) => msg.questionId === question.id)
    if (questionExists) {
      return
    }

    setIsTyping(true)
    setTimeout(() => {
      const questionMessage: ChatMessage = {
        id: `question_${question.id}_${Date.now()}`,
        type: "ai",
        content: question.text,
        timestamp: new Date(),
        questionId: question.id,
      }

      setMessages((prev) => [...prev, questionMessage])
      setIsTyping(false)
      setCurrentAnswer("")
      setSelectedMultiple([])
    }, 1000)
  }

  const handleAnswer = (value: string | string[]) => {
    if (Array.isArray(value)) {
      if (value.length === 0) return
    } else {
      if (!value.trim()) return
    }

    const question = questions[currentQuestionIndex]
    const displayValue = Array.isArray(value) ? value.join("、") : value

    const answerMessage: ChatMessage = {
      id: `answer_${question.id}_${Date.now()}`,
      type: "user",
      content: displayValue,
      timestamp: new Date(),
      questionId: question.id,
    }

    setMessages((prev) => [...prev, answerMessage])
    setAnswers((prev) => ({ ...prev, [question.id]: value }))

    // 次の質問インデックスを更新
    const nextIndex = currentQuestionIndex + 1
    setCurrentQuestionIndex(nextIndex)

    // 次の質問を表示
    setTimeout(() => {
      if (nextIndex < questions.length) {
        const nextQuestion = questions[nextIndex]
        const questionMessage: ChatMessage = {
          id: `question_${nextQuestion.id}_${Date.now()}`,
          type: "ai",
          content: nextQuestion.text,
          timestamp: new Date(),
          questionId: nextQuestion.id,
        }
        setMessages((prev) => [...prev, questionMessage])
      } else {
        completeForm()
      }
    }, 500)

    setCurrentAnswer("")
    setSelectedMultiple([])
  }

  const handleMultipleChoice = (option: string) => {
    setSelectedMultiple((prev) => {
      if (prev.includes(option)) {
        return prev.filter((item) => item !== option)
      } else {
        return [...prev, option]
      }
    })
  }

  const completeForm = () => {
    setIsTyping(true)
    setTimeout(() => {
      const completionMessage: ChatMessage = {
        id: "completion",
        type: "ai",
        content: "企業概要の入力が完了しました！次のステップに進みましょう。",
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, completionMessage])
      setIsCompleted(true)
      setIsTyping(false)
    }, 2000)
  }

  const currentQuestion = questions[currentQuestionIndex]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-blue-100 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-blue-900">Aidant</span>
          </Link>
        </div>
      </header>

      {/* Progress Bar */}
      <div className="bg-white border-b border-blue-100">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-blue-900">Step 1 / 5</span>
            <span className="text-sm text-blue-700">企業概要</span>
          </div>
          <div className="w-full bg-blue-100 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{
                width: isCompleted ? "100%" : `${(currentQuestionIndex / questions.length) * 100}%`,
              }}
            ></div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <section className="py-8 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">企業概要の入力</h1>
            <p className="text-lg text-blue-700">店舗の基本情報を教えてください</p>
          </div>

          {/* Chat Container */}
          <Card className="border-blue-200 min-h-[600px] flex flex-col">
            <CardContent className="flex-1 p-6">
              {/* Messages */}
              <div className="space-y-6 mb-6 max-h-[500px] overflow-y-auto">
                {messages.map((message) => (
                  <div key={message.id} className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}>
                    <div
                      className={`flex items-start space-x-3 max-w-[80%] ${
                        message.type === "user" ? "flex-row-reverse space-x-reverse" : ""
                      }`}
                    >
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                          message.type === "user"
                            ? "bg-blue-600 text-white"
                            : "bg-gradient-to-r from-purple-500 to-blue-500 text-white"
                        }`}
                      >
                        {message.type === "user" ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                      </div>
                      <div
                        className={`rounded-2xl px-4 py-3 ${
                          message.type === "user"
                            ? "bg-blue-600 text-white"
                            : "bg-white border border-gray-200 text-gray-800"
                        }`}
                      >
                        <p className="text-sm leading-relaxed">{message.content}</p>
                        <p className="text-xs opacity-70 mt-1">
                          {message.timestamp.toLocaleTimeString("ja-JP", {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Typing Indicator */}
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="flex items-start space-x-3 max-w-[80%]">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 text-white flex items-center justify-center flex-shrink-0">
                        <Bot className="w-4 h-4" />
                      </div>
                      <div className="bg-white border border-gray-200 rounded-2xl px-4 py-3">
                        <div className="flex space-x-1">
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                          <div
                            className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                            style={{ animationDelay: "0.1s" }}
                          ></div>
                          <div
                            className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                            style={{ animationDelay: "0.2s" }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Answer Input */}
              {!isCompleted && currentQuestion && !isTyping && (
                <div className="border-t border-gray-200 pt-6">
                  <div className="space-y-4">
                    {/* Single Choice */}
                    {currentQuestion.type === "choice" && (
                      <div className="space-y-3">
                        {currentQuestion.options?.map((option) => (
                          <Button
                            key={option}
                            variant="outline"
                            onClick={() => handleAnswer(option)}
                            className="w-full text-left justify-start h-auto py-3 px-4 border-blue-200 hover:bg-blue-50"
                          >
                            {option}
                          </Button>
                        ))}
                      </div>
                    )}

                    {/* Multiple Choice */}
                    {currentQuestion.type === "multiple-choice" && (
                      <div className="space-y-4">
                        <div className="space-y-3">
                          {currentQuestion.options?.map((option) => (
                            <Button
                              key={option}
                              variant="outline"
                              onClick={() => handleMultipleChoice(option)}
                              className={`w-full text-left justify-start h-auto py-3 px-4 transition-all ${
                                selectedMultiple.includes(option)
                                  ? "border-blue-500 bg-blue-50 text-blue-700"
                                  : "border-blue-200 hover:bg-blue-50"
                              }`}
                            >
                              <div className="flex items-center justify-between w-full">
                                <span>{option}</span>
                                {selectedMultiple.includes(option) && <Check className="w-4 h-4 text-blue-600" />}
                              </div>
                            </Button>
                          ))}
                        </div>

                        {/* Selected items display */}
                        {selectedMultiple.length > 0 && (
                          <div className="bg-blue-50 p-3 rounded-lg border border-blue-200">
                            <p className="text-sm text-blue-700 mb-2">選択済み:</p>
                            <div className="flex flex-wrap gap-2">
                              {selectedMultiple.map((item) => (
                                <Button key={item} variant="outline" className="bg-blue-100 text-blue-800">
                                  {item}
                                </Button>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Complete button for multiple choice */}
                        <div className="flex justify-end">
                          <Button
                            onClick={() => handleAnswer(selectedMultiple)}
                            disabled={selectedMultiple.length === 0}
                            className="bg-blue-600 hover:bg-blue-700 text-white px-6"
                          >
                            選択完了
                            <ArrowRight className="w-4 h-4 ml-2" />
                          </Button>
                        </div>
                      </div>
                    )}

                    {/* Text Input */}
                    {currentQuestion.type === "input" && (
                      <div className="flex space-x-2">
                        <Input
                          value={currentAnswer}
                          onChange={(e) => setCurrentAnswer(e.target.value)}
                          placeholder={currentQuestion.placeholder}
                          className="flex-1"
                          onKeyDown={(e) => {
                            if (e.key === "Enter" && currentAnswer.trim()) {
                              handleAnswer(currentAnswer)
                            }
                          }}
                        />
                        <Button
                          onClick={() => currentAnswer.trim() && handleAnswer(currentAnswer)}
                          disabled={!currentAnswer.trim()}
                          className="bg-blue-600 hover:bg-blue-700 text-white px-6"
                        >
                          回答する
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Completion Display */}
              {isCompleted && (
                <div className="border-t border-gray-200 pt-6">
                  <Card className="border-green-200 bg-green-50">
                    <CardContent className="p-6">
                      <div className="flex items-center mb-4">
                        <CheckCircle className="w-6 h-6 text-green-600 mr-3" />
                        <h3 className="text-xl font-bold text-green-800">企業概要の入力が完了しました！</h3>
                      </div>

                      <div className="flex justify-end">
                        <Button
                          onClick={() => router.push("/restaurant-form/step2")}
                          className="bg-green-600 hover:bg-green-700 text-white px-6"
                        >
                          次へ（Step2へ）
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Navigation */}
          <div className="flex justify-between items-center pt-8">
            <Link href="/industry-selection">
              <Button variant="outline" className="border-blue-200 text-blue-700 hover:bg-blue-50 bg-transparent">
                <ArrowLeft className="w-4 h-4 mr-2" />
                戻る
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-900 text-blue-100 py-12 px-4 mt-16">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <Link href="/" className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <FileText className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">Aidant</span>
            </Link>
            <div className="text-center md:text-right">
              <p className="text-sm">© 2024 Aidant. 小規模事業者持続化補助金申請書自動作成システム</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
