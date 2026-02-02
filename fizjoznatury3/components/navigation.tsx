"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { SocialLinks } from "@/components/social-links"

const navLinks = [
  { name: "Strona Glowna", href: "/" },
  { name: "Uslugi", href: "/#uslugi" },
  { name: "O Mnie", href: "/#o-mnie" },
  { name: "Kontakt", href: "/#kontakt" },
]

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="relative">
              <span className="font-serif text-3xl font-semibold text-primary">F</span>
              <span className="absolute -bottom-1 -right-1 w-2 h-2 rounded-full bg-accent" />
            </div>
            <div className="hidden sm:block">
              <p className="font-serif text-lg font-medium text-foreground leading-tight">Fizjo z Natury</p>
              <p className="text-xs text-muted-foreground">Magdalena Batruch-Skoczypiec</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-foreground hover:text-primary transition-colors relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300" />
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-6">
            <SocialLinks iconSize="sm" />
            <Link
              href="/#kontakt"
              className="bg-foreground text-background px-6 py-2.5 rounded-full text-sm font-medium hover:bg-primary transition-colors"
            >
              Umow Wizyte
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            className="lg:hidden p-2 text-foreground hover:text-primary transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Zamknij menu" : "Otworz menu"}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden fixed inset-0 top-20 bg-background z-50">
            <div className="flex flex-col h-full p-6">
              <div className="flex-1 flex flex-col justify-center space-y-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="font-serif text-4xl font-medium text-foreground hover:text-primary transition-colors py-4 border-b border-border"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
              
              <div className="space-y-6 pt-8 border-t border-border">
                <Link
                  href="/#kontakt"
                  className="block w-full bg-foreground text-background py-4 rounded-full text-center font-medium hover:bg-primary transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Umow Wizyte
                </Link>
                <div className="flex justify-center">
                  <SocialLinks iconSize="lg" />
                </div>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
