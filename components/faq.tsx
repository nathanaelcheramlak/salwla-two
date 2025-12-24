"use client"

import { useState } from "react"
import { Plus, Minus } from "lucide-react"
import { cn } from "@/lib/utils"

const faqs = [
  {
    question: "Why did Ethio Renaissance Tours rebrand to Sawla Tours?",
    answer:
      "We rebranded to Sawla Tours to better reflect our Ethiopian heritage and our commitment to authentic, premium travel experiences. 'Sawla' represents our deep roots in Ethiopian culture and our vision for the future of travel in Ethiopia.",
  },
  {
    question: "Will my existing booking with Ethio Renaissance Tours be honored?",
    answer:
      "All bookings, commitments, and agreements made under Ethio Renaissance Tours remain fully valid and will be honored by Sawla Tours. Your travel experience will continue seamlessly with the same dedication and quality you expect.",
  },
  {
    question: "What services does Sawla Tours offer?",
    answer:
      "Sawla Tours offers comprehensive Ethiopia travel services including custom tour packages, cultural expeditions, historical site visits, adventure tours, and luxury travel experiences. We specialize in creating bespoke itineraries tailored to your interests.",
  },
  {
    question: "What is Sawla Films?",
    answer:
      "Sawla Films is our documentary production division that creates award-winning films showcasing Ethiopia's rich culture, history, and natural beauty. Our films have been featured internationally and help promote Ethiopian heritage worldwide.",
  },
  {
    question: "How can I contact Sawla Tours?",
    answer:
      "You can reach us via email at info@sawlatours.com, visit our website at www.sawlatours.com, or connect with us on social media. Our team is ready to help you plan your perfect Ethiopian adventure.",
  },
  {
    question: "Does Sawla Tours maintain the same quality standards as Ethio Renaissance Tours?",
    answer:
      "Yes, and we've enhanced them! Sawla Tours maintains the same trusted quality and expertise that Ethio Renaissance Tours was known for, while introducing new premium services and experiences to exceed your expectations.",
  },
  {
    question: "What makes Sawla Tours different from other tour operators?",
    answer:
      "Sawla Tours combines deep local expertise, personalized service, and a commitment to authentic experiences. Our team's intimate knowledge of Ethiopia, combined with our documentary filmmaking expertise, allows us to offer unique perspectives and unforgettable journeys.",
  },
  {
    question: "What destinations does Sawla Tours cover in Ethiopia?",
    answer:
      "We cover all major Ethiopian destinations including Lalibela, Axum, Gondar, Simien Mountains, Danakil Depression, Omo Valley, Harar, and many more. We also offer off-the-beaten-path experiences for adventurous travelers.",
  },
  {
    question: "How do I book a tour with Sawla Tours?",
    answer:
      "Booking is easy! Contact us through our website, email, or phone. Our travel consultants will work with you to create a customized itinerary that matches your interests, budget, and schedule. We handle all the details for a seamless experience.",
  },
]

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faqs" className="py-32 bg-secondary/30">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-foreground mb-6">
            Frequently Asked <span className="text-accent">Questions</span>
          </h2>
          <p className="text-lg text-muted-foreground">Everything you need to know about our rebrand and services.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={cn(
                "rounded-2xl border border-border bg-background overflow-hidden transition-all duration-300",
                openIndex === index && "border-accent/30 shadow-lg shadow-foreground/5",
              )}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-secondary/50 transition-colors"
              >
                <span className="font-medium text-foreground pr-4">{faq.question}</span>
                <div
                  className={cn(
                    "p-2 rounded-full transition-all duration-300",
                    openIndex === index ? "bg-accent text-accent-foreground" : "bg-secondary",
                  )}
                >
                  {openIndex === index ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                </div>
              </button>
              <div
                className={cn(
                  "overflow-hidden transition-all duration-300",
                  openIndex === index ? "max-h-96" : "max-h-0",
                )}
              >
                <p className="px-6 pb-6 text-muted-foreground leading-relaxed">{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
