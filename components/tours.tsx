import Link from "next/link"
import { ArrowRight, Check } from "lucide-react"

const tourFeatures = [
  { text: "Custom tour packages", highlight: "tailored to your interests" },
  { text: "Expert local guides", highlight: "with deep cultural knowledge" },
  { text: "Luxury accommodations", highlight: "and premium experiences" },
  { text: "Historical sites, adventure tours,", highlight: "and cultural expeditions" },
]

export function Tours() {
  return (
    <section id="tours" className="py-32 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="space-y-8 order-2 lg:order-1">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-foreground">
                <span className="text-accent">Sawla Tours</span>
              </h2>
              <div className="w-20 h-1 bg-accent/30 rounded-full" />
            </div>

            <p className="text-lg text-muted-foreground leading-relaxed">
              Your gateway to Ethiopia's wonders. We craft bespoke journeys that immerse you in the country's rich
              history, vibrant culture, and breathtaking landscapes.
            </p>

            <ul className="space-y-4">
              {tourFeatures.map((feature, index) => (
                <li key={index} className="flex items-start gap-4">
                  <div className="p-1 rounded-full bg-accent/10 mt-1">
                    <Check className="w-4 h-4 text-accent" />
                  </div>
                  <span className="text-foreground">
                    <strong>{feature.text}</strong> <span className="text-muted-foreground">{feature.highlight}</span>
                  </span>
                </li>
              ))}
            </ul>

            <Link
              href="https://www.sawlatours.com/tours"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-accent text-accent-foreground font-medium hover:bg-accent/90 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              Explore Tours
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Image */}
          <div className="relative group order-1 lg:order-2">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-muted">
              <img
                src="/luxury-safari-jeep-ethiopian-landscape-mountains-g.jpg"
                alt="Sawla Tours Premium Travel"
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
