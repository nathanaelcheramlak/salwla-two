import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function Culture() {
  return (
    <section className="py-32 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="space-y-8 order-2 lg:order-1">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-foreground">
                Immersive <span className="text-accent">Cultural Experiences</span>
              </h2>
              <div className="w-20 h-1 bg-accent/30 rounded-full" />
            </div>

            <div className="space-y-6">
              <p className="text-lg text-muted-foreground leading-relaxed">
                Connect with Ethiopia's vibrant traditions, ancient rituals, and warm hospitality. Our tours go beyond
                sightseeing to create meaningful cultural exchanges.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                From traditional coffee ceremonies to festival celebrations, experience the authentic heart of Ethiopian
                culture with guides who live and breathe these traditions.
              </p>
            </div>

            <Link
              href="https://www.sawlatours.com/cultural-tours"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-accent text-accent-foreground font-medium hover:bg-accent/90 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              Discover Cultural Tours
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Image */}
          <div className="relative group order-1 lg:order-2">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-muted">
              <img
                src="/ethiopian-coffee-ceremony-traditional-culture-colo.jpg"
                alt="Ethiopian Cultural Experience"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="absolute -top-6 -left-6 w-32 h-32 border border-accent/20 rounded-3xl -z-10" />
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-accent/5 rounded-3xl -z-10" />
          </div>
        </div>
      </div>
    </section>
  )
}
