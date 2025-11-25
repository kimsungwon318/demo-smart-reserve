"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Globe, Menu, X, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-700 ${
        scrolled
          ? "bg-gradient-to-r from-white via-blue-50/30 to-white backdrop-blur-2xl shadow-2xl shadow-[#4A6CF7]/10 border-b border-[#4A6CF7]/20"
          : "bg-white/70 backdrop-blur-sm border-b border-white/50"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className={`flex items-center justify-between transition-all duration-500 ${scrolled ? "h-16" : "h-20"}`}>
          {/* Logo with animation */}
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-[#4A6CF7] to-[#5B7FFF] rounded-lg blur-lg opacity-0 group-hover:opacity-30 transition-opacity duration-500" />
              <div
                className={`relative bg-gradient-to-br from-[#4A6CF7] to-[#5B7FFF] rounded-lg transform group-hover:scale-110 transition-all duration-500 ${
                  scrolled ? "p-2" : "p-2.5"
                }`}
              >
                <svg
                  className={`text-white transition-all duration-500 ${scrolled ? "w-4 h-4" : "w-5 h-5"}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              </div>
            </div>
            <span
              className={`font-bold bg-gradient-to-r from-gray-900 via-[#4A6CF7] to-gray-900 bg-clip-text text-transparent tracking-tight group-hover:tracking-wide transition-all duration-500 ${
                scrolled ? "text-xl" : "text-2xl"
              }`}
            >
              Smart reserve
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            <NavLink href="#about" scrolled={scrolled}>
              会社紹介ページ
            </NavLink>
            <NavLink href="#events" scrolled={scrolled}>
              イベントページ
            </NavLink>
            <NavLink href="#contact" scrolled={scrolled}>
              お問い合わせフォーム
            </NavLink>

            {/* Language Selector with dropdown animation */}
            <div className="ml-4 relative group">
              <Button
                variant="ghost"
                size="sm"
                className={`gap-2 text-[#4A6CF7] hover:text-[#4A6CF7] hover:bg-[#4A6CF7]/10 font-medium transition-all duration-500 rounded-lg border border-transparent hover:border-[#4A6CF7]/20 ${
                  scrolled ? "px-3 text-sm" : "px-4"
                }`}
              >
                <Globe className="h-4 w-4" />
                Language
                <ChevronDown className="h-3 w-3 transition-transform duration-300 group-hover:rotate-180" />
              </Button>

              {/* Dropdown menu */}
              <div className="absolute top-full right-0 mt-2 w-40 bg-white/95 backdrop-blur-xl rounded-xl shadow-2xl border border-[#4A6CF7]/10 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform group-hover:translate-y-0 translate-y-2 overflow-hidden">
                <a
                  href="#"
                  className="block px-4 py-3 text-sm text-gray-700 hover:bg-gradient-to-r hover:from-[#4A6CF7]/5 hover:to-[#5B7FFF]/5 hover:text-[#4A6CF7] transition-all duration-200 first:rounded-t-xl font-medium"
                >
                  日本語
                </a>
                <a
                  href="#"
                  className="block px-4 py-3 text-sm text-gray-700 hover:bg-gradient-to-r hover:from-[#4A6CF7]/5 hover:to-[#5B7FFF]/5 hover:text-[#4A6CF7] transition-all duration-200 font-medium"
                >
                  English
                </a>
                <a
                  href="#"
                  className="block px-4 py-3 text-sm text-gray-700 hover:bg-gradient-to-r hover:from-[#4A6CF7]/5 hover:to-[#5B7FFF]/5 hover:text-[#4A6CF7] transition-all duration-200 last:rounded-b-xl font-medium"
                >
                  한국어
                </a>
              </div>
            </div>

            {/* CTA Button */}
            <Button
              className={`ml-2 bg-gradient-to-r from-[#4A6CF7] to-[#5B7FFF] hover:from-[#5B7FFF] hover:to-[#4A6CF7] text-white font-medium shadow-lg shadow-[#4A6CF7]/30 hover:shadow-xl hover:shadow-[#4A6CF7]/40 transition-all duration-500 transform hover:scale-105 rounded-lg ${
                scrolled ? "px-5 py-2 text-sm" : "px-6"
              }`}
            >
              無料で始める
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <Button variant="ghost" size="icon" className="md:hidden relative group" onClick={() => setIsOpen(!isOpen)}>
            <div className="absolute inset-0 bg-[#4A6CF7]/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            {isOpen ? (
              <X className="h-5 w-5 relative z-10 transition-transform duration-300 rotate-90" />
            ) : (
              <Menu className="h-5 w-5 relative z-10 transition-transform duration-300" />
            )}
          </Button>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out ${
            isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <nav className="py-6 border-t border-gray-200">
            <div className="flex flex-col gap-2">
              <MobileNavLink href="#about" delay="delay-75">
                会社紹介ページ
              </MobileNavLink>
              <MobileNavLink href="#events" delay="delay-150">
                イベントページ
              </MobileNavLink>
              <MobileNavLink href="#contact" delay="delay-225">
                お問い合わせフォーム
              </MobileNavLink>

              <div className="mt-4 flex flex-col gap-2 animate-fade-in-up delay-300">
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-2 text-[#4A6CF7] border-[#4A6CF7]/30 hover:bg-[#4A6CF7]/5 w-full justify-start bg-transparent"
                >
                  <Globe className="h-4 w-4" />
                  Language
                </Button>
                <Button className="bg-gradient-to-r from-[#4A6CF7] to-[#5B7FFF] text-white w-full">無料で始める</Button>
              </div>
            </div>
          </nav>
        </div>
      </div>
    </header>
  )
}

// Desktop Navigation Link Component
function NavLink({ href, children, scrolled }: { href: string; children: React.ReactNode; scrolled: boolean }) {
  return (
    <a
      href={href}
      className={`relative py-2 font-medium text-gray-700 hover:text-[#4A6CF7] transition-all duration-500 group ${
        scrolled ? "px-3 text-sm" : "px-4 text-sm"
      }`}
    >
      <span className="relative z-10">{children}</span>
      <span className="absolute inset-0 bg-gradient-to-r from-[#4A6CF7]/5 to-[#5B7FFF]/5 rounded-lg scale-0 group-hover:scale-100 transition-transform duration-300 origin-center" />
      <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-[#4A6CF7] to-[#5B7FFF] group-hover:w-3/4 transition-all duration-300 shadow-lg shadow-[#4A6CF7]/50" />
    </a>
  )
}

// Mobile Navigation Link Component
function MobileNavLink({ href, children, delay }: { href: string; children: React.ReactNode; delay: string }) {
  return (
    <a
      href={href}
      className={`text-sm font-medium text-gray-700 hover:text-[#4A6CF7] hover:bg-[#4A6CF7]/5 py-3 px-4 rounded-lg transition-all duration-300 animate-fade-in-up ${delay}`}
    >
      {children}
    </a>
  )
}
