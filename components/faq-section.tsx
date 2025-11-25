"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"

const faqs = [
  {
    question: "導入にどのくらいの期間がかかりますか？",
    answer:
      "最短1週間で導入可能です。お申し込み後、専任スタッフが初期設定をサポートいたします。既存データの移行も無料で対応いたします。",
  },
  {
    question: "月額料金はいくらですか？",
    answer:
      "基本プランは月額9,800円（税別）からご利用いただけます。店舗規模や必要な機能に応じて、最適なプランをご提案いたします。初期費用は無料です。",
  },
  {
    question: "サポート体制について教えてください",
    answer:
      "電話、メール、チャットで24時間365日サポートを提供しています。専任の担当者が導入から運用まで丁寧にサポートいたします。",
  },
  {
    question: "既存の予約システムからデータを移行できますか？",
    answer:
      "はい、可能です。既存システムからの顧客データ、予約履歴などの移行を無料でサポートいたします。データ形式に関わらず対応可能です。",
  },
  {
    question: "複数店舗でも利用できますか？",
    answer:
      "もちろん可能です。複数店舗を一元管理できる機能を搭載しており、各店舗の売上や予約状況をリアルタイムで把握できます。",
  },
  {
    question: "無料トライアルはありますか？",
    answer:
      "はい、30日間の無料トライアルをご用意しています。全機能を制限なくお試しいただけます。クレジットカードの登録も不要です。",
  },
]

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-primary font-semibold text-sm tracking-wider uppercase mb-4">よくある質問</p>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 text-balance">FAQ</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            お客様からよくいただく質問をまとめました
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-2xl overflow-hidden hover:border-primary/30 transition-colors"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors"
              >
                <span className="font-bold text-gray-900 text-lg pr-8">{faq.question}</span>
                <ChevronDown
                  className={`h-6 w-6 text-primary flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? "max-h-48" : "max-h-0"
                }`}
              >
                <div className="p-6 pt-0 text-gray-600 leading-relaxed">{faq.answer}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">その他のご質問がございましたら、お気軽にお問い合わせください</p>
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-8 py-4 bg-primary text-white font-bold rounded-full hover:bg-primary/90 transition-colors shadow-lg hover:shadow-xl"
          >
            お問い合わせはこちら
          </a>
        </div>
      </div>
    </section>
  )
}
