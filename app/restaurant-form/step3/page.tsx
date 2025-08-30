"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { FileText, ArrowLeft, ArrowRight, Bot, User, CheckCircle, Check, Upload, Camera } from "lucide-react"
import Link from "next/link"
import StoreLocationAutoFetch from "@/components/StoreLocationAutoFetch"

interface LocationData {
  address: string
  formattedAddress: string
  coordinates: {
    lat: number
    lng: number
  }
  nearestStation: {
    name: string
    distance: number
    walkingTime: number
  } | null
  locationType: "residential" | "commercial" | "office" | "station" | "unknown"
  footTraffic: "high" | "medium" | "low"
  competitorCount: number
  placeId: string
}

interface Question {
  id: string
  text: string
  type: "input" | "choice" | "multiple-choice" | "location" | "file" | "time" | "number"
  options?: string[]
  placeholder?: string
  unit?: string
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
    id: "location",
    text: "店舗の住所を教えてください。住所を入力すると候補が表示されます。",
    type: "location",
  },
  {
    id: "photos",
    text: "店舗の写真をアップロードしてください。（最大5枚まで、外観・内観・料理写真など）",
    type: "file",
  },
  {
    id: "openTime",
    text: "開店時間を教えてください。",
    type: "time",
    placeholder: "例：09:00",
  },
  {
    id: "closeTime",
    text: "閉店時間を教えてください。",
    type: "time",
    placeholder: "例：22:00",
  },
  {
    id: "closedDays",
    text: "定休日を教えてください。（複数選択可）",
    type: "multiple-choice",
    options: ["月曜日", "火曜日", "水曜日", "木曜日", "金曜日", "土曜日", "日曜日"],
  },
  {
    id: "specialHours",
    text: "特記事項があれば教えてください。（ランチタイム、ディナータイム等）",
    type: "input",
    placeholder: "例：ランチタイム 11:30-14:00、ディナータイム 17:00-22:00",
  },
  {
    id: "seatCount",
    text: "客席数を教えてください。",
    type: "number",
    placeholder: "例：30",
    unit: "席",
  },
  {
    id: "storeArea",
    text: "店舗面積を教えてください。",
    type: "number",
    placeholder: "例：50",
    unit: "㎡",
  },
  {
    id: "kitchenArea",
    text: "厨房面積を教えてください。（任意）",
    type: "number",
    placeholder: "例：15",
    unit: "㎡",
  },
]

export default function RestaurantFormStep3() {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, any>>({})
  const [currentAnswer, setCurrentAnswer] = useState<string>("")
  const [selectedMultiple, setSelectedMultiple] = useState<string[]>([])
  const [locationData, setLocationData] = useState<LocationData | null>(null)
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([])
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
      content: "詳細情報の取得を開始します！店舗の詳細情報を教えてください。",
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

  const handleAnswer = (value: any) => {
    const question = questions[currentQuestionIndex]
    let displayValue = ""

    if (Array.isArray(value)) {
      if (value.length === 0) return
      displayValue = value.join("、")
    } else if (typeof value === "object" && value !== null) {
      if (question.type === "location") {
        displayValue = value.formattedAddress || value.address
      } else {
        displayValue = JSON.stringify(value)
      }
    } else {
      if (!value || (typeof value === "string" && !value.trim())) return
      displayValue = value.toString()
      if (question.unit) {
        displayValue += question.unit
      }
    }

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
    setLocationData(null)
    setUploadedFiles([])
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

  const handleLocationChange = (data: LocationData | null) => {
    setLocationData(data)
  }

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    if (uploadedFiles.length + files.length > 5) {
      alert("写真は最大5枚までアップロードできます")
      return
    }
    setUploadedFiles((prev) => [...prev, ...files])
  }

  const removeFile = (index: number) => {
    setUploadedFiles((prev) => prev.filter((_, i) => i !== index))
  }

  const completeForm = () => {
    setIsTyping(true)
    setTimeout(() => {
      const completionMessage: ChatMessage = {
        id: "completion",
        type: "ai",
        content: "詳細情報の取得が完了しました！次のステップに進みましょう。",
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
            <span className="text-sm font-medium text-blue-900">Step 3 / 5</span>
            <span className="text-sm text-blue-700">詳細情報取得</span>
          </div>
          <div className="w-full bg-blue-100 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: isCompleted ? "100%" : "60%" }}
            ></div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <section className="py-8 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">店舗詳細情報の入力</h1>
            <p className="text-lg text-blue-700">店舗の詳細情報を教えてください</p>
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
                    {/* Location Input */}
                    {currentQuestion.type === "location" && (
                      <div className="space-y-4">
                        <StoreLocationAutoFetch onLocationChange={handleLocationChange} className="w-full" />
                        {locationData && (
                          <div className="flex justify-end">
                            <Button
                              onClick={() => handleAnswer(locationData)}
                              className="bg-blue-600 hover:bg-blue-700 text-white px-6"
                            >
                              この住所で確定
                              <ArrowRight className="w-4 h-4 ml-2" />
                            </Button>
                          </div>
                        )}
                      </div>
                    )}

                    {/* File Upload */}
                    {currentQuestion.type === "file" && (
                      <div className="space-y-4">
                        <div>
                          <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-blue-300 border-dashed rounded-lg cursor-pointer bg-blue-50 hover:bg-blue-100 transition-colors">
                            <div className="flex flex-col items-center justify-center pt-5 pb-6">
                              <Upload className="w-8 h-8 mb-2 text-blue-600" />
                              <p className="text-sm text-blue-700">
                                <span className="font-semibold">クリックして写真を選択</span> またはドラッグ&ドロップ
                              </p>
                              <p className="text-xs text-blue-500">PNG, JPG, JPEG (最大10MB)</p>
                            </div>
                            <input
                              type="file"
                              className="hidden"
                              multiple
                              accept="image/*"
                              onChange={handleFileUpload}
                            />
                          </label>
                        </div>

                        {/* Uploaded files display */}
                        {uploadedFiles.length > 0 && (
                          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            {uploadedFiles.map((file, index) => (
                              <div key={index} className="relative">
                                <img
                                  src={URL.createObjectURL(file) || "/placeholder.svg"}
                                  alt={`店舗写真 ${index + 1}`}
                                  className="w-full h-24 object-cover rounded-lg border border-gray-300"
                                />
                                <button
                                  type="button"
                                  onClick={() => removeFile(index)}
                                  className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs hover:bg-red-600"
                                >
                                  ×
                                </button>
                              </div>
                            ))}
                          </div>
                        )}

                        <div className="text-sm text-blue-600 bg-blue-50 p-3 rounded-lg">
                          <Camera className="w-4 h-4 inline mr-2" />
                          推奨写真: 外観、内観、料理写真など、店舗の魅力が伝わる写真をアップロードしてください
                        </div>

                        {uploadedFiles.length > 0 && (
                          <div className="flex justify-end">
                            <Button
                              onClick={() => handleAnswer(uploadedFiles)}
                              className="bg-blue-600 hover:bg-blue-700 text-white px-6"
                            >
                              写真アップロード完了
                              <ArrowRight className="w-4 h-4 ml-2" />
                            </Button>
                          </div>
                        )}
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
                                <Badge key={item} variant="secondary" className="bg-blue-100 text-blue-800">
                                  {item}
                                </Badge>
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

                    {/* Text/Number/Time Input */}
                    {(currentQuestion.type === "input" ||
                      currentQuestion.type === "number" ||
                      currentQuestion.type === "time") && (
                      <div className="flex space-x-2">
                        <Input
                          type={
                            currentQuestion.type === "number"
                              ? "number"
                              : currentQuestion.type === "time"
                                ? "time"
                                : "text"
                          }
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
                        <h3 className="text-xl font-bold text-green-800">詳細情報の取得が完了しました！</h3>
                      </div>

                      <div className="flex justify-end">
                        <Button
                          onClick={() => alert("Step4へ進みます（次に実装予定）")}
                          className="bg-green-600 hover:bg-green-700 text-white px-6"
                        >
                          次へ（Step4へ）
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
            <Link href="/restaurant-form/step2">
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
