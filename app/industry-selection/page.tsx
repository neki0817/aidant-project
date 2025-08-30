import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { FileText, Utensils, Scissors, Building2, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function IndustrySelection() {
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
          <nav className="hidden md:flex space-x-6">
            <Link href="/#features" className="text-blue-700 hover:text-blue-900 transition-colors">
              特徴
            </Link>
            <Link href="/#industries" className="text-blue-700 hover:text-blue-900 transition-colors">
              対象業種
            </Link>
            <Link href="/#comparison" className="text-blue-700 hover:text-blue-900 transition-colors">
              比較
            </Link>
          </nav>
          <Link href="/">
            <Button variant="outline" className="border-blue-200 text-blue-700 hover:bg-blue-50 bg-transparent">
              トップに戻る
            </Button>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          {/* Title Section */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-blue-900 mb-6">業種を選択してください</h1>
            <p className="text-xl text-blue-700 max-w-2xl mx-auto">あなたの業種に最適化された質問をご用意しています</p>
          </div>

          {/* Industry Selection Cards */}
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* 飲食店カード */}
            <Card className="border-blue-200 hover:shadow-xl hover:scale-105 transition-all duration-300 cursor-pointer group overflow-hidden">
              <CardContent className="p-8 text-center h-full flex flex-col">
                <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-orange-200 transition-colors">
                  <Utensils className="w-10 h-10 text-orange-600" />
                </div>
                <h3 className="text-2xl font-bold text-blue-900 mb-4">飲食店</h3>
                <p className="text-blue-700 mb-8 flex-grow">レストラン、カフェ、居酒屋など、あらゆる飲食業に対応</p>
                <Link href="/eligibility-check" className="w-full">
                  <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 text-lg font-semibold">
                    飲食店で始める
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* サロンカード */}
            <Card className="border-gray-200 hover:shadow-lg transition-shadow duration-300 relative overflow-hidden opacity-75">
              <Badge className="absolute top-4 right-4 bg-gray-500 text-white">近日公開予定</Badge>
              <CardContent className="p-8 text-center h-full flex flex-col">
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Scissors className="w-10 h-10 text-gray-500" />
                </div>
                <h3 className="text-2xl font-bold text-gray-600 mb-4">サロン</h3>
                <p className="text-gray-500 mb-8 flex-grow">美容室、ネイルサロン、エステサロンなどの美容業</p>
                <Button
                  disabled
                  className="w-full bg-gray-300 text-gray-500 py-3 text-lg font-semibold cursor-not-allowed"
                >
                  準備中
                </Button>
              </CardContent>
            </Card>

            {/* 宿泊業カード */}
            <Card className="border-gray-200 hover:shadow-lg transition-shadow duration-300 relative overflow-hidden opacity-75">
              <Badge className="absolute top-4 right-4 bg-gray-500 text-white">近日公開予定</Badge>
              <CardContent className="p-8 text-center h-full flex flex-col">
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Building2 className="w-10 h-10 text-gray-500" />
                </div>
                <h3 className="text-2xl font-bold text-gray-600 mb-4">宿泊業</h3>
                <p className="text-gray-500 mb-8 flex-grow">ホテル、旅館、民宿などの宿泊施設業</p>
                <Button
                  disabled
                  className="w-full bg-gray-300 text-gray-500 py-3 text-lg font-semibold cursor-not-allowed"
                >
                  準備中
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Additional Info Section */}
          <div className="mt-16 text-center">
            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 max-w-3xl mx-auto shadow-lg">
              <h3 className="text-xl font-bold text-blue-900 mb-4">なぜ業種選択が必要なのか？</h3>
              <p className="text-blue-700 leading-relaxed">
                業種によって補助金申請で重要なポイントが異なります。Aidantでは、あなたの業種に特化した質問を用意することで、
                より精度の高い申請書を作成できます。飲食店の場合、設備投資や衛生管理、集客施策など、
                業界特有の要素を重点的に扱います。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-900 text-blue-100 py-12 px-4">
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
