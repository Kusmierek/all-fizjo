"use client"

import Link from "next/link"
import { ArrowRight, Phone } from "lucide-react"
import { SocialLinks } from "@/components/social-links"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col">
      {/* Main Hero Content */}
      <div className="flex-1 flex items-center pt-20 pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column - Main Content */}
            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-6">
                <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-medium text-foreground leading-[0.95] tracking-tight text-balance">
                  Fizjoterapia
                  <br />
                  <span className="text-primary">w domu</span>
                  <br />
                  pacjenta
                </h1>
                
                <p className="text-muted-foreground text-lg sm:text-xl leading-relaxed max-w-xl">
                  Kompleksowa diagnostyka i terapia w zaciszu Twojego domu. 
                  Holistyczne podejscie do zdrowia laczace tradycyjne metody 
                  z nowoczesnymi technikami.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
                <Link
                  href="/#kontakt"
                  className="group inline-flex items-center gap-3 bg-foreground text-background px-8 py-4 rounded-full font-medium hover:bg-primary transition-colors"
                >
                  Umow wizyte
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                
                <a 
                  href="tel:+48660222440"
                  className="inline-flex items-center gap-3 text-foreground hover:text-primary transition-colors"
                >
                  <span className="w-12 h-12 rounded-full border-2 border-current flex items-center justify-center">
                    <Phone className="w-5 h-5" />
                  </span>
                  <span className="font-medium">660 222 440</span>
                </a>
              </div>

              <SocialLinks iconSize="md" />
            </div>

            {/* Right Column - Image */}
            <div className="lg:col-span-5 relative">
              <div className="aspect-[3/4] rounded-3xl overflow-hidden bg-muted relative">
                <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-transparent to-accent/10" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                      <svg className="w-10 h-10 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                    </div>
                    <p className="text-muted-foreground text-sm">Zdjecie terapeuty</p>
                  </div>
                </div>
              </div>
              
              {/* Floating Badge */}
              <div className="absolute -bottom-6 -left-6 bg-accent text-accent-foreground px-6 py-4 rounded-2xl shadow-lg">
                <p className="text-3xl font-serif font-semibold">15+</p>
                <p className="text-sm opacity-90">lat doswiadczenia</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Ticker */}
      <div className="border-t border-border overflow-hidden py-4 bg-card">
        <div className="animate-marquee whitespace-nowrap flex items-center gap-8">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex items-center gap-8 text-sm text-muted-foreground">
              <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary" /> Diagnostyka</span>
              <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary" /> Terapia manualna</span>
              <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary" /> Terapia czaszkowo-krzyzowa</span>
              <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary" /> Rozluznianie miesniowo-powieziowe</span>
              <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary" /> Funkcjonalna Terapia Trzewi</span>
              <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary" /> Fizjoterapia neurologiczna</span>
              <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary" /> Masaz Breussa</span>
              <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary" /> Banki w fizjoterapii</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
