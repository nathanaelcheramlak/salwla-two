import { Quote } from "lucide-react"

const testimonials = [
  {
    quote:
      "An absolutely incredible journey through Ethiopia. The attention to detail and local knowledge made all the difference. Highly recommended!",
    name: "Sarah Mitchell",
    location: "United Kingdom",
  },
  {
    quote:
      "From Lalibela to the Simien Mountains, every moment was perfectly orchestrated. The guides were knowledgeable and passionate.",
    name: "James Chen",
    location: "United States",
  },
  {
    quote:
      "The best tour operator in Ethiopia! They transformed our trip into an unforgettable adventure filled with authentic experiences.",
    name: "Maria Rodriguez",
    location: "Spain",
  },
]

export function Testimonials() {
  return (
    <section className="py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-foreground mb-6">
            What Our <span className="text-accent">Travelers Say</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Hear from those who have experienced the magic of Ethiopia with us.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="relative p-8 rounded-3xl bg-secondary/50 border border-border hover:border-accent/30 transition-all duration-500 hover:shadow-xl hover:shadow-foreground/5"
            >
              <Quote className="w-10 h-10 text-accent/20 mb-6" />
              <p className="text-foreground/80 leading-relaxed mb-8 italic">"{testimonial.quote}"</p>
              <div>
                <p className="font-semibold text-foreground">{testimonial.name}</p>
                <p className="text-sm text-muted-foreground">{testimonial.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
