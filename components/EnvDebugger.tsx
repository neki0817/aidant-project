"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { AlertCircle, CheckCircle, RefreshCw, Copy, Eye, EyeOff } from "lucide-react"

interface EnvDebugInfo {
  [key: string]: any
}

export default function EnvDebugger() {
  const [envInfo, setEnvInfo] = useState<EnvDebugInfo>({})
  const [showSensitive, setShowSensitive] = useState(false)
  const [copied, setCopied] = useState(false)

  const collectEnvInfo = () => {
    console.log("=== 環境変数完全デバッグ ===")

    // 全環境変数をログ出力
    console.log("全環境変数:", process.env)

    const info = {
      // 基本情報
      timestamp: new Date().toISOString(),
      nodeEnv: process.env.NODE_ENV,
      isBrowser: typeof window !== "undefined",
      isClient: typeof document !== "undefined",

      // Next.js環境変数
      nextPublicGoogleMapsKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY,
      nextPublicGoogleMapsKeyType: typeof process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY,
      nextPublicGoogleMapsKeyLength: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY?.length || 0,

      // React環境変数（フォールバック）
      reactAppGoogleMapsKey: process.env.REACT_APP_GOOGLE_MAPS_API_KEY,
      reactAppGoogleMapsKeyType: typeof process.env.REACT_APP_GOOGLE_MAPS_API_KEY,
      reactAppGoogleMapsKeyLength: process.env.REACT_APP_GOOGLE_MAPS_API_KEY?.length || 0,

      // 環境変数の存在確認
      hasNextPublicKey: !!process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY,
      hasReactAppKey: !!process.env.REACT_APP_GOOGLE_MAPS_API_KEY,

      // Google関連の全環境変数
      allGoogleEnvVars: Object.keys(process.env)
        .filter((key) => key.toLowerCase().includes("google") || key.toLowerCase().includes("maps"))
        .reduce(
          (acc, key) => {
            acc[key] = process.env[key]
            return acc
          },
          {} as Record<string, any>,
        ),

      // API関連の全環境変数
      allApiEnvVars: Object.keys(process.env)
        .filter((key) => key.toLowerCase().includes("api"))
        .reduce(
          (acc, key) => {
            acc[key] = process.env[key]
            return acc
          },
          {} as Record<string, any>,
        ),

      // NEXT_PUBLIC_ プレフィックスの全環境変数
      allNextPublicVars: Object.keys(process.env)
        .filter((key) => key.startsWith("NEXT_PUBLIC_"))
        .reduce(
          (acc, key) => {
            acc[key] = process.env[key]
            return acc
          },
          {} as Record<string, any>,
        ),

      // 全環境変数のキー一覧
      allEnvKeys: Object.keys(process.env),

      // 検証結果
      validation: {
        nextPublicKeyValid:
          process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY?.startsWith("AIza") &&
          process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY?.length >= 35,
        reactAppKeyValid:
          process.env.REACT_APP_GOOGLE_MAPS_API_KEY?.startsWith("AIza") &&
          process.env.REACT_APP_GOOGLE_MAPS_API_KEY?.length >= 35,
        isDefaultValue:
          process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY === "YOUR_API_KEY_HERE" ||
          process.env.REACT_APP_GOOGLE_MAPS_API_KEY === "YOUR_API_KEY_HERE",
      },
    }

    console.log("収集した環境変数情報:", info)
    console.log("===========================")

    setEnvInfo(info)
  }

  useEffect(() => {
    collectEnvInfo()
  }, [])

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(envInfo, null, 2))
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error("クリップボードへのコピーに失敗:", err)
    }
  }

  const maskSensitiveValue = (value: string | undefined) => {
    if (!value) return "未設定"
    if (!showSensitive && value.length > 10) {
      return `${value.substring(0, 6)}...${value.slice(-4)}`
    }
    return value
  }

  const getStatusBadge = (isValid: boolean, hasValue: boolean) => {
    if (!hasValue) return <Badge variant="destructive">未設定</Badge>
    if (isValid) return <Badge variant="default">有効</Badge>
    return <Badge variant="secondary">無効</Badge>
  }

  return (
    <div className="space-y-4">
      <Card className="border-blue-200">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span className="flex items-center">
              <AlertCircle className="w-5 h-5 mr-2" />
              環境変数完全デバッグ
            </span>
            <div className="flex space-x-2">
              <Button variant="outline" size="sm" onClick={() => setShowSensitive(!showSensitive)}>
                {showSensitive ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </Button>
              <Button variant="outline" size="sm" onClick={collectEnvInfo}>
                <RefreshCw className="w-4 h-4 mr-1" />
                更新
              </Button>
              <Button variant="outline" size="sm" onClick={copyToClipboard}>
                <Copy className="w-4 h-4 mr-1" />
                {copied ? "コピー済み" : "コピー"}
              </Button>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* 基本情報 */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <span className="text-sm font-medium">環境:</span>
              <Badge variant="outline" className="ml-2">
                {envInfo.nodeEnv}
              </Badge>
            </div>
            <div>
              <span className="text-sm font-medium">ブラウザ:</span>
              <Badge variant={envInfo.isBrowser ? "default" : "secondary"} className="ml-2">
                {envInfo.isBrowser ? "Yes" : "No"}
              </Badge>
            </div>
            <div>
              <span className="text-sm font-medium">クライアント:</span>
              <Badge variant={envInfo.isClient ? "default" : "secondary"} className="ml-2">
                {envInfo.isClient ? "Yes" : "No"}
              </Badge>
            </div>
            <div>
              <span className="text-sm font-medium">更新時刻:</span>
              <span className="text-xs ml-2">{new Date(envInfo.timestamp).toLocaleTimeString()}</span>
            </div>
          </div>

          {/* メイン環境変数 */}
          <div className="space-y-3">
            <h4 className="font-medium">Google Maps API キー</h4>

            <div className="bg-gray-50 p-3 rounded-lg space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">NEXT_PUBLIC_GOOGLE_MAPS_API_KEY:</span>
                {getStatusBadge(envInfo.validation?.nextPublicKeyValid, envInfo.hasNextPublicKey)}
              </div>
              <div className="text-xs font-mono bg-white p-2 rounded border">
                {maskSensitiveValue(envInfo.nextPublicGoogleMapsKey)}
              </div>
              <div className="text-xs text-gray-600">
                長さ: {envInfo.nextPublicGoogleMapsKeyLength}文字 | 型: {envInfo.nextPublicGoogleMapsKeyType}
              </div>
            </div>

            <div className="bg-gray-50 p-3 rounded-lg space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">REACT_APP_GOOGLE_MAPS_API_KEY:</span>
                {getStatusBadge(envInfo.validation?.reactAppKeyValid, envInfo.hasReactAppKey)}
              </div>
              <div className="text-xs font-mono bg-white p-2 rounded border">
                {maskSensitiveValue(envInfo.reactAppGoogleMapsKey)}
              </div>
              <div className="text-xs text-gray-600">
                長さ: {envInfo.reactAppGoogleMapsKeyLength}文字 | 型: {envInfo.reactAppGoogleMapsKeyType}
              </div>
            </div>
          </div>

          {/* 検証結果 */}
          <div className="space-y-2">
            <h4 className="font-medium">検証結果</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
              <div className="flex items-center">
                {envInfo.validation?.nextPublicKeyValid ? (
                  <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                ) : (
                  <AlertCircle className="w-4 h-4 text-red-600 mr-2" />
                )}
                <span className="text-sm">Next.js キー有効</span>
              </div>
              <div className="flex items-center">
                {envInfo.validation?.reactAppKeyValid ? (
                  <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                ) : (
                  <AlertCircle className="w-4 h-4 text-red-600 mr-2" />
                )}
                <span className="text-sm">React キー有効</span>
              </div>
              <div className="flex items-center">
                {!envInfo.validation?.isDefaultValue ? (
                  <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                ) : (
                  <AlertCircle className="w-4 h-4 text-red-600 mr-2" />
                )}
                <span className="text-sm">実際の値設定済み</span>
              </div>
            </div>
          </div>

          {/* 詳細情報（折りたたみ可能） */}
          <details className="space-y-2">
            <summary className="cursor-pointer font-medium">詳細情報を表示</summary>
            <div className="bg-gray-50 p-3 rounded-lg">
              <h5 className="font-medium mb-2">NEXT_PUBLIC_ 環境変数一覧:</h5>
              <pre className="text-xs bg-white p-2 rounded border overflow-auto max-h-32">
                {JSON.stringify(envInfo.allNextPublicVars, null, 2)}
              </pre>
            </div>
            <div className="bg-gray-50 p-3 rounded-lg">
              <h5 className="font-medium mb-2">Google/Maps関連環境変数:</h5>
              <pre className="text-xs bg-white p-2 rounded border overflow-auto max-h-32">
                {JSON.stringify(envInfo.allGoogleEnvVars, null, 2)}
              </pre>
            </div>
            <div className="bg-gray-50 p-3 rounded-lg">
              <h5 className="font-medium mb-2">全環境変数キー ({envInfo.allEnvKeys?.length}個):</h5>
              <div className="text-xs bg-white p-2 rounded border max-h-32 overflow-auto">
                {envInfo.allEnvKeys?.join(", ")}
              </div>
            </div>
          </details>
        </CardContent>
      </Card>
    </div>
  )
}
