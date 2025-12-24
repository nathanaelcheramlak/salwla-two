import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function About() {
  return (
    <section id="our-story" className="py-32 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="relative group">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-muted">
              <img
                src="/ancient-rock-hewn-church-lalibela-ethiopia-golden-.jpg"
                alt="Lalibela Churches"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-6 -right-6 w-32 h-32 border border-accent/20 rounded-3xl -z-10" />
            <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-accent/5 rounded-3xl -z-10" />
          </div>

          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-foreground">
                A Legacy of <span className="text-accent">Excellence</span>
              </h2>
              <div className="w-20 h-1 bg-accent/30 rounded-full" />
            </div>

            <div className="space-y-6">
              <p className="text-lg text-muted-foreground leading-relaxed">
                For years, travelers worldwide have trusted us through our presence on the{" "}
                <strong className="text-foreground">Bradt Ethiopia Forum</strong> and beyond. Our reputation has been
                built on delivering unforgettable experiences that showcase the true essence of Ethiopia.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Now, as <strong className="text-foreground">Sawla Tours</strong>, we continue that legacy with an even
                deeper commitment to authentic, premium travel experiences that honor Ethiopian culture and heritage.
              </p>
            </div>

            <Link
              href="https://www.sawlatours.com/about"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-accent text-accent-foreground font-medium hover:bg-accent/90 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              Learn Our Story
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
