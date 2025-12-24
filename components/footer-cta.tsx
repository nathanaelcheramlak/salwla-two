import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function FooterCTA() {
  return (
    <section className="py-32 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-accent/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-secondary rounded-full blur-3xl" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-foreground mb-6">
          Ready to Discover <span className="text-accent">Ethiopia</span>?
        </h2>
        <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
          Let us craft your perfect Ethiopian adventure. From ancient wonders to natural beauty, your journey begins
          here.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link
            href="https://www.sawlatours.com/contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-accent text-accent-foreground font-medium hover:bg-accent/90 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
          >
            Start Planning Your Trip
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="https://www.sawlatours.com/tours"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-background border border-border font-medium hover:bg-secondary transition-all duration-300"
          >
            Browse Our Tours
          </Link>
        </div>
      </div>
    </section>
  )
}
