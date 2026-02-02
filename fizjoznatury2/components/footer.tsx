import Link from "next/link"
import { Instagram, Facebook, ArrowUpRight, Phone, Mail } from "lucide-react"
import { services } from "@/lib/services-data"

export function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      {/* Main Footer */}
      <div className="px-4 md:px-8 py-16 md:py-20">
        <div className="max-w-6xl mx-auto">
          {/* Top Row */}
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-12 mb-16">
            {/* Brand */}
            <div className="space-y-6 max-w-sm">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                  <span className="text-primary-foreground font-serif text-xl italic">F</span>
                </div>
                <div>
                  <h3 className="text-xl font-serif">Fizjo z Natury</h3>
                  <p className="text-xs text-muted-foreground">Magdalena Batruch-Skoczypiec</p>
                </div>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                Profesjonalna fizjoterapia w domu pacjenta. Naturalne metody, holistyczne podejście.
              </p>
              <div className="flex items-center gap-2">
                <a 
                  href="https://instagram.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-full border border-border flex items-center justify-center hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all"
                  aria-label="Instagram"
                >
                  <Instagram className="h-5 w-5" />
                </a>
                <a 
                  href="https://facebook.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-full border border-border flex items-center justify-center hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all"
                  aria-label="Facebook"
                >
                  <Facebook className="h-5 w-5" />
                </a>
              </div>
            </div>

            {/* Links */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-12">
              {/* Navigation */}
              <div className="space-y-4">
                <p className="text-xs uppercase tracking-widest text-muted-foreground">Menu</p>
                <nav className="space-y-3">
                  {[
                    { href: "/", label: "Strona główna" },
                    { href: "/o-mnie", label: "O mnie" },
                    { href: "/kontakt", label: "Kontakt" },
                  ].map((item) => (
                    <Link 
                      key={item.href}
                      href={item.href} 
                      className="block text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>
              </div>

              {/* Services */}
              <div className="space-y-4">
                <p className="text-xs uppercase tracking-widest text-muted-foreground">Usługi</p>
                <nav className="space-y-3">
                  {services.slice(0, 4).map((service) => (
                    <Link 
                      key={service.slug}
                      href={`/uslugi/${service.slug}`}
                      className="block text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {service.title}
                    </Link>
                  ))}
                  <Link 
                    href="#uslugi"
                    className="inline-flex items-center gap-1 text-sm text-primary hover:text-accent transition-colors"
                  >
                    Wszystkie <ArrowUpRight className="h-3 w-3" />
                  </Link>
                </nav>
              </div>

              {/* Contact */}
              <div className="space-y-4 col-span-2 md:col-span-1">
                <p className="text-xs uppercase tracking-widest text-muted-foreground">Kontakt</p>
                <div className="space-y-3">
                  <a href="tel:660222440" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
                    <Phone className="h-4 w-4" /> 660 222 440
                  </a>
                  <a href="mailto:kontakt@fizjoznatury.pl" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
                    <Mail className="h-4 w-4" /> kontakt@fizjoznatury.pl
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Large Name */}
          <div className="py-12 border-t border-border overflow-hidden">
            <p className="text-[12vw] md:text-[8vw] font-serif text-muted/30 leading-none text-center whitespace-nowrap">
              Fizjo z Natury
            </p>
          </div>

          {/* Bottom */}
          <div className="pt-8 border-t border-border flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-sm text-muted-foreground">
            <p>© {new Date().getFullYear()} Fizjo z Natury. Wszelkie prawa zastrzeżone.</p>
            <a href="https://fizjoznatury.pl" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">
              fizjoznatury.pl
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
