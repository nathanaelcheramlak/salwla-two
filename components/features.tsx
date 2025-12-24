import { Trophy, MessageCircle, Sparkles } from "lucide-react"

const features = [
  {
    icon: Trophy,
    title: "Proven Excellence",
    description: "Years of delivering unforgettable Ethiopian experiences to travelers from around the globe.",
  },
  {
    icon: MessageCircle,
    title: "Community Trust",
    description: "Recognized and recommended on the Bradt Ethiopia Forum by fellow travelers and experts.",
  },
  {
    icon: Sparkles,
    title: "Authentic Experiences",
    description: "Deep local knowledge and cultural expertise that brings Ethiopia to life.",
  },
]

export function Features() {
  return (
    <section className="py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-foreground mb-6">
            Why <span className="text-accent">Sawla Tours</span>?
          </h2>
          <p className="text-lg text-muted-foreground">
            Experience the difference that deep local knowledge and passionate service make.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative p-8 rounded-3xl bg-secondary/50 border border-border hover:border-accent/30 transition-all duration-500 hover:shadow-xl hover:shadow-foreground/5 hover:-translate-y-2"
            >
              <div className="mb-6 inline-flex p-4 rounded-2xl bg-background border border-border group-hover:border-accent/30 transition-colors">
                <feature.icon className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>

              {/* Hover accent */}
              <div className="absolute top-0 left-0 w-full h-1 bg-accent/0 group-hover:bg-accent/50 rounded-t-3xl transition-colors" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
