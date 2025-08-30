"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { FileText, ArrowLeft, ArrowRight } from "lucide-react"
import Link from "next/link"

type Question = {
  id: string
  text: string
  type: "input" | "choice"
  options?: string[]
  placeholder?: string
}

const questions: Question[] = [
  {
    id: "companyName",
    text: "会社名（法人名または屋号）を教えてください。",
    type: "input",
    placeholder: "例：合同会社〇〇",
  },
  { id: "storeName", text: "店舗名を教えてください。", type: "input", placeholder: "例：レストラン〇〇" },
  {
    id: "address",
    text: "店舗の所在地を教えてください。（市区町村まででOK）",
    type: "input",
    placeholder: "例：東京都港区赤坂",
  },
  { id: "opening", text: "開業年月を教えてください。", type: "input", placeholder: "例：2023年11月" },
  {
    id: "ownerCareer",
    text: "代表者の経歴を簡単に教えてください。",
    type: "input",
    placeholder: "例：都内レストランで5年修業",
  },
  {
    id: "employees",
    text: "従業員数を教えてください。（正社員・アルバイト別）",
    type: "input",
    placeholder: "例：正社員2名、アルバイト2名",
  },
  {
    id: "storeScale",
    text: "店舗の規模を教えてください。（坪数・席数など）",
    type: "input",
    placeholder: "例：20坪、30席",
  },
  {
    id: "location",
    text: "店舗の立地条件を教えてください。（最寄駅からの距離や周辺環境）",
    type: "input",
    placeholder: "例：赤坂駅から徒歩5分、オフィス街",
  },
  {
    id: "menu",
    text: "看板メニューや料理ジャンル、客単価を教えてください。",
    type: "input",
    placeholder: "例：ランチ3千円、ディナー1万円のコース料理",
  },
  {
    id: "sales",
    text: "売上構成を教えてください。（ランチ/ディナー比率、フード/ドリンク比率）",
    type: "input",
    placeholder: "例：ランチ3割・ディナー7割、フード8割・ドリンク2割",
  },
  {
    id: "customers",
    text: "主な顧客層を教えてください。",
    type: "input",
    placeholder: "例：カップル、女子会、会社員ランチ",
  },
  {
    id: "challenges",
    text: "現在の経営課題を教えてください。",
    type: "input",
    placeholder: "例：原材料高騰、人材不足、集客課題",
  },
]

export default function BusinessPlanSimplePage() {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [chat, setChat] = useState<{ role: "ai" | "user"; text: string }[]>([{ role: "ai", text: questions[0].text }])

  const currentQuestion = questions[step]

  const handleAnswer = (value: string) => {
    if (!value) return

    // ユーザー回答をチャットに追加
    setChat((prev) => [...prev, { role: "user", text: value }])
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: value }))

    // 次の質問があれば追加
    if (step + 1 < questions.length) {
      setTimeout(() => {
        setChat((prev) => [...prev, { role: "ai", text: questions[step + 1].text }])
      }, 500)
    }

    setStep((prev) => prev + 1)
  }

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
          <Badge className="bg-blue-100 text-blue-800 border-blue-200">事業計画作成（簡易版）</Badge>
        </div>
      </header>

      {/* Progress Bar */}
      <div className="bg-white border-b border-blue-100">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-blue-900">事業計画書作成</span>
            <span className="text-sm text-blue-700">
              {step >= questions.length ? "完了" : `${step + 1}/${questions.length}`}
            </span>
          </div>
          <div className="w-full bg-blue-100 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{
                width: step >= questions.length ? "100%" : `${((step + 1) / questions.length) * 100}%`,
              }}
            ></div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <section className="py-8 px-4">
        <div className="container mx-auto max-w-2xl">
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">事業計画書作成（簡易版）</h1>
            <p className="text-lg text-blue-700">シンプルな質問形式で事業計画書を作成します</p>
          </div>

          <Card className="border-blue-200">
            <CardContent className="p-6">
              {/* チャット画面 */}
              <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
                {chat.map((msg, i) => (
                  <div
                    key={i}
                    className={`p-3 rounded-lg max-w-[80%] ${
                      msg.role === "ai"
                        ? "bg-blue-50 text-left border border-blue-200"
                        : "bg-green-50 text-right ml-auto border border-green-200"
                    }`}
                  >
                    <p className="text-sm">{msg.text}</p>
                  </div>
                ))}
              </div>

              {/* 回答UI */}
              {step < questions.length && currentQuestion.type === "input" && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault()
                    const input = document.getElementById("answer-input") as HTMLInputElement
                    if (input?.value) {
                      handleAnswer(input.value)
                      input.value = ""
                    }
                  }}
                  className="flex space-x-2"
                >
                  <Input id="answer-input" type="text" placeholder={currentQuestion.placeholder} className="flex-1" />
                  <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white">
                    送信
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </form>
              )}

              {/* 全質問終了後のまとめ */}
              {step >= questions.length && (
                <div className="space-y-6">
                  <Card className="bg-green-50 border-green-200">
                    <CardHeader>
                      <CardTitle className="text-xl text-green-900">📄 事業概要（ドラフト）</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="bg-white p-4 rounded-lg border border-green-100 text-sm leading-relaxed space-y-2">
                        <p>
                          <span className="font-medium">会社名：</span>
                          {answers.companyName}
                        </p>
                        <p>
                          <span className="font-medium">店舗名：</span>
                          {answers.storeName}
                        </p>
                        <p>
                          <span className="font-medium">所在地：</span>
                          {answers.address}
                        </p>
                        <p>
                          <span className="font-medium">開業年月：</span>
                          {answers.opening}
                        </p>
                        <p>
                          <span className="font-medium">代表者経歴：</span>
                          {answers.ownerCareer}
                        </p>
                        <p>
                          <span className="font-medium">従業員数：</span>
                          {answers.employees}
                        </p>
                        <p>
                          <span className="font-medium">店舗規模：</span>
                          {answers.storeScale}
                        </p>
                        <p>
                          <span className="font-medium">立地条件：</span>
                          {answers.location}
                        </p>
                        <p>
                          <span className="font-medium">メニュー・客単価：</span>
                          {answers.menu}
                        </p>
                        <p>
                          <span className="font-medium">売上構成：</span>
                          {answers.sales}
                        </p>
                        <p>
                          <span className="font-medium">主な顧客層：</span>
                          {answers.customers}
                        </p>
                        <p>
                          <span className="font-medium">現状の課題：</span>
                          {answers.challenges}
                        </p>
                      </div>
                    </CardContent>
                  </Card>

                  <div className="flex justify-center">
                    <Link href="/application-preview">
                      <Button className="bg-green-600 hover:bg-green-700 text-white px-8">
                        次へ（申請書プレビューへ）
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </Link>
                  </div>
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
