import { Card, CardContent } from "@/components/ui/card"
import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    name: "田中 美咲",
    role: "RiRAKU 代表取締役",
    content:
      "Smart reserveを導入してから、予約管理の効率が3倍になりました。スタッフの負担も大幅に減り、顧客満足度も向上しています。",
    rating: 5,
    image: "/japanese-woman-business.jpg",
  },
  {
    name: "佐藤 健太",
    role: "りらくスペース オーナー",
    content:
      "以前は紙の予約台帳で管理していましたが、Smart reserveに変えてからミスがゼロに。売上分析機能も素晴らしいです。",
    rating: 5,
    image: "/japanese-man-business.jpg",
  },
  {
    name: "鈴木 優子",
    role: "R SPA 店長",
    content:
      "顧客データを一元管理できるようになり、リピート率が20%向上しました。使いやすさも抜群で、スタッフ全員がすぐに使いこなせました。",
    rating: 5,
    image: "/japanese-woman-professional.jpg",
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-primary font-semibold text-sm tracking-wider uppercase mb-4">お客様の声</p>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 text-balance">
            導入店舗からの
            <br />
            喜びの声
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            全国のサロン・スパ経営者から高い評価をいただいています
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="group border border-gray-100 hover:border-primary/20 hover:shadow-2xl transition-all duration-300 overflow-hidden hover:-translate-y-2"
            >
              <CardContent className="p-8">
                <Quote className="h-10 w-10 text-primary/20 mb-4" />
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 leading-relaxed mb-6 text-base">{testimonial.content}</p>
                <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
                  <img
                    src={testimonial.image || "/placeholder.svg"}
                    alt={testimonial.name}
                    className="w-14 h-14 rounded-full object-cover ring-2 ring-gray-100"
                  />
                  <div>
                    <div className="font-bold text-gray-900">{testimonial.name}</div>
                    <div className="text-sm text-gray-500">{testimonial.role}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
