import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle, Clock, Shield, Zap, ArrowRight, FileText, Star } from "lucide-react"
import Link from "next/link"

export default function AidantLanding() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-blue-100 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-blue-900">Aidant</span>
          </div>
          <nav className="hidden md:flex space-x-6">
            <Link href="#features" className="text-blue-700 hover:text-blue-900 transition-colors">
              特徴
            </Link>
            <Link href="#pricing" className="text-blue-700 hover:text-blue-900 transition-colors">
              料金
            </Link>
            <Link href="#faq" className="text-blue-700 hover:text-blue-900 transition-colors">
              FAQ
            </Link>
          </nav>
          <Link href="/industry-selection">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">今すぐ始める</Button>
          </Link>
        </div>
      </header>

      {/* Hero Section with Background Image */}
      <section className="relative py-20 px-4 overflow-hidden min-h-[85vh] flex items-center">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/woman-background.png"
            alt="リラックスしてAIを使用している女性事業主"
            className="w-full h-full object-cover opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-900/20 to-blue-900/60"></div>
        </div>

        <div className="container mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Empty space to show the woman */}
            <div className="hidden lg:block">
              {/* This space intentionally left empty to showcase the background image */}
            </div>

            {/* Right Column - Text Content */}
            <div className="text-left lg:text-left mt-8 lg:mt-16">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-8 leading-tight drop-shadow-lg">
                補助金申請書を
                <br />
                <span className="text-yellow-300">AIでかんたん自動作成</span>
              </h1>

              <p className="text-base md:text-lg text-blue-100 mb-8 leading-relaxed drop-shadow-md max-w-2xl">
                小規模事業者持続化補助金の申請書ドラフトを、AIのサポートで短時間で完成。
                <br />
                専門知識不要、制度に準拠したドラフトを作成できます。
              </p>

              <div className="flex flex-col sm:flex-row gap-6 items-start mb-8">
                <Link href="/industry-selection">
                  <Button
                    size="lg"
                    className="bg-yellow-500 hover:bg-yellow-600 text-blue-900 px-10 py-5 text-xl font-bold shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-105"
                  >
                    今すぐ始める
                    <ArrowRight className="ml-3 w-6 h-6" />
                  </Button>
                </Link>
                <div className="flex items-center text-blue-100 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                  <CheckCircle className="w-5 h-5 mr-2 text-green-400" />
                  <span className="font-medium">登録不要・有料プランあり</span>
                </div>
              </div>

              {/* Floating Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl">
                <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-yellow-300 mb-1">短時間</div>
                  <div className="text-sm text-blue-100">20-30分で完成</div>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-yellow-300 mb-1">完全無料</div>
                  <div className="text-sm text-blue-100">作成・プレビュー無料</div>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-yellow-300 mb-1">
                    <span className="line-through opacity-60 text-blue-200">2,980円</span>
                    <span className="ml-2 text-green-300">無料</span>
                  </div>
                  <div className="text-sm text-blue-100">ダウンロード時のみ</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sample Preview Section */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">📄 生成される申請書サンプル</h2>
            <p className="text-lg text-blue-700">AIが作成する申請書ドラフトの一例をご覧ください</p>
          </div>

          <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
            <CardContent className="p-8">
              <h3 className="text-xl font-bold mb-4 text-blue-900">事業概要（サンプル）</h3>
              <div className="bg-white p-6 rounded-lg shadow-sm border border-blue-100">
                <p className="text-gray-700 leading-relaxed">
                  当店は2023年に開業した「レストランSample」です。 代表者は都内レストランで修業を積み、
                  地域のお客様に気軽に本格料理を楽しんでいただける店舗を目指しています。
                  ランチは手頃なコース料理、ディナーは特別なフルコースを提供し、 主要顧客層は会社員やカップルです。
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="py-16 px-4 bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">📌 ご利用の流れ</h2>
            <p className="text-lg text-blue-700">たった3ステップで申請書ドラフトが完成</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-white/80 backdrop-blur-sm border-blue-100 hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-blue-600">1</span>
                </div>
                <h3 className="text-xl font-bold text-blue-900 mb-2">事業情報を入力</h3>
                <p className="text-blue-700">簡単な質問に答えるだけで、あなたの事業情報を収集します</p>
              </CardContent>
            </Card>

            <Card className="bg-white/80 backdrop-blur-sm border-blue-100 hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-green-600">2</span>
                </div>
                <h3 className="text-xl font-bold text-blue-900 mb-2">AIがドラフトを自動生成</h3>
                <p className="text-blue-700">最新のAI技術で、制度に準拠した申請書ドラフトを作成</p>
              </CardContent>
            </Card>

            <Card className="bg-white/80 backdrop-blur-sm border-blue-100 hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-purple-600">3</span>
                </div>
                <h3 className="text-xl font-bold text-blue-900 mb-2">Word形式で出力</h3>
                <p className="text-blue-700">完成したドラフトを商工会議所に持ち込んで最終確認</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-blue-900 mb-12">従来の方法との比較</h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="bg-gray-50 border-gray-200">
              <CardContent className="p-6">
                <div className="mb-4">
                  <img
                    src="/images/traditional-method.png"
                    alt="書類の山に囲まれて苦労している事業主"
                    className="w-full h-48 object-cover rounded-lg"
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-4">従来の方法</h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-red-500 rounded-full mr-3"></span>
                    時間がかかる（数日〜数週間）
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-red-500 rounded-full mr-3"></span>
                    専門知識が必要
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-red-500 rounded-full mr-3"></span>
                    費用：専門家依頼 5〜15万円
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-green-50 border-green-200">
              <CardContent className="p-6">
                <div className="mb-4">
                  <img
                    src="/images/aidant-method.png"
                    alt="AIを使って効率的に作業している笑顔の事業主"
                    className="w-full h-48 object-cover rounded-lg"
                  />
                </div>
                <h3 className="text-xl font-bold text-green-800 mb-4">Aidant</h3>
                <ul className="space-y-2 text-green-700">
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-600 mr-3" />
                    AIが短時間で生成
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-600 mr-3" />
                    専門知識不要
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-600 mr-3" />
                    費用：作成無料・ダウンロード時 2,980円
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="container mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-blue-900 mb-12">Aidantの特徴</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="bg-white/80 backdrop-blur-sm border-blue-100 hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Star className="w-8 h-8 text-yellow-600" />
                </div>
                <h3 className="text-xl font-bold text-blue-900 mb-2">完全無料体験</h3>
                <p className="text-blue-700">申請書の作成・プレビューまで完全無料でご利用いただけます</p>
              </CardContent>
            </Card>

            <Card className="bg-white/80 backdrop-blur-sm border-blue-100 hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-blue-900 mb-2">短時間で完成</h3>
                <p className="text-blue-700">簡単な質問に答えるだけで、申請書が自動生成されます</p>
              </CardContent>
            </Card>

            <Card className="bg-white/80 backdrop-blur-sm border-blue-100 hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-indigo-600" />
                </div>
                <h3 className="text-xl font-bold text-blue-900 mb-2">制度完全準拠</h3>
                <p className="text-blue-700">最新の制度要件に完全準拠した申請書を作成します</p>
              </CardContent>
            </Card>

            <Card className="bg-white/80 backdrop-blur-sm border-blue-100 hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="text-xl font-bold text-blue-900 mb-2">AI自動生成</h3>
                <p className="text-blue-700">最新のAI技術で、高品質な申請書を自動作成します</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-4 bg-white">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">💰 利用料金</h2>
            <p className="text-lg text-blue-700">作成は完全無料・ダウンロード時のみ課金</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Free Tier */}
            <Card className="border-green-200 bg-gradient-to-br from-green-50 to-emerald-50">
              <CardContent className="p-8 text-center">
                <div className="mb-6">
                  <div className="text-4xl font-bold text-green-600 mb-2">無料</div>
                  <p className="text-green-700">事業計画書の作成・プレビュー</p>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-sm border border-green-100 mb-6">
                  <h4 className="font-bold text-green-900 mb-3">無料で利用できる機能</h4>
                  <ul className="text-left space-y-2">
                    <li className="flex items-center">
                      <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                      <span className="text-gray-700">AI による申請書ドラフト自動生成</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                      <span className="text-gray-700">完成した申請書のプレビュー表示</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                      <span className="text-gray-700">内容の編集・修正</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                      <span className="text-gray-700">制度準拠チェック機能</span>
                    </li>
                  </ul>
                </div>

                <p className="text-sm text-green-600 font-medium">完成した申請書を確認してから購入を決められます</p>
              </CardContent>
            </Card>

            {/* Paid Tier */}
            <Card className="border-blue-200 bg-gradient-to-br from-blue-50 to-indigo-50">
              <CardContent className="p-8 text-center">
                <div className="mb-6">
                  <div className="text-4xl font-bold text-blue-900 mb-2">
                    <span className="line-through opacity-60 text-gray-500">2,980円</span>
                    <span className="ml-2 text-green-600">無料</span>
                  </div>
                  <p className="text-blue-700">ダウンロード時のみ課金</p>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-sm border border-blue-100 mb-6">
                  <h4 className="font-bold text-blue-900 mb-3">ダウンロード機能</h4>
                  <ul className="text-left space-y-2">
                    <li className="flex items-center">
                      <CheckCircle className="w-4 h-4 text-blue-600 mr-2" />
                      <span className="text-gray-700">Word形式でのダウンロード</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-4 h-4 text-blue-600 mr-2" />
                      <span className="text-gray-700">PDF形式でのダウンロード</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-4 h-4 text-blue-600 mr-2" />
                      <span className="text-gray-700">商工会議所持ち込み可能レベル</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-4 h-4 text-blue-600 mr-2" />
                      <span className="text-gray-700">印刷最適化フォーマット</span>
                    </li>
                  </ul>
                </div>

                <p className="text-sm text-gray-600">※満足いただけない場合は購入する必要はありません</p>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-8">
            <p className="text-sm text-gray-600">
              ※本システムはドラフト作成までです。採択を保証するものではありません。
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 px-4 bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">❓ よくある質問</h2>
            <p className="text-lg text-blue-700">お客様からよくいただく質問にお答えします</p>
          </div>

          <div className="space-y-6">
            <Card className="bg-white/80 backdrop-blur-sm border-blue-100">
              <CardContent className="p-6">
                <h4 className="font-bold text-blue-900 mb-2">Q. 商工会議所にそのまま提出できますか？</h4>
                <p className="text-gray-700">
                  A.
                  はい、商工会・商工会議所に持ち込んでいただけます。本システムで作成したドラフトを商工会・商工会議所の担当者と一緒に最終確認していただき、申請書として完成させてください。ただし、採択を保証するものではありません。
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white/80 backdrop-blur-sm border-blue-100">
              <CardContent className="p-6">
                <h4 className="font-bold text-blue-900 mb-2">Q. 無料体験はどこまで可能ですか？</h4>
                <p className="text-gray-700">
                  A. 申請書の作成・プレビューまで完全無料でご利用いただけます。
                  AIが作成した申請書の全内容をご確認いただき、満足いただけた場合のみダウンロード（有料）をお選びいただけます。
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white/80 backdrop-blur-sm border-blue-100">
              <CardContent className="p-6">
                <h4 className="font-bold text-blue-900 mb-2">Q. どの業種に対応していますか？</h4>
                <p className="text-gray-700">
                  A. 現在は飲食店に特化しています。今後、美容室・サロン、宿泊業などにも対応予定です。
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white/80 backdrop-blur-sm border-blue-100">
              <CardContent className="p-6">
                <h4 className="font-bold text-blue-900 mb-2">Q. 作成にはどのくらい時間がかかりますか？</h4>
                <p className="text-gray-700">
                  A. 質問への回答時間を含めて約20-30分程度で完成します。 従来の方法と比べて大幅な時間短縮が可能です。
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white/80 backdrop-blur-sm border-blue-100">
              <CardContent className="p-6">
                <h4 className="font-bold text-blue-900 mb-2">Q. いつ料金が発生しますか？</h4>
                <p className="text-gray-700">
                  A.
                  申請書の作成・プレビューは完全無料です。料金が発生するのは、完成した申請書をWord/PDF形式でダウンロードする時のみです。
                  内容を確認してから購入を決められるので安心です。
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-blue-600 to-indigo-700">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">今すぐ補助金申請を始めませんか？</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Aidantなら、面倒な申請書作成が短時間で完了。まずは無料体験から始められます。
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/industry-selection">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-4 text-lg font-bold">
                今すぐ始める
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <div className="flex items-center text-blue-100">
              <CheckCircle className="w-5 h-5 mr-2" />
              <span>登録不要・無料体験・短時間で完成</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-900 text-blue-100 py-12 px-4">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <FileText className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">Aidant</span>
            </div>
            <div className="text-center md:text-right">
              <p className="text-sm">© 2025 Aidant 補助金申請サポートシステム</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
