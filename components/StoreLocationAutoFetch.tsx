"use client"

import type React from "react"
import { useState, useEffect, useRef, useCallback } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, AlertCircle, CheckCircle, Edit3, Bug, Play, Square, Loader2 } from "lucide-react"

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

interface PlacePrediction {
  description: string
  place_id: string
  structured_formatting: {
    main_text: string
    secondary_text: string
  }
}

interface StoreLocationAutoFetchProps {
  onLocationChange: (data: LocationData | null) => void
  initialValue?: string
  className?: string
}

interface DebugStep {
  id: number
  timestamp: string
  action: string
  status: "success" | "error" | "warning"
  details?: any
}

// Google Maps APIの型定義
declare global {
  interface Window {
    google: any
    initGoogleMaps: () => void
  }
}

// モック候補データ
const MOCK_PREDICTIONS: { [key: string]: PlacePrediction[] } = {
  東京都: [
    {
      description: "東京都",
      place_id: "mock_tokyo",
      structured_formatting: {
        main_text: "東京都",
        secondary_text: "日本",
      },
    },
    {
      description: "東京都渋谷区",
      place_id: "mock_shibuya",
      structured_formatting: {
        main_text: "東京都渋谷区",
        secondary_text: "東京都, 日本",
      },
    },
    {
      description: "東京都新宿区",
      place_id: "mock_shinjuku",
      structured_formatting: {
        main_text: "東京都新宿区",
        secondary_text: "東京都, 日本",
      },
    },
  ],
  東京都渋: [
    {
      description: "東京都渋谷区",
      place_id: "mock_shibuya",
      structured_formatting: {
        main_text: "東京都渋谷区",
        secondary_text: "東京都, 日本",
      },
    },
    {
      description: "東京都渋谷区渋谷",
      place_id: "mock_shibuya_shibuya",
      structured_formatting: {
        main_text: "東京都渋谷区渋谷",
        secondary_text: "東京都, 日本",
      },
    },
  ],
  東京都渋谷: [
    {
      description: "東京都渋谷区",
      place_id: "mock_shibuya",
      structured_formatting: {
        main_text: "東京都渋谷区",
        secondary_text: "東京都, 日本",
      },
    },
    {
      description: "東京都渋谷区渋谷",
      place_id: "mock_shibuya_shibuya",
      structured_formatting: {
        main_text: "東京都渋谷区渋谷",
        secondary_text: "東京都, 日本",
      },
    },
    {
      description: "東京都渋谷区道玄坂",
      place_id: "mock_dogenzaka",
      structured_formatting: {
        main_text: "東京都渋谷区道玄坂",
        secondary_text: "東京都, 日本",
      },
    },
    {
      description: "東京都渋谷区恵比寿",
      place_id: "mock_ebisu",
      structured_formatting: {
        main_text: "東京都渋谷区恵比寿",
        secondary_text: "東京都, 日本",
      },
    },
  ],
  東京都渋谷区: [
    {
      description: "東京都渋谷区",
      place_id: "mock_shibuya",
      structured_formatting: {
        main_text: "東京都渋谷区",
        secondary_text: "東京都, 日本",
      },
    },
    {
      description: "東京都渋谷区渋谷",
      place_id: "mock_shibuya_shibuya",
      structured_formatting: {
        main_text: "東京都渋谷区渋谷",
        secondary_text: "東京都, 日本",
      },
    },
    {
      description: "東京都渋谷区道玄坂",
      place_id: "mock_dogenzaka",
      structured_formatting: {
        main_text: "東京都渋谷区道玄坂",
        secondary_text: "東京都, 日本",
      },
    },
    {
      description: "東京都渋谷区恵比寿",
      place_id: "mock_ebisu",
      structured_formatting: {
        main_text: "東京都渋谷区恵比寿",
        secondary_text: "東京都, 日本",
      },
    },
    {
      description: "東京都渋谷区原宿",
      place_id: "mock_harajuku",
      structured_formatting: {
        main_text: "東京都渋谷区原宿",
        secondary_text: "東京都, 日本",
      },
    },
  ],
  大阪: [
    {
      description: "大阪府",
      place_id: "mock_osaka",
      structured_formatting: {
        main_text: "大阪府",
        secondary_text: "日本",
      },
    },
    {
      description: "大阪府大阪市",
      place_id: "mock_osaka_city",
      structured_formatting: {
        main_text: "大阪府大阪市",
        secondary_text: "大阪府, 日本",
      },
    },
  ],
  大阪府: [
    {
      description: "大阪府大阪市北区",
      place_id: "mock_osaka_kita",
      structured_formatting: {
        main_text: "大阪府大阪市北区",
        secondary_text: "大阪府, 日本",
      },
    },
    {
      description: "大阪府大阪市中央区",
      place_id: "mock_osaka_chuo",
      structured_formatting: {
        main_text: "大阪府大阪市中央区",
        secondary_text: "大阪府, 日本",
      },
    },
  ],
  // 神奈川県
  神奈川: [
    {
      description: "神奈川県",
      place_id: "mock_kanagawa",
      structured_formatting: {
        main_text: "神奈川県",
        secondary_text: "日本",
      },
    },
    {
      description: "神奈川県横浜市",
      place_id: "mock_yokohama",
      structured_formatting: {
        main_text: "神奈川県横浜市",
        secondary_text: "神奈川県, 日本",
      },
    },
  ],

  // 愛知県
  愛知: [
    {
      description: "愛知県",
      place_id: "mock_aichi",
      structured_formatting: {
        main_text: "愛知県",
        secondary_text: "日本",
      },
    },
    {
      description: "愛知県名古屋市",
      place_id: "mock_nagoya",
      structured_formatting: {
        main_text: "愛知県名古屋市",
        secondary_text: "愛知県, 日本",
      },
    },
  ],

  // 福岡県
  福岡: [
    {
      description: "福岡県",
      place_id: "mock_fukuoka",
      structured_formatting: {
        main_text: "福岡県",
        secondary_text: "日本",
      },
    },
    {
      description: "福岡県福岡市",
      place_id: "mock_fukuoka_city",
      structured_formatting: {
        main_text: "福岡県福岡市",
        secondary_text: "福岡県, 日本",
      },
    },
  ],
}

const StoreLocationAutoFetch: React.FC<StoreLocationAutoFetchProps> = ({
  onLocationChange,
  initialValue = "",
  className = "",
}) => {
  // 基本state
  const [inputValue, setInputValue] = useState(initialValue)
  const [locationData, setLocationData] = useState<LocationData | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)

  // Autocomplete関連state
  const [predictions, setPredictions] = useState<PlacePrediction[]>([])
  const [showPredictions, setShowPredictions] = useState(false)
  const [isAutocompleteEnabled, setIsAutocompleteEnabled] = useState(false)
  const [isGoogleMapsLoaded, setIsGoogleMapsLoaded] = useState(false)
  const [useMockData, setUseMockData] = useState(false)

  // デバッグ用state
  const [debugSteps, setDebugSteps] = useState<DebugStep[]>([])
  const [currentStep, setCurrentStep] = useState<string>("基本入力モード")
  const [apiKeyStatus, setApiKeyStatus] = useState<"checking" | "valid" | "invalid" | "missing">("checking")

  // Refs
  const inputRef = useRef<HTMLInputElement>(null)
  const autocompleteServiceRef = useRef<any>(null)
  const placesServiceRef = useRef<any>(null)
  const stepCounterRef = useRef(0)
  const debounceTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  // デバッグステップを追加
  const addDebugStep = useCallback(
    (action: string, status: "success" | "error" | "warning" = "success", details?: any) => {
      const step: DebugStep = {
        id: ++stepCounterRef.current,
        timestamp: new Date().toLocaleTimeString(),
        action,
        status,
        details,
      }

      console.log(`[Debug ${step.id}] ${step.timestamp}: ${action}`, details || "")

      setDebugSteps((prev) => [...prev.slice(-9), step]) // 最大10件
      setCurrentStep(action)
    },
    [],
  )

  // APIキー取得
  const getApiKey = useCallback(() => {
    const nextPublicKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY
    const reactAppKey = process.env.REACT_APP_GOOGLE_MAPS_API_KEY
    return (nextPublicKey || reactAppKey)?.trim()
  }, [])

  // APIキー検証（強化版）
  const validateApiKey = useCallback(() => {
    const apiKey = getApiKey()

    addDebugStep("APIキー検証開始", "success", {
      hasNextPublic: !!process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY,
      hasReactApp: !!process.env.REACT_APP_GOOGLE_MAPS_API_KEY,
      finalKey: apiKey ? `${apiKey.substring(0, 6)}...` : "なし",
    })

    if (!apiKey) {
      setApiKeyStatus("missing")
      addDebugStep("APIキー未設定", "error")
      return false
    }

    if (apiKey === "YOUR_API_KEY_HERE" || apiKey === "your_actual_api_key") {
      setApiKeyStatus("invalid")
      addDebugStep("デフォルトAPIキー検出", "error", { key: apiKey })
      return false
    }

    if (apiKey.length < 30) {
      setApiKeyStatus("invalid")
      addDebugStep("APIキー長さ不足", "error", { length: apiKey.length })
      return false
    }

    if (!apiKey.startsWith("AIza")) {
      setApiKeyStatus("invalid")
      addDebugStep("APIキー形式エラー", "error", { prefix: apiKey.substring(0, 4) })
      return false
    }

    setApiKeyStatus("valid")
    addDebugStep("APIキー検証成功", "success", {
      length: apiKey.length,
      prefix: apiKey.substring(0, 6),
    })
    return true
  }, [getApiKey, addDebugStep])

  // モック候補取得
  const fetchMockPredictions = useCallback(
    (input: string) => {
      addDebugStep(`モック候補取得開始: "${input}"`, "success")

      // 入力に最も近いキーを検索
      const matchingKey = Object.keys(MOCK_PREDICTIONS).find((key) => input.startsWith(key))

      if (matchingKey && MOCK_PREDICTIONS[matchingKey]) {
        const mockPredictions = MOCK_PREDICTIONS[matchingKey]
        setPredictions(mockPredictions)
        setShowPredictions(true)
        addDebugStep(`モック候補表示: ${mockPredictions.length}件`, "success", {
          key: matchingKey,
          predictions: mockPredictions.map((p) => p.description),
        })
      } else {
        setPredictions([])
        setShowPredictions(false)
        addDebugStep(`モック候補なし: "${input}"`, "warning")
      }
    },
    [addDebugStep],
  )

  // Google Maps スクリプト読み込み
  const loadGoogleMapsScript = useCallback(() => {
    return new Promise<void>((resolve, reject) => {
      try {
        addDebugStep("Google Maps スクリプト読み込み開始")

        // 既存チェック
        if (window.google?.maps?.places) {
          addDebugStep("Google Maps 既に読み込み済み", "success")
          setIsGoogleMapsLoaded(true)
          resolve()
          return
        }

        const apiKey = getApiKey()
        if (!apiKey) {
          const error = new Error("APIキーが取得できません")
          addDebugStep("APIキー取得失敗", "error", { apiKey: "未設定" })
          reject(error)
          return
        }

        addDebugStep("APIキー確認完了", "success", {
          keyLength: apiKey.length,
          keyPrefix: apiKey.substring(0, 6) + "...",
          keyValid: apiKey.startsWith("AIza"),
        })

        // グローバルコールバック設定
        window.initGoogleMaps = () => {
          addDebugStep("Google Maps 初期化コールバック実行", "success")

          // Places APIの利用可能性を確認
          if (window.google?.maps?.places?.AutocompleteService) {
            addDebugStep("Places API利用可能確認", "success")
            setIsGoogleMapsLoaded(true)
            resolve()
          } else {
            const error = new Error("Places APIが利用できません")
            addDebugStep("Places API利用不可", "error")
            reject(error)
          }
        }

        // スクリプト作成
        const script = document.createElement("script")
        const scriptUrl = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places&callback=initGoogleMaps&language=ja&region=JP`

        addDebugStep("スクリプトURL生成", "success", {
          url: scriptUrl.replace(apiKey, "***API_KEY***"),
        })

        script.src = scriptUrl
        script.async = true
        script.defer = true

        script.onerror = (error) => {
          addDebugStep("スクリプト読み込みエラー", "error", {
            error: error,
            url: scriptUrl.replace(apiKey, "***API_KEY***"),
          })
          reject(error)
        }

        script.onload = () => {
          addDebugStep("スクリプト読み込み完了", "success")
        }

        document.head.appendChild(script)
        addDebugStep("スクリプトタグ追加完了", "success")

        // 10秒でタイムアウト
        setTimeout(() => {
          if (!window.google?.maps?.places) {
            addDebugStep("Google Maps読み込みタイムアウト", "error")
            setUseMockData(true)
            addDebugStep("モックデータモードに切り替え", "warning")
            resolve() // モックデータで続行
          }
        }, 10000)
      } catch (error) {
        addDebugStep("スクリプト読み込み処理エラー", "error", error)
        reject(error)
      }
    })
  }, [getApiKey, addDebugStep])

  // AutocompleteService初期化
  const initializeAutocompleteService = useCallback(() => {
    try {
      if (!window.google?.maps?.places) {
        addDebugStep("Google Maps Places APIが利用できません", "error")
        setUseMockData(true)
        addDebugStep("モックデータモードに切り替え", "warning")
        return true // モックデータで続行
      }

      if (!autocompleteServiceRef.current) {
        autocompleteServiceRef.current = new window.google.maps.places.AutocompleteService()
        addDebugStep("AutocompleteService初期化完了", "success")
      }

      if (!placesServiceRef.current) {
        const mapDiv = document.createElement("div")
        const map = new window.google.maps.Map(mapDiv, {
          center: { lat: 35.6762, lng: 139.6503 },
          zoom: 15,
        })
        placesServiceRef.current = new window.google.maps.places.PlacesService(map)
        addDebugStep("PlacesService初期化完了", "success")
      }

      return true
    } catch (error) {
      addDebugStep("AutocompleteService初期化エラー", "error", error)
      setUseMockData(true)
      addDebugStep("モックデータモードに切り替え", "warning")
      return true // モックデータで続行
    }
  }, [addDebugStep])

  // 候補取得（Google API + モック対応）
  const fetchPredictions = useCallback(
    async (input: string) => {
      try {
        if (input.length < 3) {
          setPredictions([])
          setShowPredictions(false)
          return
        }

        setIsProcessing(true)
        addDebugStep(`候補取得開始: "${input}"`, "success")

        // モックデータモードの場合
        if (useMockData || !autocompleteServiceRef.current) {
          addDebugStep("モックデータで候補取得", "success")
          setTimeout(() => {
            fetchMockPredictions(input)
            setIsProcessing(false)
          }, 500) // リアルなレスポンス時間をシミュレート
          return
        }

        const request = {
          input: input,
          componentRestrictions: { country: "jp" },
          types: ["establishment", "geocode"],
          language: "ja",
        }

        // より詳細なデバッグ情報を追加
        addDebugStep(`Google API呼び出し設定`, "success", {
          input: request.input,
          country: request.componentRestrictions.country,
          types: request.types,
          language: request.language,
        })

        // タイムアウト設定
        const timeoutId = setTimeout(() => {
          addDebugStep("Google API タイムアウト", "error")
          setUseMockData(true)
          fetchMockPredictions(input)
          setIsProcessing(false)
        }, 5000)

        autocompleteServiceRef.current.getPlacePredictions(
          request,
          (predictions: PlacePrediction[] | null, status: any) => {
            clearTimeout(timeoutId)

            try {
              // より詳細なステータス情報をログ出力
              addDebugStep(`Google API応答受信`, "success", {
                status: status,
                predictionsCount: predictions?.length || 0,
                rawStatus: status,
                hasData: !!predictions,
              })

              console.log("=== Google Places API 詳細ログ ===")
              console.log("Status:", status)
              console.log("Predictions:", predictions)
              console.log("Request:", request)
              console.log("================================")

              if (status === "OK" && predictions && predictions.length > 0) {
                setPredictions(predictions.slice(0, 5)) // 最大5件
                setShowPredictions(true)
                addDebugStep(`Google API候補表示成功: ${predictions.length}件`, "success", {
                  predictions: predictions.map((p) => ({
                    description: p.description,
                    place_id: p.place_id,
                  })),
                })
              } else if (status === "ZERO_RESULTS") {
                setPredictions([])
                setShowPredictions(false)
                addDebugStep(`Google API候補なし: ZERO_RESULTS`, "warning", { input })
              } else {
                // エラーの場合はモックデータにフォールバック
                addDebugStep(`Google APIエラー: ${status}`, "error", { status })
                addDebugStep("モックデータにフォールバック", "warning")
                setUseMockData(true)
                fetchMockPredictions(input)
              }
            } catch (error) {
              addDebugStep("Google API候補処理エラー", "error", error)
              addDebugStep("モックデータにフォールバック", "warning")
              setUseMockData(true)
              fetchMockPredictions(input)
            } finally {
              setIsProcessing(false)
            }
          },
        )
      } catch (error) {
        addDebugStep("候補取得エラー", "error", error)
        addDebugStep("モックデータにフォールバック", "warning")
        setUseMockData(true)
        fetchMockPredictions(input)
        setIsProcessing(false)
      }
    },
    [addDebugStep, useMockData, fetchMockPredictions],
  )

  // 入力変更処理（デバウンス付き）
  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value
      setInputValue(value)
      addDebugStep(`入力変更: "${value}" (${value.length}文字)`, "success")

      // エラーをクリア
      if (error) {
        setError(null)
      }

      // locationDataをクリア
      if (locationData) {
        setLocationData(null)
        onLocationChange(null)
      }

      // 既存のタイムアウトをクリア
      if (debounceTimeoutRef.current) {
        clearTimeout(debounceTimeoutRef.current)
      }

      // Autocompleteが有効で3文字以上の場合のみ候補取得
      if (isAutocompleteEnabled && value.length >= 3) {
        debounceTimeoutRef.current = setTimeout(() => {
          fetchPredictions(value)
        }, 300) // 300ms遅延
      } else {
        setPredictions([])
        setShowPredictions(false)
      }
    },
    [error, locationData, onLocationChange, isAutocompleteEnabled, fetchPredictions, addDebugStep],
  )

  // 候補選択処理
  const handlePredictionSelect = useCallback(
    async (prediction: PlacePrediction) => {
      try {
        setIsProcessing(true)
        addDebugStep(`候補選択: ${prediction.description}`, "success")

        setInputValue(prediction.description)
        setShowPredictions(false)
        setPredictions([])

        // モック座標データ
        const mockCoordinates: { [key: string]: { lat: number; lng: number } } = {
          mock_shibuya: { lat: 35.6598, lng: 139.7006 },
          mock_shibuya_shibuya: { lat: 35.658, lng: 139.7016 },
          mock_dogenzaka: { lat: 35.6585, lng: 139.6995 },
          mock_ebisu: { lat: 35.6469, lng: 139.7101 },
          mock_harajuku: { lat: 35.6702, lng: 139.7026 },
          mock_osaka: { lat: 34.6937, lng: 135.5023 },
          mock_osaka_kita: { lat: 34.7024, lng: 135.4959 },
          mock_kanagawa: { lat: 35.4478, lng: 139.6425 },
          mock_yokohama: { lat: 35.4437, lng: 139.638 },
          mock_aichi: { lat: 35.1802, lng: 136.9066 },
          mock_nagoya: { lat: 35.1815, lng: 136.9066 },
          mock_fukuoka: { lat: 33.5904, lng: 130.4017 },
          mock_fukuoka_city: { lat: 33.5904, lng: 130.4017 },
        }

        const coordinates = mockCoordinates[prediction.place_id] || { lat: 35.6762, lng: 139.6503 }

        const locationData: LocationData = {
          address: prediction.structured_formatting.main_text,
          formattedAddress: prediction.description,
          coordinates,
          nearestStation: null,
          locationType: "commercial",
          footTraffic: "medium",
          competitorCount: 0,
          placeId: prediction.place_id,
        }

        setLocationData(locationData)
        onLocationChange(locationData)
        setIsProcessing(false)
        addDebugStep("住所情報設定完了", "success", {
          address: locationData.address,
          coordinates: locationData.coordinates,
        })
      } catch (error) {
        addDebugStep("候補選択エラー", "error", error)
        setIsProcessing(false)
      }
    },
    [onLocationChange, addDebugStep],
  )

  // Autocomplete有効化
  const handleEnableAutocomplete = useCallback(async () => {
    try {
      addDebugStep("Autocomplete有効化開始", "success")

      if (!validateApiKey()) {
        addDebugStep("APIキー無効 - モックデータモードで続行", "warning")
        setUseMockData(true)
      }

      await loadGoogleMapsScript()

      if (initializeAutocompleteService()) {
        setIsAutocompleteEnabled(true)
        addDebugStep("Autocomplete有効化完了", "success")
        setCurrentStep(useMockData ? "モックデータモード - 候補表示可能" : "Google API - 候補表示可能")
      }
    } catch (error) {
      addDebugStep("Autocomplete有効化エラー", "error", error)
      addDebugStep("モックデータモードで続行", "warning")
      setUseMockData(true)
      setIsAutocompleteEnabled(true)
      setCurrentStep("モックデータモード - 候補表示可能")
    }
  }, [validateApiKey, loadGoogleMapsScript, initializeAutocompleteService, addDebugStep, useMockData])

  // 手動住所確定
  const handleManualAddressConfirm = useCallback(() => {
    if (!inputValue.trim() || inputValue.length < 3) {
      setError("住所は3文字以上入力してください")
      return
    }

    const locationData: LocationData = {
      address: inputValue.trim(),
      formattedAddress: inputValue.trim(),
      coordinates: { lat: 35.6762, lng: 139.6503 }, // デフォルト座標（東京駅）
      nearestStation: null,
      locationType: "unknown",
      footTraffic: "medium",
      competitorCount: 0,
      placeId: "",
    }

    setLocationData(locationData)
    onLocationChange(locationData)
    setError(null)
    addDebugStep("手動住所確定完了", "success")
  }, [inputValue, onLocationChange, addDebugStep])

  // 住所クリア
  const handleClearAddress = useCallback(() => {
    setInputValue("")
    setLocationData(null)
    setError(null)
    setPredictions([])
    setShowPredictions(false)
    onLocationChange(null)
    addDebugStep("住所クリア完了", "success")
  }, [onLocationChange, addDebugStep])

  // モックデータ強制有効化
  const handleEnableMockData = useCallback(() => {
    setUseMockData(true)
    setIsAutocompleteEnabled(true)
    addDebugStep("モックデータモード強制有効化", "success")
    setCurrentStep("モックデータモード - 候補表示可能")
  }, [addDebugStep])

  // 初期化
  useEffect(() => {
    addDebugStep("コンポーネント初期化完了", "success")
    validateApiKey()

    return () => {
      if (debounceTimeoutRef.current) {
        clearTimeout(debounceTimeoutRef.current)
      }
      addDebugStep("コンポーネントクリーンアップ", "success")
    }
  }, [validateApiKey, addDebugStep])

  return (
    <div className={`space-y-4 ${className}`}>
      {/* デバッグコントロールパネル */}
      <Card
        className={`border-2 ${
          isAutocompleteEnabled
            ? useMockData
              ? "border-orange-200 bg-orange-50"
              : "border-blue-200 bg-blue-50"
            : "border-green-200 bg-green-50"
        }`}
      >
        <CardHeader className="pb-2">
          <CardTitle
            className={`text-sm flex items-center justify-between ${
              isAutocompleteEnabled ? (useMockData ? "text-orange-900" : "text-blue-900") : "text-green-900"
            }`}
          >
            <div className="flex items-center">
              <Bug className="w-4 h-4 mr-2" />
              {isAutocompleteEnabled ? (useMockData ? "モックデータモード" : "Google API モード") : "基本入力モード"}
            </div>
            <div className="flex space-x-2">
              {!isAutocompleteEnabled && (
                <>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={handleEnableAutocomplete}
                    className="text-blue-700 border-blue-300 bg-transparent"
                  >
                    <Play className="w-4 h-4 mr-1" />
                    Google API
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={handleEnableMockData}
                    className="text-orange-700 border-orange-300 bg-transparent"
                  >
                    <Play className="w-4 h-4 mr-1" />
                    モック候補
                  </Button>
                </>
              )}
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleClearAddress}
                className="text-red-700 border-red-300 bg-transparent"
              >
                <Square className="w-4 h-4 mr-1" />
                クリア
              </Button>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="text-xs space-y-2">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              <div>
                <span className="font-medium">APIキー:</span>
                <Badge variant={apiKeyStatus === "valid" ? "default" : "destructive"} className="ml-1">
                  {apiKeyStatus}
                </Badge>
              </div>
              <div>
                <span className="font-medium">データソース:</span>
                <Badge variant={useMockData ? "secondary" : "default"} className="ml-1">
                  {useMockData ? "モック" : "Google API"}
                </Badge>
              </div>
              <div>
                <span className="font-medium">文字数:</span>
                <Badge variant="outline" className="ml-1">
                  {inputValue.length}文字
                </Badge>
              </div>
              <div>
                <span className="font-medium">候補数:</span>
                <Badge variant={predictions.length > 0 ? "default" : "secondary"} className="ml-1">
                  {predictions.length}件
                </Badge>
              </div>
            </div>
            <div
              className={isAutocompleteEnabled ? (useMockData ? "text-orange-800" : "text-blue-800") : "text-green-800"}
            >
              <span className="font-medium">現在のステップ:</span>
              <span className="ml-1 font-mono">{currentStep}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* デバッグログ */}
      <Card className="border-gray-200">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm text-gray-900">デバッグログ (最新10件)</CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="max-h-64 overflow-y-auto space-y-1">
            {debugSteps.map((step) => (
              <div key={step.id} className="flex items-start space-x-2 text-xs">
                <Badge
                  variant={
                    step.status === "success" ? "default" : step.status === "error" ? "destructive" : "secondary"
                  }
                  className="flex-shrink-0"
                >
                  {step.id}
                </Badge>
                <span className="text-gray-500 flex-shrink-0">{step.timestamp}</span>
                <span
                  className={`flex-1 ${
                    step.status === "error"
                      ? "text-red-700"
                      : step.status === "warning"
                        ? "text-yellow-700"
                        : "text-gray-700"
                  }`}
                >
                  {step.action}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* 住所入力フィールド */}
      <div className="space-y-2 relative">
        <div className="flex items-center justify-between">
          <label className="text-sm font-medium text-gray-700">店舗住所 *</label>
          <div className="flex space-x-2">
            <Badge
              variant="outline"
              className={
                isAutocompleteEnabled
                  ? useMockData
                    ? "text-orange-700 border-orange-300"
                    : "text-blue-700 border-blue-300"
                  : "text-green-700 border-green-300"
              }
            >
              {isAutocompleteEnabled ? (useMockData ? "モック候補" : "Google候補") : "基本入力"}
            </Badge>
          </div>
        </div>

        <div className="relative">
          <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 z-10" />
          <Input
            ref={inputRef}
            value={inputValue}
            onChange={handleInputChange}
            placeholder={
              isAutocompleteEnabled
                ? useMockData
                  ? "住所を入力するとモック候補が表示されます（例：東京都渋谷区）"
                  : "住所を入力すると候補が表示されます（例：東京都渋谷区）"
                : "住所を入力してください（候補表示機能を有効化できます）"
            }
            className="pl-10"
            onFocus={() => {
              if (isAutocompleteEnabled && predictions.length > 0) {
                setShowPredictions(true)
              }
            }}
          />
          {isProcessing && (
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2 z-10">
              <Loader2 className="w-4 h-4 animate-spin text-blue-600" />
            </div>
          )}
        </div>

        {/* 候補表示 */}
        {showPredictions && predictions.length > 0 && (
          <Card className="absolute top-full left-0 right-0 z-50 border-blue-200 bg-white shadow-lg">
            <CardContent className="p-0">
              <div className="max-h-64 overflow-y-auto">
                {predictions.map((prediction, index) => (
                  <button
                    key={prediction.place_id}
                    type="button"
                    onClick={() => handlePredictionSelect(prediction)}
                    className="w-full text-left p-3 hover:bg-blue-50 border-b border-gray-100 last:border-b-0 transition-colors"
                  >
                    <div className="flex items-start space-x-3">
                      <MapPin className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">
                          {prediction.structured_formatting.main_text}
                        </p>
                        <p className="text-xs text-gray-500 truncate">
                          {prediction.structured_formatting.secondary_text}
                        </p>
                      </div>
                      {useMockData && (
                        <Badge variant="outline" className="text-orange-600 border-orange-300">
                          モック
                        </Badge>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* 手動確定ボタン */}
        {!isAutocompleteEnabled && inputValue.length >= 3 && !locationData && (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleManualAddressConfirm}
            className="mt-2 text-blue-600 border-blue-300 bg-transparent"
          >
            <MapPin className="w-4 h-4 mr-1" />
            この住所で確定する
          </Button>
        )}

        {error && (
          <div className="text-sm text-red-600 bg-red-50 p-3 rounded-lg border border-red-200">
            <div className="flex items-start">
              <AlertCircle className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium">エラー</p>
                <p className="mt-1">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* 使用方法のヒント */}
        <div
          className={`text-xs p-2 rounded border ${
            isAutocompleteEnabled
              ? useMockData
                ? "text-orange-600 bg-orange-50 border-orange-200"
                : "text-blue-600 bg-blue-50 border-blue-200"
              : "text-green-600 bg-green-50 border-green-200"
          }`}
        >
          💡{" "}
          {isAutocompleteEnabled
            ? useMockData
              ? "モックデータで候補を表示中。「東京都渋谷区」「大阪府」などを試してください。"
              : "Google APIで候補を表示中。3文字以上入力すると候補が表示されます。"
            : "「Google API」または「モック候補」ボタンをクリックして候補表示機能を有効化してください。"}
        </div>
      </div>

      {/* 取得された情報の表示 */}
      {locationData && (
        <Card className="border-green-200 bg-green-50">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg text-green-900 flex items-center">
              <CheckCircle className="w-5 h-5 mr-2" />
              住所情報を取得しました
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-white p-3 rounded-lg border border-green-200">
              <h4 className="font-medium text-green-900 mb-2">住所詳細</h4>
              <p className="text-sm text-green-800">{locationData.formattedAddress}</p>
              {locationData.coordinates.lat !== 0 && (
                <p className="text-xs text-green-600 mt-1">
                  座標: {locationData.coordinates.lat.toFixed(6)}, {locationData.coordinates.lng.toFixed(6)}
                </p>
              )}
              <p className="text-xs text-green-600">
                立地タイプ: {locationData.locationType} | Place ID: {locationData.placeId}
              </p>
              <div className="mt-3">
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={handleClearAddress}
                  className="text-blue-600 hover:text-blue-800"
                >
                  <Edit3 className="w-4 h-4 mr-1" />
                  住所を変更する
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

export default StoreLocationAutoFetch
