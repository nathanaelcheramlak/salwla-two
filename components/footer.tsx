import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <h3 className="text-xl font-semibold mb-4 text-accent">Sawla Tours</h3>
            <p className="text-background/60 leading-relaxed">Premium Ethiopia Travel Experiences.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-background">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { label: "Tours", href: "https://www.sawlatours.com/tours" },
                { label: "Films", href: "https://www.sawlatours.com/films" },
                { label: "About Us", href: "https://www.sawlatours.com/about" },
                { label: "Contact", href: "https://www.sawlatours.com/contact" },
              ].map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-background/60 hover:text-accent transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-background">Connect With Us</h4>
            <div className="flex gap-4 mb-4">
              <Link
                href="https://www.facebook.com/sawlatours"
                className="text-background/60 hover:text-accent transition-colors"
              >
                Facebook
              </Link>
              <Link
                href="https://www.instagram.com/sawlatours"
                className="text-background/60 hover:text-accent transition-colors"
              >
                Instagram
              </Link>
              <Link
                href="https://www.youtube.com/sawlafilms"
                className="text-background/60 hover:text-accent transition-colors"
              >
                YouTube
              </Link>
            </div>
            <p className="text-background/60">info@sawlatours.com</p>
          </div>
        </div>
        <div className="border-t border-background/10 pt-8 text-center">
          <p className="text-background/60 text-sm">
            © 2025 Sawla Tours (formerly Ethio Renaissance Tours). All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
