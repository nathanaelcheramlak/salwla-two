"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
import { cn } from "@/lib/utils"

export function Header() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled ? "bg-background/80 backdrop-blur-xl border-b border-border shadow-sm" : "bg-transparent",
      )}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-accent to-accent/30 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
            <span className="text-xs font-bold tracking-widest text-accent-foreground">ST</span>
          </div>
          <div className="leading-tight">
            <div className="text-sm font-semibold tracking-[0.2em] uppercase text-foreground">Sawla Tours</div>
            <div className="text-xs text-muted-foreground">Ethiopia • Journeys & Films</div>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-10">
          {["Our Story", "Tours", "Films", "FAQs"].map((item) => (
            <Link
              key={item}
              href={`#${item.toLowerCase().replace(" ", "-")}`}
              className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors relative group"
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-accent transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        <Link
          href="https://www.sawlatours.com/contact"
          className="hidden sm:inline-flex items-center px-6 py-2.5 rounded-full text-sm font-medium border border-border bg-background hover:bg-secondary transition-all duration-300 hover:shadow-lg"
        >
          Plan a Journey
        </Link>
      </div>
    </header>
  )
}
