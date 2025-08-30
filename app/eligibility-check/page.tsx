"use client"
import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { FileText, ArrowLeft, ArrowRight, Bot, User, CheckCircle, AlertCircle, Sparkles } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

interface Question {
  id: string
  type: "input" | "choice"
  text: string
  options?: string[]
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
    id: "entity",
    text: "事業の形態を教えてください。（法人・個人事業主・NPO法人）",
    type: "choice",
    options: ["法人（株式会社・合同会社など）", "個人事業主", "NPO法人"],
  },
  {
    id: "employees",
    text: "常時使用している従業員数は何名ですか？（同居親族やパートは含まない）",
    type: "input",
  },
  {
    id: "opening",
    text: "すでに開業していますか？（開業届を提出し、営業を開始している状態）",
    type: "choice",
    options: ["はい", "いいえ"],
  },
  {
    id: "invoice",
    text: "インボイス登録はしていますか？",
    type: "choice",
    options: ["登録している", "登録していない"],
  },
  {
    id: "wage",
    text: "補助事業の実施期間中に従業員の賃金を30円以上引き上げる予定はありますか？",
    type: "choice",
    options: ["はい", "いいえ"],
  },
  {
    id: "past",
    text: "過去に小規模事業者持続化補助金を利用したことはありますか？（『卒業枠』採択済みの場合は再申請不可）",
    type: "choice",
    options: ["ある", "ない"],
  },
]

export default function EligibilityCheckPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [currentAnswer, setCurrentAnswer] = useState<string>("")
  const [isCompleted, setIsCompleted] = useState(false)
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const router = useRouter()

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
      content:
        "こんにちは！小規模事業者持続化補助金の対象判定を行います。いくつかの質問にお答えいただくことで、あなたの事業が補助金の対象となるかを判定いたします。それでは始めましょう！",
      timestamp: new Date(),
    }

    setMessages([welcomeMessage])

    // 最初の質問を表示
    setTimeout(() => {
      if (currentQuestionIndex === 0 && messages.length <= 1) {
        showNextQuestion()
      }
    }, 1500)
  }, []) // 依存配列を空にして初回のみ実行

  const showNextQuestion = () => {
    if (currentQuestionIndex >= questions.length) {
      showResult()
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
        id: `question_${question.id}_${Date.now()}`, // ユニークIDにする
        type: "ai",
        content: question.text,
        timestamp: new Date(),
        questionId: question.id,
      }

      setMessages((prev) => [...prev, questionMessage])
      setIsTyping(false)
      setCurrentAnswer("")
    }, 1000)
  }

  const handleAnswer = (value: string) => {
    if (!value) return // 空入力防止

    const question = questions[currentQuestionIndex]
    const answerMessage: ChatMessage = {
      id: `answer_${question.id}_${Date.now()}`, // ユニークIDにする
      type: "user",
      content: value,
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
        showResult()
      }
    }, 500)
  }

  // 判定ロジック（元のロジックを使用）
  const getResult = () => {
    const emp = Number(answers["employees"])
    const opening = answers["opening"]

    if (opening === "いいえ") {
      return {
        isEligible: false,
        message: "❌ 開業前のため対象外です。開業後に申請可能です。",
        type: "error",
      }
    }

    if (emp > 5) {
      return {
        isEligible: false,
        message: "❌ 飲食業は従業員5名以下が対象です。",
        type: "error",
      }
    }

    let result = "✅ あなたは申請可能です。判定枠："
    const specialFrames = []

    if (answers["invoice"] === "登録している") {
      specialFrames.push("インボイス特例")
    }
    if (answers["wage"] === "はい") {
      specialFrames.push("賃金引上げ特例")
    }

    if (specialFrames.length > 0) {
      result += specialFrames.join(" + ")
    } else {
      result += "通常枠"
    }

    return {
      isEligible: true,
      message: result,
      type: "success",
    }
  }

  const showResult = () => {
    setIsTyping(true)
    setTimeout(() => {
      const result = getResult()
      const resultMessage: ChatMessage = {
        id: "result",
        type: "ai",
        content: result.message,
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, resultMessage])
      setIsCompleted(true)
      setIsTyping(false)
    }, 2000)
  }

  const currentQuestion = questions[currentQuestionIndex]
  const result = isCompleted ? getResult() : null

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-blue-100 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/industry-selection" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-blue-900">Aidant</span>
          </Link>
          <Badge className="bg-green-100 text-green-800 border-green-200">無料診断</Badge>
        </div>
      </header>

      {/* Progress Bar */}
      <div className="bg-white border-b border-blue-100">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-blue-900">対象判定</span>
            <span className="text-sm text-blue-700">
              {isCompleted ? "完了" : `${currentQuestionIndex}/${questions.length}`}
            </span>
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
            <h1 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">補助金対象判定</h1>
            <p className="text-lg text-blue-700">AIが質問にお答えいただき、補助金の対象となるかを判定します</p>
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

                    {currentQuestion.type === "input" && (
                      <div className="flex space-x-2">
                        <Input
                          type="number"
                          value={currentAnswer}
                          onChange={(e) => setCurrentAnswer(e.target.value)}
                          placeholder="例: 3"
                          className="flex-1"
                          onKeyDown={(e) => {
                            if (e.key === "Enter" && currentAnswer) {
                              handleAnswer(currentAnswer)
                            }
                          }}
                        />
                        <Button
                          onClick={() => currentAnswer && handleAnswer(currentAnswer)}
                          disabled={!currentAnswer}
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

              {/* Result Display */}
              {isCompleted && result && (
                <div className="border-t border-gray-200 pt-6">
                  <Card
                    className={`${
                      result.isEligible ? "border-green-200 bg-green-50" : "border-orange-200 bg-orange-50"
                    }`}
                  >
                    <CardContent className="p-6">
                      <div className="flex items-center mb-4">
                        {result.isEligible ? (
                          <CheckCircle className="w-6 h-6 text-green-600 mr-3" />
                        ) : (
                          <AlertCircle className="w-6 h-6 text-orange-600 mr-3" />
                        )}
                        <h3 className={`text-xl font-bold ${result.isEligible ? "text-green-800" : "text-orange-800"}`}>
                          {result.isEligible ? "申請可能です！" : "申請要件を満たしていません"}
                        </h3>
                      </div>

                      <div className="mb-4">
                        <p className="text-gray-700">{result.message}</p>
                      </div>

                      {/* デバッグ情報 */}
                      <details className="mb-4">
                        <summary className="cursor-pointer text-sm text-gray-600 hover:text-gray-800">
                          回答詳細を表示
                        </summary>
                        <pre className="bg-white p-3 rounded text-xs mt-2 border">
                          {JSON.stringify(answers, null, 2)}
                        </pre>
                      </details>

                      <div className="flex justify-end">
                        {result.isEligible ? (
                          <Button
                            onClick={() => router.push("/restaurant-form")}
                            className="bg-green-600 hover:bg-green-700 text-white px-6"
                          >
                            <Sparkles className="w-4 h-4 mr-2" />
                            申請書作成を開始
                            <ArrowRight className="w-4 h-4 ml-2" />
                          </Button>
                        ) : (
                          <Button
                            variant="outline"
                            className="border-orange-200 text-orange-700 hover:bg-orange-50 bg-transparent"
                          >
                            専門家に相談する
                          </Button>
                        )}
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
