import Link from "next/link"
import { ArrowRight, Check } from "lucide-react"

const filmFeatures = [
  { text: "Internationally recognized", highlight: "documentary productions" },
  { text: "Cultural heritage", highlight: "and historical documentaries" },
  { text: "Professional filmmaking", highlight: "and production services" },
  { text: "Showcasing Ethiopia's beauty", highlight: "to the world" },
]

export function Films() {
  return (
    <section id="films" className="py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="relative group">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-muted">
              <img
                src="/professional-film-camera-documentary-crew-ethiopia.jpg"
                alt="Sawla Films Documentary"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="absolute -top-6 -right-6 w-32 h-32 border border-accent/20 rounded-3xl -z-10" />
            <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-accent/5 rounded-3xl -z-10" />
          </div>

          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-foreground">
                <span className="text-accent">Sawla Films</span>
              </h2>
              <div className="w-20 h-1 bg-accent/30 rounded-full" />
            </div>

            <p className="text-lg text-muted-foreground leading-relaxed">
              Award-winning documentary films that capture the essence of Ethiopia. Our cinematic storytelling brings
              Ethiopian culture and heritage to global audiences.
            </p>

            <ul className="space-y-4">
              {filmFeatures.map((feature, index) => (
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
              href="https://www.sawlatours.com/films"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-accent text-accent-foreground font-medium hover:bg-accent/90 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              View Films
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
