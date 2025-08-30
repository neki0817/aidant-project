"use client"

import EnvDebugger from "@/components/EnvDebugger"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertTriangle } from "lucide-react"

export default function DebugEnvPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-blue-900 mb-4">環境変数デバッグページ</h1>
          <p className="text-lg text-blue-700">環境変数の設定状態を詳細に確認できます</p>
        </div>

        <div className="space-y-6">
          {/* 警告メッセージ */}
          <Card className="border-yellow-200 bg-yellow-50">
            <CardContent className="pt-4">
              <div className="flex items-start text-yellow-800">
                <AlertTriangle className="w-5 h-5 mr-2 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium">注意事項</p>
                  <p className="text-sm mt-1">
                    このページは開発・デバッグ用です。本番環境では機密情報が表示される可能性があるため、
                    適切なアクセス制御を行ってください。
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 環境変数デバッガー */}
          <EnvDebugger />

          {/* 解決方法ガイド */}
          <Card className="border-blue-200">
            <CardHeader>
              <CardTitle>問題解決ガイド</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <h4 className="font-medium">1. 環境変数が未設定の場合</h4>
                <div className="bg-gray-50 p-3 rounded-lg text-sm">
                  <ol className="list-decimal list-inside space-y-1">
                    <li>
                      プロジェクトルートに <code className="bg-gray-200 px-1 rounded">.env.local</code> ファイルを作成
                    </li>
                    <li>
                      <code className="bg-gray-200 px-1 rounded">
                        NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_actual_api_key
                      </code>{" "}
                      を追加
                    </li>
                    <li>
                      開発サーバーを再起動: <code className="bg-gray-200 px-1 rounded">npm run dev</code>
                    </li>
                  </ol>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="font-medium">2. デフォルト値が表示される場合</h4>
                <div className="bg-gray-50 p-3 rounded-lg text-sm">
                  <ul className="list-disc list-inside space-y-1">
                    <li>
                      <code className="bg-gray-200 px-1 rounded">.env.local</code> ファイルの内容を確認
                    </li>
                    <li>
                      APIキーが <code className="bg-gray-200 px-1 rounded">YOUR_API_KEY_HERE</code> になっていないか確認
                    </li>
                    <li>実際のGoogle Maps APIキーに置き換える</li>
                  </ul>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="font-medium">3. APIキーの形式が無効な場合</h4>
                <div className="bg-gray-50 p-3 rounded-lg text-sm">
                  <ul className="list-disc list-inside space-y-1">
                    <li>
                      APIキーは <code className="bg-gray-200 px-1 rounded">AIza</code> で始まる必要があります
                    </li>
                    <li>通常39文字の長さです</li>
                    <li>Google Cloud ConsoleでAPIキーを再確認してください</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
