"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import StoreLocationAutoFetch from "@/components/StoreLocationAutoFetch"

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

export default function TestLocationPage() {
  const [locationData, setLocationData] = useState<LocationData | null>(null)

  const handleLocationChange = (data: LocationData | null) => {
    setLocationData(data)
    console.log("Location data updated:", data)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
      <div className="container mx-auto max-w-4xl px-4">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-blue-900 mb-4">店舗住所自動取得テスト</h1>
          <p className="text-lg text-blue-700">Google Maps APIを使用した住所入力コンポーネントのテストページです</p>
        </div>

        <div className="space-y-8">
          {/* StoreLocationAutoFetchコンポーネント */}
          <Card className="border-blue-200">
            <CardHeader>
              <CardTitle className="text-xl text-blue-900">住所入力コンポーネント</CardTitle>
            </CardHeader>
            <CardContent>
              <StoreLocationAutoFetch onLocationChange={handleLocationChange} className="max-w-2xl" />
            </CardContent>
          </Card>

          {/* 取得されたデータの表示 */}
          {locationData && (
            <Card className="border-green-200 bg-green-50">
              <CardHeader>
                <CardTitle className="text-xl text-green-900">取得されたデータ（JSON）</CardTitle>
              </CardHeader>
              <CardContent>
                <pre className="bg-white p-4 rounded-lg text-sm overflow-auto border border-green-200">
                  {JSON.stringify(locationData, null, 2)}
                </pre>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
