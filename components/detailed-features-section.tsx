import { Calendar, Users, BarChart3, Bell, CreditCard, Shield, Smartphone, Zap } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"

const detailedFeatures = [
  {
    icon: Calendar,
    title: "予約管理システム",
    description: "24時間オンライン予約受付、自動リマインダー送信、キャンセル待ちリスト管理で予約業務を効率化",
    gradient: "from-blue-500 to-blue-600",
    image: "/calendar-booking-interface.png",
  },
  {
    icon: Users,
    title: "顧客管理（CRM）",
    description: "来店履歴、施術内容、顧客メモを一元管理。顧客一人ひとりに合わせたサービス提供を実現",
    gradient: "from-purple-500 to-purple-600",
    image: "/customer-management-crm-dashboard.jpg",
  },
  {
    icon: BarChart3,
    title: "売上・分析レポート",
    description: "リアルタイムで売上を可視化。スタッフ別、メニュー別、時間帯別の詳細分析で経営改善をサポート",
    gradient: "from-green-500 to-green-600",
    image: "/sales-analytics-dashboard-charts-graphs.jpg",
  },
  {
    icon: Bell,
    title: "自動通知機能",
    description: "予約確認、リマインダー、キャンペーン情報をSMS・メールで自動配信。顧客とのコミュニケーションを円滑に",
    gradient: "from-orange-500 to-orange-600",
    image: "/notification-alerts-mobile-messages.jpg",
  },
  {
    icon: CreditCard,
    title: "決済・会計管理",
    description: "各種クレジットカード、電子マネー対応。会計処理の時間を大幅に短縮し、精算ミスを防止",
    gradient: "from-pink-500 to-pink-600",
    image: "/payment-processing-credit-card-terminal.jpg",
  },
  {
    icon: Shield,
    title: "セキュリティ対策",
    description: "個人情報保護法に準拠した高度なセキュリティ。顧客データを安全に保護し、安心して運用",
    gradient: "from-red-500 to-red-600",
    image: "/security-protection-shield-lock-data.jpg",
  },
  {
    icon: Smartphone,
    title: "マルチデバイス対応",
    description: "PC、タブレット、スマートフォンからアクセス可能。いつでもどこでも店舗管理が可能",
    gradient: "from-cyan-500 to-cyan-600",
    image: "/responsive-multi-device-smartphone-tablet.jpg",
  },
  {
    icon: Zap,
    title: "外部連携機能",
    description: "POSレジ、会計ソフト、SNSとの連携で業務全体を最適化。既存システムとのスムーズな統合",
    gradient: "from-indigo-500 to-indigo-600",
    image: "/integration-api-connections-systems.jpg",
  },
]

export function DetailedFeaturesSection() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-primary font-semibold text-sm tracking-wider uppercase mb-4">機能紹介</p>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 text-balance">
            サロン運営に必要な
            <br />
            すべての機能を搭載
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            予約から決済、分析まで。Smart reserveひとつでサロン運営のすべてを管理できます
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {detailedFeatures.map((feature, index) => (
            <Card
              key={index}
              className="group border border-gray-100 hover:border-transparent hover:shadow-2xl transition-all duration-300 overflow-hidden hover:-translate-y-1"
            >
              <CardContent className="p-0">
                <div className="relative h-40 w-full overflow-hidden bg-gray-100">
                  <Image
                    src={feature.image || "/placeholder.svg"}
                    alt={feature.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                </div>

                <div className="p-6">
                  <div
                    className={`w-14 h-14 bg-gradient-to-br ${feature.gradient} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg -mt-10 relative z-10`}
                  >
                    <feature.icon className="h-7 w-7 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3 leading-tight">{feature.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{feature.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
