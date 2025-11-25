import { TrendingUp, Users, Calendar, Star } from "lucide-react"

const stats = [
  {
    icon: Users,
    value: "2,000+",
    label: "導入店舗数",
    color: "text-blue-600",
    bgColor: "bg-blue-50",
  },
  {
    icon: Calendar,
    value: "50万件",
    label: "月間予約数",
    color: "text-purple-600",
    bgColor: "bg-purple-50",
  },
  {
    icon: TrendingUp,
    value: "98%",
    label: "顧客満足度",
    color: "text-green-600",
    bgColor: "bg-green-50",
  },
  {
    icon: Star,
    value: "24時間",
    label: "サポート体制",
    color: "text-orange-600",
    bgColor: "bg-orange-50",
  },
]

export function StatsSection() {
  return (
    <section className="py-20 bg-gradient-to-b from-primary/5 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-primary font-semibold text-sm tracking-wider uppercase mb-4">導入実績</p>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 text-balance">全国2,000店舗以上が導入</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            マッサージサロンからスパまで、幅広い業態で選ばれています
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="group bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-primary/20 hover:-translate-y-2"
            >
              <div
                className={`w-16 h-16 ${stat.bgColor} rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300`}
              >
                <stat.icon className={`h-8 w-8 ${stat.color}`} />
              </div>
              <div className="text-4xl font-bold text-gray-900 mb-2 text-center">{stat.value}</div>
              <div className="text-sm text-gray-600 text-center font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
