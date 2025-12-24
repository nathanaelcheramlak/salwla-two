import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Features } from "@/components/features"
import { Tours } from "@/components/tours"
import { Films } from "@/components/films"
import { Culture } from "@/components/culture"
import { Testimonials } from "@/components/testimonials"
import { FAQ } from "@/components/faq"
import { FooterCTA } from "@/components/footer-cta"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <About />
      <Features />
      <Tours />
      <Films />
      <Culture />
      <Testimonials />
      <FAQ />
      <FooterCTA />
      <Footer />
    </main>
  )
}
