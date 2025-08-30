"use client"
import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { FileText, ArrowLeft, ArrowRight, Bot, User, CheckCircle, Sparkles, FileCheck } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

interface Question {
  id: string
  text: string
  type: "input" | "textarea"
  placeholder?: string
  required: boolean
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
    id: "companyName",
    text: "会社名（法人名または屋号）を教えてください。",
    type: "input",
    placeholder: "例：合同会社〇〇",
    required: true,
  },
  {
    id: "storeName",
    text: "店舗名を教えてください。",
    type: "input",
    placeholder: "例：レストラン〇〇",
    required: true,
  },
  {
    id: "address",
    text: "店舗の所在地を教えてください。（市区町村まででOK）",
    type: "input",
    placeholder: "例：東京都港区赤坂",
    required: true,
  },
  {
    id: "opening",
    text: "開業年月を教えてください。",
    type: "input",
    placeholder: "例：2023年11月",
    required: true,
  },
  {
    id: "ownerCareer",
    text: "代表者の経歴を簡単に教えてください。",
    type: "textarea",
    placeholder: "例：都内レストランで5年修業後、フランス料理の技術を習得。地域密着型の店舗運営を目指しています。",
    required: true,
  },
  {
    id: "employees",
    text: "従業員数を教えてください。（正社員・アルバイト別）",
    type: "input",
    placeholder: "例：正社員2名、アルバイト2名",
    required: true,
  },
  {
    id: "storeScale",
    text: "店舗の規模を教えてください。（坪数・席数など）",
    type: "input",
    placeholder: "例：20坪、30席",
    required: true,
  },
  {
    id: "location",
    text: "店舗の立地条件を教えてください。（最寄駅からの距離や周辺環境）",
    type: "textarea",
    placeholder: "例：赤坂駅から徒歩5分、オフィス街に位置し、平日のランチタイムは会社員で賑わう立地です。",
    required: true,
  },
  {
    id: "menu",
    text: "看板メニューや料理ジャンル、客単価を教えてください。",
    type: "textarea",
    placeholder: "例：フランス料理をベースとした創作料理。ランチ3千円、ディナー1万円のコース料理を中心に提供。",
    required: true,
  },
  {
    id: "sales",
    text: "売上構成を教えてください。（ランチ/ディナー比率、フード/ドリンク比率）",
    type: "input",
    placeholder: "例：ランチ3割・ディナー7割、フード8割・ドリンク2割",
    required: true,
  },
  {
    id: "customers",
    text: "主な顧客層を教えてください。",
    type: "textarea",
    placeholder: "例：平日ランチは近隣オフィスの会社員、夜は30-50代のカップルや女子会が中心。記念日利用も多い。",
    required: true,
  },
  {
    id: "challenges",
    text: "現在の経営課題を教えてください。",
    type: "textarea",
    placeholder: "例：原材料高騰による利益率低下、新規顧客獲得の困難、SNSでの認知度向上が課題",
    required: true,
  },
]

export default function BusinessPlanPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [currentAnswer, setCurrentAnswer] = useState<string>("")
  const [isCompleted, setIsCompleted] = useState(false)
  const [isTyping, setIsTyping] = useState(false)
  const [businessPlan, setBusinessPlan] = useState<string>("")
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
        "事業計画書の作成を開始します！あなたの事業について詳しく教えてください。これらの情報をもとに、補助金申請に最適な事業計画書を自動生成いたします。",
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
      generateBusinessPlan()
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
    }, 1000)
  }

  const handleAnswer = () => {
    if (!currentAnswer.trim()) return

    const question = questions[currentQuestionIndex]
    const answerMessage: ChatMessage = {
      id: `answer_${question.id}_${Date.now()}`,
      type: "user",
      content: currentAnswer,
      timestamp: new Date(),
      questionId: question.id,
    }

    setMessages((prev) => [...prev, answerMessage])
    setAnswers((prev) => ({ ...prev, [question.id]: currentAnswer }))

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
        generateBusinessPlan()
      }
    }, 500)

    setCurrentAnswer("")
  }

  const generateBusinessPlan = () => {
    setIsTyping(true)
    setTimeout(() => {
      // 事業計画書の自動生成
      const plan = `
## 1. 企業概要

**会社名：** ${answers.companyName}
**店舗名：** ${answers.storeName}
**所在地：** ${answers.address}
**開業年月：** ${answers.opening}

## 2. 代表者プロフィール

${answers.ownerCareer}

## 3. 事業内容

**店舗規模：** ${answers.storeScale}
**従業員構成：** ${answers.employees}

**立地条件：**
${answers.location}

**提供サービス・商品：**
${answers.menu}

**売上構成：**
${answers.sales}

## 4. 顧客分析

**主要顧客層：**
${answers.customers}

## 5. 市場環境と課題

**現在の経営課題：**
${answers.challenges}

## 6. 事業の強み

- 代表者の豊富な経験と専門知識
- 優れた立地条件を活かした集客力
- 明確なターゲット顧客層への特化
- 質の高いサービスと商品の提供
- 顧客満足度の向上への継続的な取り組み

## 7. 今後の展開

補助金を活用して以下の課題解決と事業拡大を図ります：
- 新規顧客獲得のための広告・宣伝活動
- 設備投資による生産性向上とサービス品質向上
- デジタル化推進による業務効率化
- 従業員のスキルアップと労働環境改善
- 顧客満足度向上のための設備・サービス改善
      `.trim()

      setBusinessPlan(plan)

      const completionMessage: ChatMessage = {
        id: "completion",
        type: "ai",
        content:
          "事業計画書の作成が完了しました！あなたの事業の特徴を活かした計画書を生成いたしました。内容をご確認ください。",
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, completionMessage])
      setIsCompleted(true)
      setIsTyping(false)
    }, 3000)
  }

  const currentQuestion = questions[currentQuestionIndex]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-blue-100 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/eligibility-check" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-blue-900">Aidant</span>
          </Link>
          <Badge className="bg-blue-100 text-blue-800 border-blue-200">事業計画作成</Badge>
        </div>
      </header>

      {/* Progress Bar */}
      <div className="bg-white border-b border-blue-100">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-blue-900">事業計画書作成</span>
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
            <h1 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">事業計画書作成</h1>
            <p className="text-lg text-blue-700">
              あなたの事業について教えてください。AIが最適な事業計画書を作成します
            </p>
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
                    {currentQuestion.type === "input" && (
                      <div className="flex space-x-2">
                        <Input
                          value={currentAnswer}
                          onChange={(e) => setCurrentAnswer(e.target.value)}
                          placeholder={currentQuestion.placeholder}
                          className="flex-1"
                          onKeyDown={(e) => {
                            if (e.key === "Enter" && currentAnswer.trim()) {
                              handleAnswer()
                            }
                          }}
                        />
                        <Button
                          onClick={handleAnswer}
                          disabled={!currentAnswer.trim()}
                          className="bg-blue-600 hover:bg-blue-700 text-white px-6"
                        >
                          回答する
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                      </div>
                    )}

                    {currentQuestion.type === "textarea" && (
                      <div className="space-y-3">
                        <Textarea
                          value={currentAnswer}
                          onChange={(e) => setCurrentAnswer(e.target.value)}
                          placeholder={currentQuestion.placeholder}
                          className="min-h-[100px]"
                        />
                        <div className="flex justify-end">
                          <Button
                            onClick={handleAnswer}
                            disabled={!currentAnswer.trim()}
                            className="bg-blue-600 hover:bg-blue-700 text-white px-6"
                          >
                            回答する
                            <ArrowRight className="w-4 h-4 ml-2" />
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Business Plan Display */}
              {isCompleted && businessPlan && (
                <div className="border-t border-gray-200 pt-6">
                  <Card className="border-green-200 bg-green-50">
                    <CardContent className="p-6">
                      <div className="flex items-center mb-4">
                        <CheckCircle className="w-6 h-6 text-green-600 mr-3" />
                        <h3 className="text-xl font-bold text-green-800">事業計画書が完成しました！</h3>
                      </div>

                      <div className="bg-white rounded-lg p-6 mb-4 border border-green-200">
                        <div className="prose prose-sm max-w-none">
                          {businessPlan.split("\n").map((line, index) => {
                            if (line.startsWith("## ")) {
                              return (
                                <h3 key={index} className="text-lg font-bold text-gray-800 mt-4 mb-2">
                                  {line.replace("## ", "")}
                                </h3>
                              )
                            } else if (line.startsWith("**") && line.endsWith("**")) {
                              return (
                                <p key={index} className="font-semibold text-gray-800 mb-1">
                                  {line.replace(/\*\*/g, "")}
                                </p>
                              )
                            } else if (line.trim() === "") {
                              return <br key={index} />
                            } else {
                              return (
                                <p key={index} className="text-gray-700 mb-2">
                                  {line}
                                </p>
                              )
                            }
                          })}
                        </div>
                      </div>

                      <div className="flex justify-between items-center">
                        <Button
                          variant="outline"
                          className="border-green-200 text-green-700 hover:bg-green-50 bg-transparent"
                        >
                          <FileCheck className="w-4 h-4 mr-2" />
                          PDFでダウンロード
                        </Button>
                        <Button
                          onClick={() => router.push("/application-preview")}
                          className="bg-green-600 hover:bg-green-700 text-white px-6"
                        >
                          <Sparkles className="w-4 h-4 mr-2" />
                          申請書プレビューへ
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
            <Link href="/eligibility-check">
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
