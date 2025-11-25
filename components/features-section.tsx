import { Users, Calendar, FileText, Settings, TrendingUp } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"

const features = [
  {
    icon: Users,
    title: "顧客・スタッフ管理",
    description: "一元管理",
  },
  {
    icon: Calendar,
    title: "スケジュール管理",
    description: "精算管理",
  },
  {
    icon: FileText,
    title: "施術メニュー",
    description: "管理",
  },
]

export function FeaturesSection() {
  return (
    <section className="py-24 bg-gradient-to-b from-white to-gray-50/50">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-20 items-start">
          <div className="space-y-8">
            <div className="space-y-4">
              <p className="text-primary font-semibold text-sm tracking-wider uppercase">なぜ Smart reserve なのか？</p>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight text-balance">
                マッサージサロン運営を、
                <br />
                もっとスムーズに。
              </h2>
              <p className="text-xl text-gray-600 leading-relaxed">
                オールインワンで管理する
                <br />
                CRM「Smart reserve」
              </p>
              <a
                href="#"
                className="text-primary hover:text-primary/80 inline-flex items-center gap-2 text-base font-medium group"
              >
                詳しくはこちら
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </a>
            </div>

            <Card className="bg-gradient-to-br from-primary via-primary to-primary/90 text-white border-0 shadow-xl hover:shadow-2xl transition-shadow duration-300">
              <CardContent className="p-8">
                <div className="w-14 h-14 bg-white/20 backdrop-blur rounded-2xl flex items-center justify-center mb-6">
                  <Settings className="h-7 w-7" />
                </div>
                <h3 className="text-2xl font-bold mb-4">スパ／マッサージ運営を一元化</h3>
                <p className="text-base text-white/90 leading-relaxed">
                  顧客管理からスタッフのスケジュール、メニュー登録、外注項目の設定まで、
                  ディスパ運営に必要な機能を一つのプラットフォームで一元管理できます。
                </p>
              </CardContent>
            </Card>

            <div className="flex gap-2">
              {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                <div
                  key={i}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === 0 ? "bg-primary w-8" : "bg-gray-300 w-2 hover:w-4"
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-2xl p-8 border border-gray-100">
            <div className="relative h-64 w-full mb-8 rounded-2xl overflow-hidden bg-gradient-to-br from-primary/5 to-primary/10">
              <Image src="/spa-salon-dashboard-interface-calendar-bookings.jpg" alt="Smart reserve dashboard" fill className="object-cover" />
            </div>

            <div className="grid grid-cols-3 gap-6 mb-8">
              {features.map((feature, index) => (
                <div key={index} className="text-center p-4 rounded-2xl hover:bg-gray-50 transition-colors">
                  <div className="w-14 h-14 mx-auto bg-primary/5 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-primary/10 transition-colors">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h4 className="text-xs font-bold text-gray-900 leading-tight mb-1">{feature.title}</h4>
                  <p className="text-xs text-gray-500">{feature.description}</p>
                </div>
              ))}
            </div>

            <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 border border-gray-100">
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-600">今月の予約数</span>
                  <div className="flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-green-500" />
                    <span className="text-2xl font-bold text-primary">248件</span>
                  </div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-primary to-primary/80 h-3 rounded-full transition-all duration-500"
                    style={{ width: "75%" }}
                  />
                </div>
                <div className="grid grid-cols-3 gap-3 pt-2">
                  {["設計", "分析", "運用"].map((label) => (
                    <div
                      key={label}
                      className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 text-center hover:border-primary/20 transition-colors"
                    >
                      <div className="font-bold text-gray-900">{label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
