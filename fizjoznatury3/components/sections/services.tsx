"use client"

import Link from "next/link"
import { Plus } from "lucide-react"
import { useState } from "react"

const services = [
  {
    id: "01",
    title: "Diagnostyka",
    description: "Kompleksowa ocena stanu zdrowia, analiza postawy i funkcji ruchu. Podstawa skutecznej terapii.",
    href: "/uslugi/diagnostyka",
  },
  {
    id: "02",
    title: "Terapia Manualna",
    description: "Specjalistyczne techniki reczne przywracajace prawidlowa funkcje stawow, miesni i wiazadel.",
    href: "/uslugi/terapia-manualna",
  },
  {
    id: "03",
    title: "Terapia Czaszkowo-Krzyzowa",
    description: "Delikatna metoda przywracajaca rownowage ukladu nerwowego i zmniejszajaca napiecia w ciele.",
    href: "/uslugi/terapia-czaszkowo-krzyzowa",
  },
  {
    id: "04",
    title: "Masaz Breussa",
    description: "Lagodny masaz kregoslupa z uzyciem naturalnego oleju, regenerujacy krazki miedzykregowe.",
    href: "/uslugi/masaz-breussa",
  },
  {
    id: "05",
    title: "Funkcjonalna Terapia Trzewi",
    description: "Praca z narzadami wewnetrznymi, wspomaga trawienie i ogolne funkcjonowanie organizmu.",
    href: "/uslugi/funkcjonalna-terapia-trzewi",
  },
  {
    id: "06",
    title: "Hirudoterapia Medyczna",
    description: "Naturalna metoda wykorzystujaca pijawki lekarskie do oczyszczenia i regeneracji organizmu.",
    href: "/uslugi/hirudoterapia",
  },
  {
    id: "07",
    title: "Banki w Fizjoterapii",
    description: "Terapia bankowa poprawiajaca krazenie, zmniejszajaca bol i napiecie miesniowe.",
    href: "/uslugi/banki",
  },
]

export function ServicesSection() {
  const [expandedId, setExpandedId] = useState<string | null>(null)

  return (
    <section id="uslugi" className="py-24 lg:py-32 bg-card">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16">
          <div>
            <p className="text-sm tracking-[0.2em] uppercase text-primary mb-4">Moje uslugi</p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-foreground text-balance">
              Kompleksowa opieka
              <br />
              dla Twojego ciala
            </h2>
          </div>
          <p className="text-muted-foreground text-lg max-w-md leading-relaxed">
            Oferuje szeroki zakres terapii dopasowanych do indywidualnych potrzeb. 
            Kazda metoda jest starannie dobierana.
          </p>
        </div>

        {/* Services Accordion */}
        <div className="divide-y divide-border border-t border-b border-border">
          {services.map((service) => (
            <div
              key={service.id}
              className="group"
            >
              <button
                onClick={() => setExpandedId(expandedId === service.id ? null : service.id)}
                className="w-full py-6 lg:py-8 flex items-center justify-between gap-4 text-left hover:bg-background/50 transition-colors px-2 -mx-2 rounded-lg"
              >
                <div className="flex items-center gap-6 lg:gap-10">
                  <span className="text-sm text-muted-foreground font-mono">{service.id}</span>
                  <h3 className="font-serif text-xl sm:text-2xl lg:text-3xl font-medium text-foreground group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                </div>
                <span className={`w-10 h-10 rounded-full border-2 border-border flex items-center justify-center transition-all duration-300 ${expandedId === service.id ? 'bg-primary border-primary rotate-45' : 'group-hover:border-primary'}`}>
                  <Plus className={`w-5 h-5 transition-colors ${expandedId === service.id ? 'text-primary-foreground' : 'text-foreground'}`} />
                </span>
              </button>
              
              <div className={`overflow-hidden transition-all duration-300 ${expandedId === service.id ? 'max-h-40 opacity-100 pb-6' : 'max-h-0 opacity-0'}`}>
                <div className="pl-12 lg:pl-20 pr-16">
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {service.description}
                  </p>
                  <Link 
                    href={service.href}
                    className="inline-flex items-center gap-2 text-primary font-medium hover:underline"
                  >
                    Dowiedz sie wiecej
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
