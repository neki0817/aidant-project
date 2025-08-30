"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { FileText, ArrowLeft, ArrowRight, Bot, User, CheckCircle, Check } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Input } from "@/components/ui/input"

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
    id: "targetCustomers",
    text: "主なターゲット顧客層を教えてください。（複数選択可）",
    type: "multiple-choice",
    options: [
      "20-30代の若年層",
      "30-50代の中年層",
      "50代以上のシニア層",
      "ファミリー層",
      "カップル・夫婦",
      "ビジネスパーソン",
      "学生",
      "観光客・旅行者",
    ],
  },
  {
    id: "customerNeeds",
    text: "顧客が重視するポイントを教えてください。（複数選択可）",
    type: "multiple-choice",
    options: [
      "美味しさ・味の質",
      "早さ・利便性",
      "価格・コストパフォーマンス",
      "雰囲気・居心地の良さ",
      "接客・サービスの質",
      "健康・安全性",
      "メニューの豊富さ",
      "特別感・記念日利用",
    ],
  },
  {
    id: "marketTrend",
    text: "あなたの業界の市場動向をどう感じていますか？",
    type: "choice",
    options: ["成長している", "安定している", "縮小傾向", "不透明・変動が大きい"],
  },
  {
    id: "competitorAnalysis",
    text: "近隣の競合店舗について教えてください。",
    type: "input",
    placeholder:
      "例：徒歩圏内に同業態の店舗が3店舗あり、価格帯は当店より若干高め。しかし、当店の方が駅に近く、営業時間も長いため差別化できている。",
  },
  {
    id: "seasonalFactors",
    text: "季節による売上変動はありますか？",
    type: "input",
    placeholder: "例：12月は忘年会需要で売上が1.5倍に増加。夏場は若干減少傾向。特に影響なし、など",
  },
  {
    id: "marketingChannels",
    text: "現在の主な集客方法を教えてください。（複数選択可）",
    type: "multiple-choice",
    options: [
      "口コミ・紹介",
      "SNS（Instagram、Twitter等）",
      "Google口コミ・レビューサイト",
      "地域メディア・情報誌",
      "チラシ・ポスティング",
      "イベント・キャンペーン",
      "ホームページ・ブログ",
      "デリバリーアプリ",
    ],
  },
  {
    id: "customerFeedback",
    text: "お客様からよく聞く声や評価を教えてください。",
    type: "input",
    placeholder: "例：「料理が美味しい」「雰囲気が良い」「スタッフの対応が丁寧」「価格がリーズナブル」など",
  },
  {
    id: "businessStrengths",
    text: "あなたの店舗の強みを教えてください。（複数選択可）",
    type: "multiple-choice",
    options: [
      "独自のレシピ・秘伝の味",
      "新鮮・高品質な食材",
      "熟練シェフの技術",
      "接客・おもてなしの質",
      "駅から近い立地",
      "居心地の良い空間・内装",
      "リーズナブルな価格設定",
      "豊富なメニュー選択肢",
      "提供スピードの早さ",
      "清潔感・衛生管理",
    ],
  },
  {
    id: "uniqueSellingPoints",
    text: "他店にはない独自の売りや特徴を教えてください。",
    type: "input",
    placeholder: "例：地元農家直送の有機野菜を使用、シェフ特製の秘伝のソース、完全個室でプライベート感重視、など",
  },
]

export default function RestaurantFormStep2() {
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
      content: "市場分析・顧客ニーズの調査を開始します！あなたの事業の市場環境と顧客について詳しく教えてください。",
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
        content: "市場分析・顧客ニーズの調査が完了しました！次のステップに進みましょう。",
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
            <span className="text-sm font-medium text-blue-900">Step 2 / 5</span>
            <span className="text-sm text-blue-700">市場分析・顧客ニーズ</span>
          </div>
          <div className="w-full bg-blue-100 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: isCompleted ? "100%" : "40%" }}
            ></div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <section className="py-8 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">市場分析・顧客ニーズ</h1>
            <p className="text-lg text-blue-700">あなたの事業の市場環境と顧客について教えてください</p>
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
                                <span key={item} className="bg-blue-100 text-blue-800 px-2 py-1 rounded">
                                  {item}
                                </span>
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
                        <h3 className="text-xl font-bold text-green-800">市場分析・顧客ニーズの調査が完了しました！</h3>
                      </div>

                      <div className="flex justify-end">
                        <Button
                          onClick={() => router.push("/restaurant-form/step3")}
                          className="bg-green-600 hover:bg-green-700 text-white px-6"
                        >
                          次へ（Step3へ）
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
            <Link href="/restaurant-form">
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
