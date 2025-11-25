"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Mail, Phone, Clock, MapPin } from "lucide-react"

export function ContactSection() {
  const [agreed, setAgreed] = useState(false)

  return (
    <section id="contact" className="relative py-24 bg-gradient-to-b from-gray-50/50 to-white">
      <div className="absolute inset-0">
        <div
          className="absolute bottom-0 left-0 right-0 h-96 bg-cover bg-bottom"
          style={{
            backgroundImage: `linear-gradient(to bottom, white 0%, transparent 40%, transparent 100%), url('/tokyo-skyline-blue-sky.jpg')`,
            backgroundPosition: "center bottom",
            backgroundSize: "cover",
            opacity: 0.15,
          }}
        />
      </div>

      <div className="relative container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-primary font-semibold text-sm tracking-wider uppercase mb-3">お問合せ</p>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Smart reserve</h2>
            <p className="text-gray-600 text-lg">お気軽にお問い合わせください</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {[
              { icon: Mail, label: "電子メール", value: "master@smart-reserve.com" },
              { icon: Phone, label: "連絡所", value: "0123-45-6789" },
              { icon: Clock, label: "受付時間", value: "9:00 - 18:00" },
              { icon: MapPin, label: "住所", value: "東京都 小金井市" },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 hover:shadow-lg transition-shadow"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                  <item.icon className="h-5 w-5 text-primary" />
                </div>
                <div className="text-xs text-gray-500 mb-1 font-medium">{item.label}</div>
                <div className="text-sm text-gray-900 font-semibold">{item.value}</div>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-3xl p-10 shadow-2xl border border-gray-100">
            <form className="space-y-8">
              <div className="grid md:grid-cols-2 gap-6">
                {[
                  { id: "company", label: "企業名" },
                  { id: "name", label: "ご担当者名" },
                  { id: "phone", label: "電話番号", type: "tel" },
                  { id: "email", label: "メールアドレス", type: "email" },
                ].map((field) => (
                  <div key={field.id} className="space-y-3">
                    <Label htmlFor={field.id} className="text-sm font-semibold text-gray-700">
                      {field.label}
                    </Label>
                    <Input
                      id={field.id}
                      type={field.type || "text"}
                      className="h-12 rounded-xl border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                    />
                  </div>
                ))}
              </div>

              <div className="space-y-3">
                <Label htmlFor="message" className="text-sm font-semibold text-gray-700">
                  ご相談内容
                </Label>
                <Textarea
                  id="message"
                  rows={5}
                  className="rounded-xl border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 resize-none transition-all"
                  placeholder="お気軽にご相談内容をお書きください..."
                />
              </div>

              <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl">
                <Checkbox
                  id="privacy"
                  checked={agreed}
                  onCheckedChange={(checked) => setAgreed(checked as boolean)}
                  className="mt-1"
                />
                <Label htmlFor="privacy" className="text-sm text-gray-600 cursor-pointer leading-relaxed">
                  プライバシーポリシーに同意する
                </Label>
              </div>

              <div className="flex justify-center pt-4">
                <Button
                  type="submit"
                  size="lg"
                  className="px-16 py-6 bg-primary hover:bg-primary/90 text-white text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200"
                  disabled={!agreed}
                >
                  提出する
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
