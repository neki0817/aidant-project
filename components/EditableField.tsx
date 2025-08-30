"use client"

import type React from "react"
import { useState, useEffect } from "react"

interface EditableFieldProps {
  label: string
  value: string | string[] // string[]もサポート
  isEditing: boolean
  onChange: (value: string | string[]) => void
  type?: "text" | "textarea" // 入力タイプ
}

const EditableField: React.FC<EditableFieldProps> = ({ label, value, isEditing, onChange, type = "text" }) => {
  const [editValue, setEditValue] = useState(Array.isArray(value) ? value.join("、") : value)

  useEffect(() => {
    setEditValue(Array.isArray(value) ? value.join("、") : value)
  }, [value])

  const handleSave = () => {
    // string[]の場合、"、"で分割して配列に戻す
    const savedValue =
      type === "textarea" && label !== "事業名" && label !== "所在地" && label !== "連絡先"
        ? editValue
            .split("、")
            .map((s) => s.trim())
            .filter((s) => s.length > 0)
        : editValue
    onChange(savedValue)
  }

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (e.key === "Enter" && type === "text") {
      handleSave()
      e.currentTarget.blur() // Enterでフォーカスを外す
    }
  }

  return (
    <div className="space-y-1">
      <label className="block text-sm font-medium text-gray-700">{label}</label>
      {isEditing ? (
        type === "textarea" ? (
          <textarea
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onBlur={handleSave}
            className="w-full px-3 py-2 border border-blue-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-blue-50 min-h-[80px] print:border-none print:bg-white print:px-0 print:py-0"
          />
        ) : (
          <input
            type="text"
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onBlur={handleSave}
            onKeyPress={handleKeyPress}
            className="w-full px-3 py-2 border border-blue-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-blue-50 print:border-none print:bg-white print:px-0 print:py-0"
          />
        )
      ) : (
        <div className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-md print:bg-white print:border-none print:px-0 print:py-0">
          {Array.isArray(value) ? value.join("、") : value}
        </div>
      )}
    </div>
  )
}

export default EditableField
