export function Footer() {
  return (
    <footer className="relative bg-gradient-to-br from-gray-900 via-[#1e2a4a] to-gray-900 text-white">
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute bottom-0 left-0 right-0 h-full bg-cover bg-bottom opacity-10"
          style={{
            backgroundImage: `url('/tokyo-skyline-silhouette-night-blue.jpg')`,
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "radial-gradient(circle at 50% 50%, rgba(74, 108, 247, 0.1) 0%, transparent 50%)",
          }}
        />
      </div>

      <div className="relative container mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <div className="text-2xl font-bold mb-2 tracking-tight">Smart reserve</div>
            <p className="text-sm text-white/60">サロン運営をスムーズに支える</p>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-6 md:gap-10 text-sm">
            <a href="#" className="text-white/70 hover:text-white transition-colors font-medium">
              運営会社
            </a>
            <a href="#" className="text-white/70 hover:text-white transition-colors font-medium">
              プライバシーポリシー
            </a>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-white/10 text-center">
          <span className="text-sm text-white/50">© 2025 Smart-reserve CO.,LTD. All rights reserved.</span>
        </div>
      </div>
    </footer>
  )
}
