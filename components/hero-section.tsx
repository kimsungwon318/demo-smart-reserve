"use client"

import { Button } from "@/components/ui/button"
import { useEffect, useState } from "react"

export function HeroSection() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <section className="relative min-h-[750px] overflow-hidden bg-gradient-to-br from-[#5B7CF7] via-[#4A6CF7] to-[#3B5BE8]">
      <div className="absolute inset-0">
        {/* Animated gradient waves */}
        <div className="absolute inset-0 opacity-30">
          <svg viewBox="0 0 1440 800" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
            <defs>
              <linearGradient id="wave1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0.05" />
              </linearGradient>
            </defs>
            <path
              d="M0,160 Q360,100 720,160 T1440,160 L1440,800 L0,800 Z"
              fill="url(#wave1)"
              className="animate-[wave_8s_ease-in-out_infinite]"
            />
            <path
              d="M0,300 Q360,240 720,300 T1440,300 L1440,800 L0,800 Z"
              fill="url(#wave1)"
              opacity="0.6"
              className="animate-[wave_10s_ease-in-out_infinite]"
            />
            <path
              d="M0,450 Q360,390 720,450 T1440,450 L1440,800 L0,800 Z"
              fill="url(#wave1)"
              opacity="0.3"
              className="animate-[wave_12s_ease-in-out_infinite]"
            />
          </svg>
        </div>

        {/* Animated floating particles */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(15)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-white rounded-full opacity-20 animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${5 + Math.random() * 5}s`,
              }}
            />
          ))}
        </div>

        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        {/* Radial gradient spotlight */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-radial from-white/10 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="relative container mx-auto px-4 py-24 md:py-32 lg:py-40">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div
            className={`text-white space-y-8 transition-all duration-1000 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 animate-fade-in">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span className="text-sm font-medium">次世代のサロン管理システム</span>
              </div>

              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] text-balance tracking-tight animate-fade-in-up">
                サロン運営を、
                <br />
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-white/80">
                  スムーズに支える。
                </span>
              </h1>

              <p className="text-xl md:text-2xl text-white/90 leading-relaxed max-w-xl font-light animate-fade-in-up animation-delay-200">
                顧客・スタッフ・店舗を一元管理できる、
                <br />
                マッサージ施設専用CRMシステム。
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up animation-delay-400">
              <Button
                size="lg"
                className="gap-2 bg-white text-primary hover:bg-white/95 hover:scale-105 hover:shadow-2xl transition-all duration-300 px-8 py-6 text-lg font-semibold shadow-xl group"
              >
                無料で始める
                <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="gap-2 border-2 border-white/30 text-white hover:bg-white/10 hover:border-white/50 backdrop-blur-sm transition-all duration-300 px-8 py-6 text-lg font-semibold bg-transparent"
              >
                デモを見る
              </Button>
            </div>

            {/* Stats mini cards */}
            <div className="flex gap-6 pt-4 animate-fade-in-up animation-delay-600">
              <div className="space-y-1">
                <div className="text-3xl font-bold">2,000+</div>
                <div className="text-sm text-white/70">導入店舗</div>
              </div>
              <div className="w-px bg-white/20" />
              <div className="space-y-1">
                <div className="text-3xl font-bold">99.9%</div>
                <div className="text-sm text-white/70">稼働率</div>
              </div>
              <div className="w-px bg-white/20" />
              <div className="space-y-1">
                <div className="text-3xl font-bold">4.9/5</div>
                <div className="text-sm text-white/70">満足度</div>
              </div>
            </div>
          </div>

          <div
            className={`relative hidden lg:block transition-all duration-1000 delay-300 ${mounted ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}
          >
            <div className="relative w-full h-[550px]">
              {/* Calendar Card - Enhanced design */}
              <div className="absolute top-0 right-8 w-80 bg-white rounded-3xl shadow-2xl p-6 transform hover:scale-105 transition-all duration-500 hover:shadow-[0_30px_60px_rgba(0,0,0,0.2)] animate-float-slow">
                <div className="flex items-center justify-between mb-4">
                  <div className="text-sm font-bold text-primary italic">Smart reserve</div>
                  <div className="flex gap-1">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-yellow-400" />
                    <div className="w-3 h-3 rounded-full bg-green-400" />
                  </div>
                </div>

                <div className="text-2xl font-bold mb-4 text-gray-900">2025年 10月</div>

                <div className="flex gap-2 mb-6">
                  <Button
                    size="sm"
                    className="text-xs rounded-full bg-primary text-white font-medium hover:bg-primary/90"
                  >
                    延長する
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="text-xs rounded-full border-2 border-gray-200 text-gray-600 bg-transparent hover:bg-gray-50"
                  >
                    ぴったり
                  </Button>
                </div>

                <div className="space-y-2">
                  <div className="grid grid-cols-7 gap-2 text-xs text-center font-medium text-gray-400 mb-3">
                    {["日", "月", "火", "水", "木", "金", "土"].map((day) => (
                      <div key={day}>{day}</div>
                    ))}
                  </div>
                  <div className="grid grid-cols-7 gap-1 text-sm text-center">
                    {Array.from({ length: 31 }, (_, i) => (
                      <div
                        key={i}
                        className={`
                          py-2 rounded-lg font-medium transition-all duration-200 cursor-pointer
                          ${i === 14 ? "bg-primary text-white shadow-lg scale-105" : "text-gray-700 hover:bg-gray-100 hover:scale-105"}
                        `}
                      >
                        {i + 1}
                      </div>
                    ))}
                  </div>
                </div>

                <Button className="w-full mt-6 bg-primary hover:bg-primary/90 text-white font-medium rounded-xl">
                  予約する
                </Button>
              </div>

              {/* Customer Card - Enhanced design */}
              <div className="absolute top-48 -left-4 w-72 bg-white rounded-3xl shadow-2xl p-6 transform hover:scale-105 transition-all duration-500 hover:shadow-[0_30px_60px_rgba(0,0,0,0.2)] animate-float-slow animation-delay-1000">
                <div className="flex items-center gap-4 mb-6">
                  <div className="relative w-14 h-14 bg-gradient-to-br from-primary/20 to-primary/10 rounded-2xl flex items-center justify-center overflow-hidden">
                    <span className="text-2xl">👤</span>
                    <div className="absolute top-1 right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white" />
                  </div>
                  <div>
                    <div className="text-lg font-bold text-gray-900">山田 太郎</div>
                    <div className="flex items-center gap-2">
                      <div className="text-sm text-primary font-medium">VIP会員</div>
                      <span className="text-yellow-500">⭐</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center py-3 border-b border-gray-100">
                    <span className="text-sm text-gray-500 flex items-center gap-2">
                      <span className="text-lg">🎯</span>
                      来店回数
                    </span>
                    <span className="font-bold text-gray-900 text-xl">24回</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-gray-100">
                    <span className="text-sm text-gray-500 flex items-center gap-2">
                      <span className="text-lg">📅</span>
                      次回予約
                    </span>
                    <span className="font-bold text-primary">10/15 14:00</span>
                  </div>
                  <div className="flex justify-between items-center py-3">
                    <span className="text-sm text-gray-500 flex items-center gap-2">
                      <span className="text-lg">💰</span>
                      利用金額
                    </span>
                    <span className="font-bold text-gray-900">¥248,000</span>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-gray-100">
                  <div className="text-xs text-gray-400 mb-2">お気に入りメニュー</div>
                  <div className="flex gap-2">
                    <span className="px-3 py-1 bg-primary/10 text-primary text-xs rounded-full font-medium">
                      全身マッサージ
                    </span>
                    <span className="px-3 py-1 bg-primary/10 text-primary text-xs rounded-full font-medium">
                      足ツボ
                    </span>
                  </div>
                </div>
              </div>

              {/* Notification Card - New element */}
              <div className="absolute bottom-10 right-4 w-64 bg-white rounded-2xl shadow-xl p-4 transform hover:scale-105 transition-all duration-500 animate-slide-in-right animation-delay-1500">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-lg">✓</span>
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-bold text-gray-900 mb-1">新規予約が入りました</div>
                    <div className="text-xs text-gray-500">田中様 - 10/20 15:00</div>
                    <div className="text-xs text-gray-400 mt-1">全身マッサージ 60分</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center pt-2">
          <div className="w-1 h-3 bg-white/50 rounded-full animate-scroll" />
        </div>
      </div>
    </section>
  )
}
