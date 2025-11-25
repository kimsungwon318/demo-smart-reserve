"use client"

import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"

const clients = [
  {
    name: "RiRAKU",
    logo: "RiRAKU",
    subtitle: "リラク",
    image: "/spa-relaxation-massage-room-interior.jpg",
    description: "全身もみほぐし・足つぼマッサージ",
  },
  {
    name: "りらくスペース",
    logo: "りらくスペース",
    subtitle: "RIRAKUSPACE",
    image: "/modern-spa-reception-area-clean.jpg",
    description: "リラクゼーションサロン",
  },
  {
    name: "R SPA",
    logo: "R SPA",
    subtitle: "アールスパ",
    image: "/luxury-spa-treatment-room-elegant.jpg",
    description: "高級スパ・エステサロン",
  },
]

export function ClientsSection() {
  return (
    <section className="py-24 bg-gradient-to-b from-white to-gray-50/30">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-3">
            <p className="text-primary font-semibold text-sm tracking-wider uppercase">導入店舗一覧</p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">全国で300店舗以上の施設が導入。</h2>
            <p className="text-lg text-gray-600 leading-relaxed max-w-2xl">
              業務を効率化し、スタッフもお客さまも満足できる環境へ。
            </p>
          </div>
          <a
            href="#"
            className="text-sm font-medium text-primary hover:text-primary/80 inline-flex items-center gap-2 group"
          >
            導入店舗一覧へ
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        <div className="relative">
          <div className="flex items-center gap-6">
            <Button
              variant="outline"
              size="icon"
              className="shrink-0 hidden md:flex rounded-full h-12 w-12 border-2 hover:border-primary hover:text-primary bg-transparent"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 flex-1">
              {clients.map((client, index) => (
                <Card
                  key={index}
                  className="border-2 hover:border-primary/30 hover:shadow-xl transition-all duration-300 group cursor-pointer overflow-hidden"
                >
                  <CardContent className="p-0">
                    <div className="relative h-48 overflow-hidden">
                      <Image
                        src={client.image || "/placeholder.svg"}
                        alt={client.name}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                      <div className="absolute bottom-4 left-4 right-4">
                        <span className="text-2xl font-bold text-white drop-shadow-lg">{client.logo}</span>
                      </div>
                    </div>

                    <div className="p-6">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1">
                          <span className="text-sm font-bold text-gray-900 block">{client.name}</span>
                          <span className="text-xs text-gray-500 block mb-2">{client.subtitle}</span>
                          <span className="text-xs text-gray-600">{client.description}</span>
                        </div>
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all shrink-0">
                          <ArrowRight className="h-4 w-4" />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Button
              variant="outline"
              size="icon"
              className="shrink-0 hidden md:flex rounded-full h-12 w-12 border-2 hover:border-primary hover:text-primary bg-transparent"
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
