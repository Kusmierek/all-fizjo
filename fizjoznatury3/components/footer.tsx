import Link from "next/link"
import { SocialLinks } from "@/components/social-links"

const services = [
  { name: "Diagnostyka", href: "/uslugi/diagnostyka" },
  { name: "Terapia Manualna", href: "/uslugi/terapia-manualna" },
  { name: "Terapia Czaszkowo-Krzyzowa", href: "/uslugi/terapia-czaszkowo-krzyzowa" },
  { name: "Masaz Breussa", href: "/uslugi/masaz-breussa" },
  { name: "Funkcjonalna Terapia Trzewi", href: "/uslugi/funkcjonalna-terapia-trzewi" },
  { name: "Hirudoterapia Medyczna", href: "/uslugi/hirudoterapia" },
  { name: "Banki w Fizjoterapii", href: "/uslugi/banki" },
]

const quickLinks = [
  { name: "Strona Glowna", href: "/" },
  { name: "O Mnie", href: "/#o-mnie" },
  { name: "Uslugi", href: "/#uslugi" },
  { name: "Kontakt", href: "/#kontakt" },
]

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      {/* Main Footer */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <Link href="/" className="inline-block mb-6">
              <div className="flex items-center gap-3">
                <span className="font-serif text-5xl font-semibold text-accent">F</span>
                <div>
                  <p className="font-serif text-2xl font-medium">Fizjo z Natury</p>
                  <p className="text-sm text-background/60">Magdalena Batruch-Skoczypiec</p>
                </div>
              </div>
            </Link>
            <p className="text-background/70 leading-relaxed mb-8 max-w-sm">
              Profesjonalna fizjoterapia w domu pacjenta. Kompleksowa diagnostyka 
              i terapia z indywidualnym podejsciem do kazdego przypadku.
            </p>
            <SocialLinks iconSize="md" variant="footer" />
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm tracking-[0.15em] uppercase font-medium mb-6">Nawigacja</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-background/70 hover:text-accent transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="text-sm tracking-[0.15em] uppercase font-medium mb-6">Uslugi</h3>
            <ul className="space-y-3">
              {services.slice(0, 5).map((service) => (
                <li key={service.href}>
                  <Link
                    href={service.href}
                    className="text-background/70 hover:text-accent transition-colors"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-2">
            <h3 className="text-sm tracking-[0.15em] uppercase font-medium mb-6">Kontakt</h3>
            <ul className="space-y-4">
              <li>
                <p className="text-xs text-background/50 mb-1">Telefon</p>
                <a href="tel:+48660222440" className="text-background/90 hover:text-accent transition-colors font-medium">
                  660 222 440
                </a>
              </li>
              <li>
                <p className="text-xs text-background/50 mb-1">Email</p>
                <a href="mailto:kontakt@fizjoznatury.pl" className="text-background/90 hover:text-accent transition-colors text-sm">
                  kontakt@fizjoznatury.pl
                </a>
              </li>
              <li>
                <p className="text-xs text-background/50 mb-1">Strona</p>
                <a href="https://fizjoznatury.pl" className="text-background/90 hover:text-accent transition-colors text-sm">
                  fizjoznatury.pl
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-background/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-background/50">
              {new Date().getFullYear()} Fizjo z Natury. Wszelkie prawa zastrzezone.
            </p>
            <p className="text-sm text-background/50">
              Fizjoterapia w domu pacjenta
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
