"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function SimpleHomePage() {
  return (
    <div className="max-w-5xl mx-auto p-6 space-y-16">
      {/* ヒーローセクション */}
      <section className="text-center space-y-6">
        <span className="inline-block px-3 py-1 text-sm bg-yellow-100 text-yellow-800 rounded-full">
          🌟 まずは無料体験
        </span>
        <h1 className="text-3xl font-bold">補助金申請書をAIでかんたん自動作成</h1>
        <p className="text-gray-700">
          小規模事業者持続化補助金の申請書ドラフトを、 AIのサポートで短時間で完成。
          <br />
          専門知識不要、制度に準拠したドラフトを作成できます。
        </p>
        <Link href="/industry-selection">
          <Button className="px-6 py-3 text-lg">今すぐ始める（無料体験あり）</Button>
        </Link>
        <p className="text-sm text-gray-500">登録不要・有料プランあり</p>
      </section>

      {/* サンプルプレビュー */}
      <section className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-lg font-bold mb-2">📄 事業概要（サンプル）</h3>
        <p className="text-sm text-gray-700 leading-relaxed">
          当店は2023年に開業した「レストランSample」です。 代表者は都内レストランで修業を積み、
          地域のお客様に気軽に本格料理を楽しんでいただける店舗を目指しています。
          ランチは手頃なコース料理、ディナーは特別なフルコースを提供し、 主要顧客層は会社員やカップルです。
          <br />
          …（続きは作成後にご覧いただけます）
        </p>
      </section>

      {/* 利用の流れ */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold">📌 ご利用の流れ</h2>
        <ol className="list-decimal list-inside space-y-1 text-gray-700">
          <li>事業情報を入力</li>
          <li>AIがドラフトを自動生成</li>
          <li>Word形式で出力 → 商工会議所へ</li>
        </ol>
      </section>

      {/* 比較セクション */}
      <section className="grid md:grid-cols-2 gap-6">
        <div className="bg-gray-50 p-4 rounded-lg">
          <h3 className="font-bold mb-2">従来の方法</h3>
          <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
            <li>時間がかかる（数日〜数週間）</li>
            <li>専門知識が必要</li>
            <li>費用：専門家依頼 5〜15万円</li>
          </ul>
        </div>
        <div className="bg-green-50 p-4 rounded-lg">
          <h3 className="font-bold mb-2">本システム</h3>
          <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
            <li>AIが短時間で生成</li>
            <li>専門知識不要</li>
            <li>費用：1回 3,980円（無料体験あり）</li>
          </ul>
        </div>
      </section>

      {/* 料金セクション */}
      <section className="text-center space-y-4">
        <h2 className="text-xl font-bold">💰 利用料金</h2>
        <p className="text-gray-700">
          申請書ドラフト作成：<span className="font-bold">1回 3,980円</span>
        </p>
        <p className="text-sm text-gray-500">
          一部機能は無料体験可能。商工会議所に持ち込めるレベルのドラフトをAIが自動生成します。
        </p>
      </section>

      {/* FAQ */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold">❓ よくある質問</h2>
        <div>
          <p className="font-semibold">Q. 商工会議所にそのまま提出できますか？</p>
          <p className="text-gray-700 text-sm">
            A. いいえ。本システムはドラフト作成までです。最終的な申請は商工会議所や士業と一緒に確認してください。
          </p>
        </div>
        <div>
          <p className="font-semibold">Q. 無料体験はどこまで可能ですか？</p>
          <p className="text-gray-700 text-sm">A. 事業概要の作成までを無料で体験いただけます。</p>
        </div>
      </section>

      {/* フッター */}
      <footer className="text-center text-gray-500 text-sm mt-10">© 2025 Aidant 補助金申請サポートシステム</footer>
    </div>
  )
}
