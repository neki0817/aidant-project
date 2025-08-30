"use client"

import type React from "react"
import { useState, useRef, useCallback } from "react"
import { FileText, Edit3, Download, Printer, Save } from "lucide-react"
import Link from "next/link"
import EditableField from "@/components/EditableField" // 新しく作成したEditableFieldをインポート

// サンプルデータ
const sampleApplicationData = {
  storeInfo: {
    name: "スターバックス コーヒー 渋谷センター街店",
    address: "東京都渋谷区宇田川町21-6 Q-FRONT 1F",
    phone: "03-5784-4174",
    category: "カフェ",
    rating: 4.2,
    reviewCount: 1234,
  },
  basicInfo: {
    businessType: "株式会社",
    representativeName: "山田太郎",
    employeeCount: "3-5人",
    seatingCapacity: "42",
    dailyCustomers: "120",
  },
  analysis: {
    targetCustomers: ["20-30代の若年層", "ビジネスパーソン"],
    customerNeeds: ["美味しさ・味の質", "早さ・利便性"],
    marketTrend: "成長している",
    strengths: ["独自のレシピ・秘伝の味", "接客・おもてなしの質", "駅から近い立地"],
  },
  subsidy: {
    purpose: "新規顧客獲得のための広告・宣伝",
    projectName: "SNS広告とデジタルサイネージ導入事業",
    expectedEffect:
      "SNS広告により20-30代の新規顧客を月50人増加させ、デジタルサイネージで店頭集客力を30%向上させる。これにより月間売上を15%増加（約80万円増）を目指す。",
  },
}

// ネストされたオブジェクトを不変に更新するユーティリティ関数
const updateNested = (obj: any, path: string, value: any): any => {
  const [head, ...rest] = path.split(".")
  return {
    ...obj,
    [head]: rest.length ? updateNested(obj[head], rest.join("."), value) : value,
  }
}

const ApplicationPreview: React.FC = () => {
  const [isEditing, setIsEditing] = useState(false)
  const [applicationData, setApplicationData] = useState(sampleApplicationData)
  const printRef = useRef<HTMLDivElement>(null)

  // 編集機能
  const handleEdit = useCallback((section: string, field: string, value: string | string[]) => {
    setApplicationData((prevData) => updateNested(prevData, `${section}.${field}`, value))
  }, [])

  // 印刷機能
  const handlePrint = useCallback(() => {
    window.print()
  }, [])

  // ダウンロード機能
  const handleDownload = useCallback(
    (format: "pdf" | "word" | "text") => {
      let content = ""
      switch (format) {
        case "text":
          content = JSON.stringify(applicationData, null, 2)
          break
        case "pdf":
          alert("PDFダウンロード機能は現在開発中です。")
          return
        case "word":
          alert("Wordダウンロード機能は現在開発中です。")
          return
      }

      const blob = new Blob([content], { type: "text/plain;charset=utf-8" })
      const link = document.createElement("a")
      link.href = URL.createObjectURL(blob)
      link.download = `申請書_${format}.${format === "text" ? "txt" : format}`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    },
    [applicationData],
  )

  // 目次スクロール機能
  const scrollToSection = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
  }, [])

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800 antialiased print:bg-white">
      {/* ヘッダー */}
      <div className="bg-white shadow-sm border-b sticky top-0 z-50 print:hidden">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-4">
              <FileText className="w-8 h-8 text-blue-600" />
              <div>
                <h1 className="text-2xl font-bold text-gray-800">申請書プレビュー</h1>
                <p className="text-sm text-gray-600">{applicationData.storeInfo.name}</p>
              </div>
            </Link>

            <div className="flex items-center space-x-3">
              <button
                onClick={() => setIsEditing(!isEditing)}
                className={`flex items-center px-4 py-2 rounded-lg transition-colors text-sm ${
                  isEditing
                    ? "bg-orange-600 text-white hover:bg-orange-700"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
                aria-label={isEditing ? "編集モードを終了" : "編集モードを開始"}
              >
                <Edit3 className="w-4 h-4 mr-2" />
                {isEditing ? "編集完了" : "編集モード"}
              </button>

              <div className="flex items-center space-x-1">
                <button
                  onClick={handlePrint}
                  className="flex items-center px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors text-sm"
                  aria-label="印刷"
                >
                  <Printer className="w-4 h-4 mr-1" />
                  印刷
                </button>

                <div className="relative group">
                  <button
                    className="flex items-center px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
                    aria-haspopup="true"
                    aria-expanded="false" // 動的に変更する
                    aria-label="ダウンロードオプション"
                  >
                    <Download className="w-4 h-4 mr-1" />
                    ダウンロード
                  </button>
                  <div className="absolute right-0 mt-1 w-32 bg-white rounded-md shadow-lg border invisible group-hover:visible transition-opacity duration-200 z-10">
                    <button
                      onClick={() => handleDownload("pdf")}
                      className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                    >
                      PDF形式
                    </button>
                    <button
                      onClick={() => handleDownload("word")}
                      className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                    >
                      Word形式
                    </button>
                    <button
                      onClick={() => handleDownload("text")}
                      className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                    >
                      テキスト形式
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex max-w-6xl mx-auto md:space-x-6">
        {/* サイドバー（目次） */}
        <div className="hidden md:block w-64 bg-white shadow-sm p-4 h-screen sticky top-16 sidebar print:hidden">
          <h3 className="font-semibold text-gray-800 mb-4">目次</h3>
          <nav className="space-y-2">
            {[
              { id: "overview", label: "1. 企業概要", icon: "🏢" },
              { id: "market", label: "2. 顧客ニーズと市場の動向", icon: "📊" },
              { id: "strengths", label: "3. 自社の強み", icon: "💪" },
              { id: "subsidy", label: "4. 補助事業計画", icon: "📋" },
              // { id: 'management', label: '経営方針・目標', icon: '🎯' }, // サンプルデータにないため削除
              // { id: 'effects', label: '補助事業の効果', icon: '📈' } // 補助事業計画に含まれるため削除
            ].map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                onClick={(e) => {
                  e.preventDefault()
                  scrollToSection(section.id)
                }}
                className="flex items-center space-x-3 px-3 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-700 rounded-lg transition-colors"
              >
                <span>{section.icon}</span>
                <span>{section.label}</span>
              </a>
            ))}
          </nav>

          <div className="mt-8 p-4 bg-blue-50 rounded-lg">
            <h4 className="font-medium text-blue-800 mb-2">💡 編集のヒント</h4>
            <ul className="text-xs text-blue-700 space-y-1">
              <li>• 編集モードで直接テキストを修正できます</li>
              <li>• 保存は自動で行われます</li>
              <li>• 印刷時は自動で最適化されます</li>
            </ul>
          </div>
        </div>

        {/* メインコンテンツ */}
        <main className="flex-1 p-6 md:p-8">
          <div
            ref={printRef}
            className="bg-white shadow-lg rounded-lg overflow-hidden print:shadow-none print:rounded-none"
          >
            <div className="p-8 print:p-12">
              {/* 申請書タイトル */}
              <div className="text-center mb-12 print:mb-16">
                <h1 className="text-3xl font-bold text-gray-800 mb-2 print:text-4xl print:font-serif">
                  小規模事業者持続化補助金申請書
                </h1>
                <p className="text-lg text-gray-600 print:text-xl print:font-serif">経営計画書兼補助事業計画書</p>
                <div className="mt-4 text-sm text-gray-500 print:text-base">
                  作成日：{new Date().toLocaleDateString("ja-JP")}
                </div>
              </div>

              {/* 1. 企業概要 */}
              <section id="overview" className="mb-12">
                <h2 className="text-2xl font-bold text-gray-800 mb-6 border-b-2 border-blue-600 pb-2 print:text-3xl print:font-serif print:border-blue-800">
                  1. 企業概要
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <EditableField
                      label="店舗名"
                      value={applicationData.storeInfo.name}
                      isEditing={isEditing}
                      onChange={(value) => handleEdit("storeInfo", "name", value)}
                    />
                  </div>
                  <div>
                    <EditableField
                      label="事業形態"
                      value={applicationData.basicInfo.businessType}
                      isEditing={isEditing}
                      onChange={(value) => handleEdit("basicInfo", "businessType", value)}
                    />
                  </div>
                </div>

                <div className="mb-6">
                  <EditableField
                    label="所在地"
                    value={applicationData.storeInfo.address}
                    isEditing={isEditing}
                    onChange={(value) => handleEdit("storeInfo", "address", value)}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <EditableField
                    label="代表者名"
                    value={applicationData.basicInfo.representativeName}
                    isEditing={isEditing}
                    onChange={(value) => handleEdit("basicInfo", "representativeName", value)}
                  />
                  <EditableField
                    label="従業員数"
                    value={applicationData.basicInfo.employeeCount}
                    isEditing={isEditing}
                    onChange={(value) => handleEdit("basicInfo", "employeeCount", value)}
                  />
                  <EditableField
                    label="連絡先"
                    value={applicationData.storeInfo.phone}
                    isEditing={isEditing}
                    onChange={(value) => handleEdit("storeInfo", "phone", value)}
                  />
                </div>

                <div className="mt-6 p-4 bg-gray-50 rounded-lg print:bg-white print:border print:border-gray-200">
                  <h4 className="font-semibold text-gray-800 mb-2 print:font-bold">店舗立地の特徴</h4>
                  <p className="text-gray-700 leading-relaxed">
                    当店は
                    <EditableField
                      label="店舗所在地テキスト"
                      value={applicationData.storeInfo.address}
                      isEditing={isEditing}
                      onChange={(value) => handleEdit("storeInfo", "address", value)}
                      type="text"
                    />
                    に位置し、
                    <EditableField
                      label="店舗カテゴリテキスト"
                      value={applicationData.storeInfo.category}
                      isEditing={isEditing}
                      onChange={(value) => handleEdit("storeInfo", "category", value)}
                      type="text"
                    />
                    として営業しております。 Googleレビューでは
                    <EditableField
                      label="評価"
                      value={applicationData.storeInfo.rating.toString()}
                      isEditing={isEditing}
                      onChange={(value) => handleEdit("storeInfo", "rating", Number.parseFloat(value as string))}
                      type="text"
                    />
                    ★の高評価（
                    <EditableField
                      label="口コミ数"
                      value={applicationData.storeInfo.reviewCount.toString()}
                      isEditing={isEditing}
                      onChange={(value) => handleEdit("storeInfo", "reviewCount", Number.parseInt(value as string))}
                      type="text"
                    />
                    件の口コミ）をいただいており、 顧客満足度の高いサービスを提供しています。座席数
                    <EditableField
                      label="座席数"
                      value={applicationData.basicInfo.seatingCapacity}
                      isEditing={isEditing}
                      onChange={(value) => handleEdit("basicInfo", "seatingCapacity", value)}
                      type="text"
                    />
                    席、 1日平均来客数
                    <EditableField
                      label="1日平均来客数"
                      value={applicationData.basicInfo.dailyCustomers}
                      isEditing={isEditing}
                      onChange={(value) => handleEdit("basicInfo", "dailyCustomers", value)}
                      type="text"
                    />
                    人の規模で営業しております。
                  </p>
                </div>
              </section>

              {/* 2. 顧客ニーズと市場の動向 */}
              <section id="market" className="mb-12">
                <h2 className="text-2xl font-bold text-gray-800 mb-6 border-b-2 border-blue-600 pb-2 print:text-3xl print:font-serif print:border-blue-800">
                  2. 顧客ニーズと市場の動向
                </h2>

                <div className="space-y-6">
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2 print:font-bold">ターゲット顧客層</h4>
                    <EditableField
                      label="ターゲット顧客層"
                      value={applicationData.analysis.targetCustomers}
                      isEditing={isEditing}
                      onChange={(value) => handleEdit("analysis", "targetCustomers", value)}
                      type="textarea"
                    />
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2 print:font-bold">顧客ニーズ</h4>
                    <EditableField
                      label="顧客ニーズ"
                      value={applicationData.analysis.customerNeeds}
                      isEditing={isEditing}
                      onChange={(value) => handleEdit("analysis", "customerNeeds", value)}
                      type="textarea"
                    />
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2 print:font-bold">市場動向</h4>
                    <EditableField
                      label="市場動向"
                      value={applicationData.analysis.marketTrend}
                      isEditing={isEditing}
                      onChange={(value) => handleEdit("analysis", "marketTrend", value)}
                      type="text"
                    />
                  </div>
                </div>
              </section>

              {/* 3. 自社の強み */}
              <section id="strengths" className="mb-12">
                <h2 className="text-2xl font-bold text-gray-800 mb-6 border-b-2 border-blue-600 pb-2 print:text-3xl print:font-serif print:border-blue-800">
                  3. 自社の強み
                </h2>

                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2 print:font-bold">商品・サービスの強み</h4>
                    <EditableField
                      label="強み"
                      value={applicationData.analysis.strengths}
                      isEditing={isEditing}
                      onChange={(value) => handleEdit("analysis", "strengths", value)}
                      type="textarea"
                    />
                  </div>

                  <div className="p-4 bg-green-50 rounded-lg print:bg-white print:border print:border-gray-200">
                    <h4 className="font-semibold text-green-800 mb-2 print:font-bold print:text-gray-800">顧客評価</h4>
                    <p className="text-green-700 print:text-gray-700">
                      Google評価
                      <EditableField
                        label="評価"
                        value={applicationData.storeInfo.rating.toString()}
                        isEditing={isEditing}
                        onChange={(value) => handleEdit("storeInfo", "rating", Number.parseFloat(value as string))}
                        type="text"
                      />
                      ★（
                      <EditableField
                        label="口コミ数"
                        value={applicationData.storeInfo.reviewCount.toString()}
                        isEditing={isEditing}
                        onChange={(value) => handleEdit("storeInfo", "reviewCount", Number.parseInt(value as string))}
                        type="text"
                      />
                      件の口コミ）という 客観的な評価をいただいています。
                    </p>
                  </div>
                </div>
              </section>

              {/* 4. 補助事業計画 */}
              <section id="subsidy" className="mb-12">
                <h2 className="text-2xl font-bold text-gray-800 mb-6 border-b-2 border-blue-600 pb-2 print:text-3xl print:font-serif print:border-blue-800">
                  4. 補助事業計画
                </h2>

                <div className="space-y-6">
                  <div>
                    <EditableField
                      label="事業名"
                      value={applicationData.subsidy.projectName}
                      isEditing={isEditing}
                      onChange={(value) => handleEdit("subsidy", "projectName", value)}
                    />
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2 print:font-bold">補助金活用目的</h4>
                    <EditableField
                      label="補助金活用目的"
                      value={applicationData.subsidy.purpose}
                      isEditing={isEditing}
                      onChange={(value) => handleEdit("subsidy", "purpose", value)}
                      type="textarea"
                    />
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2 print:font-bold">期待される効果</h4>
                    <div className="p-4 bg-blue-50 rounded-lg print:bg-white print:border print:border-gray-200">
                      <EditableField
                        label="期待される効果"
                        value={applicationData.subsidy.expectedEffect}
                        isEditing={isEditing}
                        onChange={(value) => handleEdit("subsidy", "expectedEffect", value)}
                        type="textarea"
                      />
                    </div>
                  </div>
                </div>
              </section>

              {/* フッター */}
              <div className="mt-16 text-center text-sm text-gray-500 print:mt-24 print:text-base print:text-gray-700">
                <p>※この申請書は Aidant システムにより自動生成されました</p>
                <p>作成日時: {new Date().toLocaleString("ja-JP")}</p>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* フローティングアクションボタン */}
      <div className="fixed bottom-6 right-6 flex flex-col space-y-3 print:hidden floating-actions">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="w-12 h-12 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 transition-colors flex items-center justify-center"
          aria-label="トップへスクロール"
        >
          ↑
        </button>

        <button
          className="w-12 h-12 bg-green-600 text-white rounded-full shadow-lg hover:bg-green-700 transition-colors flex items-center justify-center"
          aria-label="保存"
          onClick={() => alert("保存機能は自動で行われます。")} // 保存は実際には自動で行われるというメッセージ
        >
          <Save className="w-5 h-5" />
        </button>
      </div>
    </div>
  )
}

export default ApplicationPreview
