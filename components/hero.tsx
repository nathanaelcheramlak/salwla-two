import type React from "react"
import Link from "next/link"
import { ArrowRight, Star, MapPin, Film, Users } from "lucide-react"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-secondary/50 via-background to-background" />
      <div className="absolute top-20 right-0 w-[600px] h-[600px] bg-accent/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-secondary rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-secondary border border-border">
              <Star className="w-4 h-4 text-accent" fill="currentColor" />
              <span className="text-sm font-medium text-foreground/80">Ethiopia, crafted for the curious</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight text-foreground leading-[1.1]">
              Ethio Renaissance Tours is now <span className="text-accent">Sawla Tours</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed">
              Same trusted expertise. Same passionate team. A renewed promise to immerse you in Ethiopia's stories,
              landscapes, and living heritage.
            </p>

            <div className="flex flex-wrap gap-3">
              {["Private journeys", "Cultural guides", "Documentary storytelling"].map((chip) => (
                <span
                  key={chip}
                  className="px-4 py-2 rounded-full bg-background border border-border text-sm font-medium text-muted-foreground"
                >
                  {chip}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-4 pt-4">
              <Link
                href="https://www.sawlatours.com"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-accent text-accent-foreground font-medium hover:bg-accent/90 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              >
                Explore Sawla Tours
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="#our-story"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-background border border-border font-medium hover:bg-secondary transition-all duration-300"
              >
                Discover Our Story
              </Link>
            </div>
          </div>

          {/* Right Content - Stats Card */}
          <div className="relative">
            <div className="bg-background border border-border rounded-3xl p-8 shadow-2xl shadow-foreground/5">
              <div className="text-xs font-semibold tracking-[0.2em] uppercase text-muted-foreground mb-6">
                Travel with Sawla
              </div>

              <div className="grid gap-4">
                <StatCard
                  icon={<Users className="w-5 h-5 text-accent" />}
                  title="15+ years"
                  description="Curating Ethiopia for discerning travelers"
                />
                <StatCard
                  icon={<MapPin className="w-5 h-5 text-accent" />}
                  title="Tailored itineraries"
                  description="Built around your pace, passions, and people"
                />
                <StatCard
                  icon={<Film className="w-5 h-5 text-accent" />}
                  title="Sawla Films"
                  description="Documentary storytellers behind every journey"
                />
              </div>

              <div className="mt-8 pt-6 border-t border-border grid grid-cols-3 gap-4">
                <MiniStat label="Journeys" value="Historic, cultural & wild" />
                <MiniStat label="Destinations" value="Lalibela, Simien & more" />
                <MiniStat label="Impact" value="Local teams & stories" />
              </div>
            </div>

            {/* Floating accent */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-accent/10 rounded-2xl -z-10" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-secondary rounded-2xl -z-10" />
          </div>
        </div>
      </div>
    </section>
  )
}

function StatCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode
  title: string
  description: string
}) {
  return (
    <div className="flex items-start gap-4 p-4 rounded-2xl bg-secondary/50 border border-border hover:border-accent/30 transition-colors">
      <div className="p-2 rounded-xl bg-background">{icon}</div>
      <div>
        <h4 className="font-semibold text-foreground">{title}</h4>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
    </div>
  )
}

function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-xs font-semibold text-foreground">{label}</div>
      <div className="text-xs text-muted-foreground">{value}</div>
    </div>
  )
}
