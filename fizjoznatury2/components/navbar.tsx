"use client"

import * as React from "react"
import Link from "next/link"
import { Menu, X, Instagram, Facebook, Phone, ArrowUpRight } from "lucide-react"
import { services } from "@/lib/services-data"
import { Button } from "@/components/ui/button"

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false)

  return (
    <>
      {/* Fixed Social Icons - Desktop */}
      <div className="fixed right-8 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col gap-2">
        <a 
          href="https://instagram.com" 
          target="_blank" 
          rel="noopener noreferrer"
          className="w-12 h-12 rounded-full bg-card border border-border flex items-center justify-center hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300 shadow-sm"
          aria-label="Instagram"
        >
          <Instagram className="h-5 w-5" />
        </a>
        <a 
          href="https://facebook.com" 
          target="_blank" 
          rel="noopener noreferrer"
          className="w-12 h-12 rounded-full bg-card border border-border flex items-center justify-center hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300 shadow-sm"
          aria-label="Facebook"
        >
          <Facebook className="h-5 w-5" />
        </a>
        <a 
          href="tel:660222440"
          className="w-12 h-12 rounded-full bg-accent text-accent-foreground flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all duration-300 shadow-sm"
          aria-label="Zadzwoń"
        >
          <Phone className="h-5 w-5" />
        </a>
      </div>

      {/* Fixed Social Icons - Mobile */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex lg:hidden items-center gap-2 bg-card/90 backdrop-blur-md border border-border rounded-full px-2 py-2 shadow-lg">
        <a 
          href="https://instagram.com" 
          target="_blank" 
          rel="noopener noreferrer"
          className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-muted transition-colors"
          aria-label="Instagram"
        >
          <Instagram className="h-5 w-5" />
        </a>
        <a 
          href="https://facebook.com" 
          target="_blank" 
          rel="noopener noreferrer"
          className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-muted transition-colors"
          aria-label="Facebook"
        >
          <Facebook className="h-5 w-5" />
        </a>
        <div className="w-px h-6 bg-border" />
        <a 
          href="tel:660222440"
          className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary text-primary-foreground text-sm font-medium"
        >
          <Phone className="h-4 w-4" />
          Zadzwoń
        </a>
      </div>

      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-40">
        <div className="mx-4 mt-4 md:mx-8 md:mt-6">
          <div className="bg-card/80 backdrop-blur-xl border border-border rounded-2xl shadow-sm">
            <div className="flex items-center justify-between px-4 md:px-6 h-16 md:h-20">
              {/* Logo */}
              <Link href="/" className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                  <span className="text-primary-foreground font-serif text-lg italic">F</span>
                </div>
                <div className="hidden sm:block">
                  <span className="text-lg font-serif tracking-tight">Fizjo z Natury</span>
                </div>
              </Link>

              {/* Desktop Nav */}
              <nav className="hidden md:flex items-center gap-1">
                {[
                  { href: "/", label: "Strona główna" },
                  { href: "/o-mnie", label: "O mnie" },
                  { href: "#uslugi", label: "Usługi" },
                  { href: "/kontakt", label: "Kontakt" },
                ].map((item) => (
                  <Link 
                    key={item.href}
                    href={item.href} 
                    className="px-4 py-2 rounded-full text-sm text-foreground/70 hover:text-foreground hover:bg-muted transition-all"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>

              {/* CTA & Menu */}
              <div className="flex items-center gap-2">
                <Button asChild className="hidden md:flex rounded-full">
                  <a href="tel:660222440">
                    Umów wizytę
                  </a>
                </Button>
                <button 
                  onClick={() => setIsOpen(!isOpen)}
                  className="md:hidden w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-muted transition-colors"
                  aria-label={isOpen ? "Zamknij menu" : "Otwórz menu"}
                >
                  {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="fixed inset-0 z-50 bg-background">
          {/* Header */}
          <div className="mx-4 mt-4">
            <div className="bg-card border border-border rounded-2xl">
              <div className="flex items-center justify-between px-4 h-16">
                <Link href="/" onClick={() => setIsOpen(false)} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                    <span className="text-primary-foreground font-serif text-lg italic">F</span>
                  </div>
                  <span className="text-lg font-serif tracking-tight">Fizjo z Natury</span>
                </Link>
                <button 
                  onClick={() => setIsOpen(false)}
                  className="w-10 h-10 rounded-full border border-border flex items-center justify-center"
                  aria-label="Zamknij menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Menu Content */}
          <div className="px-4 py-8 h-[calc(100vh-100px)] overflow-y-auto pb-32">
            <nav className="space-y-2 mb-12">
              {[
                { href: "/", label: "Strona główna" },
                { href: "/o-mnie", label: "O mnie" },
                { href: "/kontakt", label: "Kontakt" },
              ].map((item) => (
                <Link 
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-between py-4 px-4 rounded-xl hover:bg-muted transition-colors group"
                >
                  <span className="text-2xl font-serif">{item.label}</span>
                  <ArrowUpRight className="h-5 w-5 text-muted-foreground group-hover:text-foreground transition-colors" />
                </Link>
              ))}
            </nav>

            {/* Services Grid */}
            <div className="space-y-4">
              <p className="text-xs uppercase tracking-widest text-muted-foreground px-4">Usługi</p>
              <div className="grid grid-cols-2 gap-2">
                {services.map((service) => (
                  <Link 
                    key={service.slug}
                    href={`/uslugi/${service.slug}`}
                    onClick={() => setIsOpen(false)}
                    className="p-4 rounded-xl border border-border hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all group"
                  >
                    <span className="text-sm font-medium line-clamp-2">{service.title}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
