"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Phone,
  MapPin,
  Clock,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { services } from "@/lib/services-data";
import { useRef } from "react";

export default function HomePage() {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <div className="flex flex-col pb-24 lg:pb-0">
      <section className="min-h-screen pt-28 md:pt-36 pb-12 px-4 md:px-8 flex flex-col">
        <div className="flex-1 flex flex-col justify-center max-w-6xl mx-auto w-full">
          <div className="mb-8 animate-fade-in">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm">
              <Sparkles className="h-4 w-4" />
              Fizjoterapia w domu pacjenta
            </span>
          </div>

          {/* Main Title */}
          <div className="space-y-6 mb-12">
            <h1
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-serif leading-[0.9] tracking-tight animate-slide-up"
              style={{ opacity: 0 }}
            >
              Naturalna
              <br />
              droga do
              <br />
              <span className="text-primary">zdrowia</span>
            </h1>
          </div>

          {/* Bottom Row */}
          <div className="grid md:grid-cols-2 gap-8 items-end">
            {/* Description */}
            <div
              className="space-y-6 animate-slide-up delay-200"
              style={{ opacity: 0 }}
            >
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-md">
                Holistyczne podejście do zdrowia z wykorzystaniem naturalnych
                metod terapii. Profesjonalna opieka w komforcie Twojego domu.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button asChild size="lg" className="rounded-full h-14 px-8">
                  <a href="tel:660222440">
                    <Phone className="mr-2 h-5 w-5" />
                    660 222 440
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="rounded-full h-14 px-8 bg-transparent"
                >
                  <Link href="/o-mnie">
                    Poznaj mnie
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>

            {/* Stats */}
            <div
              className="flex justify-end gap-12 animate-slide-up delay-300"
              style={{ opacity: 0 }}
            >
              {[
                { value: "10+", label: "Lat praktyki" },
                { value: "1000+", label: "Pacjentów" },
              ].map((stat) => (
                <div key={stat.label} className="text-right">
                  <p className="text-4xl md:text-5xl font-serif text-primary">
                    {stat.value}
                  </p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="uslugi" className="py-20 md:py-32">
        <div className="px-4 md:px-8 mb-12">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
              <div>
                <p className="text-sm text-muted-foreground mb-3">
                  Oferta terapeutyczna
                </p>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif">
                  Nasze <span className="text-primary">usługi</span>
                </h2>
              </div>
              <p className="text-muted-foreground max-w-sm">
                Szeroki zakres metod terapeutycznych dopasowanych do
                indywidualnych potrzeb pacjenta.
              </p>
            </div>
          </div>
        </div>

        {/* Horizontal Scroll Cards */}
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto px-4 md:px-8 pb-4 snap-x snap-mandatory scrollbar-hide"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {/* Spacer */}
          <div className="shrink-0 w-[calc((100vw-1152px)/2)] hidden xl:block" />

          {services.map((service, index) => (
            <Link
              key={service.slug}
              href={`/uslugi/${service.slug}`}
              className="group shrink-0 w-[320px] md:w-[380px] snap-start"
            >
              <div className="h-full bg-card border border-border rounded-3xl p-6 md:p-8 hover:border-primary hover:shadow-lg transition-all duration-300 flex flex-col">
                {/* Number */}
                <span className="text-xs text-muted-foreground mb-6">
                  0{index + 1}
                </span>

                {/* Icon Placeholder */}
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                  <span className="text-2xl font-serif text-primary">
                    {service.title.charAt(0)}
                  </span>
                </div>

                {/* Content */}
                <h3 className="text-xl md:text-2xl font-serif mb-3 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-6 flex-1 line-clamp-3">
                  {service.shortDescription}
                </p>

                {/* Link */}
                <div className="flex items-center gap-2 text-primary text-sm font-medium">
                  Dowiedz się więcej
                  <ArrowUpRight className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </div>
            </Link>
          ))}

          {/* CTA Card */}
          <div className="shrink-0 w-[320px] md:w-[380px] snap-start">
            <div className="h-full bg-primary rounded-3xl p-6 md:p-8 flex flex-col justify-between text-primary-foreground">
              <div>
                <span className="text-xs text-primary-foreground/60 mb-6 block">
                  Kontakt
                </span>
                <h3 className="text-2xl md:text-3xl font-serif mb-4">
                  Umów wizytę domową
                </h3>
                <p className="text-primary-foreground/70 text-sm leading-relaxed">
                  Zadzwoń i umów się na wizytę. Dojadę do Ciebie i przeprowadzę
                  terapię w komforcie Twojego domu.
                </p>
              </div>
              <Button
                asChild
                variant="secondary"
                size="lg"
                className="w-full rounded-full mt-8"
              >
                <a href="tel:660222440">
                  <Phone className="mr-2 h-5 w-5" />
                  Zadzwoń teraz
                </a>
              </Button>
            </div>
          </div>

          {/* Spacer */}
          <div className="shrink-0 w-4 md:w-8 xl:w-[calc((100vw-1152px)/2)]" />
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 md:py-32 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Image */}
            <div className="relative">
              <div className="aspect-[4/5] rounded-3xl bg-gradient-to-br from-primary/5 via-muted to-accent/5 overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-40 h-40 mx-auto rounded-full border-2 border-primary/20 flex items-center justify-center mb-6">
                      <span className="text-7xl font-serif text-primary italic">
                        M
                      </span>
                    </div>
                    <p className="font-serif text-2xl">Magdalena</p>
                    <p className="text-sm text-muted-foreground">
                      Batruch-Skoczypiec
                    </p>
                  </div>
                </div>
              </div>
              {/* Floating Badge */}
              <div className="absolute -bottom-6 -right-6 md:bottom-8 md:-right-8 bg-accent text-accent-foreground px-6 py-4 rounded-2xl shadow-xl">
                <p className="text-3xl font-serif">10+</p>
                <p className="text-sm">lat doświadczenia</p>
              </div>
            </div>

            {/* Content */}
            <div className="space-y-8">
              <div>
                <p className="text-sm text-muted-foreground mb-3">O mnie</p>
                <h2 className="text-4xl md:text-5xl font-serif leading-tight">
                  Pasja do <span className="text-primary">pomagania</span>{" "}
                  ludziom
                </h2>
              </div>

              <p className="text-lg text-muted-foreground leading-relaxed">
                Jestem certyfikowanym fizjoterapeutą z wieloletnim
                doświadczeniem. Wierzę w holistyczne podejście do zdrowia, gdzie
                traktuję człowieka jako całość - ciało, umysł i duszę.
              </p>

              {/* Credentials */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  "Dyplomowany fizjoterapeuta",
                  "Terapeuta manualny",
                  "Terapia czaszkowo-krzyżowa",
                  "Hirudoterapia medyczna",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0" />
                    <span className="text-sm">{item}</span>
                  </div>
                ))}
              </div>

              <Button
                asChild
                variant="outline"
                size="lg"
                className="rounded-full bg-transparent"
              >
                <Link href="/o-mnie">
                  Poznaj mnie bliżej
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="bg-foreground text-background rounded-3xl p-8 md:p-16 relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5">
              <div className="absolute top-0 right-0 w-96 h-96 rounded-full border-[80px] border-background -translate-y-1/2 translate-x-1/2" />
              <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full border-[60px] border-background translate-y-1/2 -translate-x-1/2" />
            </div>

            <div className="relative grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif leading-tight mb-6">
                  Gotowy na zmianę?
                </h2>
                <p className="text-background/70 text-lg leading-relaxed">
                  Zadzwoń i umów wizytę domową. Razem zadbamy o Twoje zdrowie z
                  wykorzystaniem naturalnych metod terapii.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 md:justify-end">
                <Button
                  asChild
                  size="lg"
                  variant="secondary"
                  className="rounded-full h-14 px-8"
                >
                  <a href="tel:660222440">
                    <Phone className="mr-2 h-5 w-5" />
                    660 222 440
                  </a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="rounded-full h-14 px-8 border-background/30 text-background hover:bg-background/10 bg-transparent"
                >
                  <Link href="/kontakt">Napisz do mnie</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-16 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Phone,
                label: "Telefon",
                value: "660 222 440",
                href: "tel:660222440",
              },
              { icon: MapPin, label: "Lokalizacja", value: "Wizyty domowe" },
              {
                icon: Clock,
                label: "Dostępność",
                value: "Pon-Pt: 8:00 - 18:00",
              },
            ].map((item) => (
              <div
                key={item.label}
                className="p-6 rounded-2xl border border-border hover:border-primary/50 transition-colors"
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <item.icon className="h-5 w-5 text-primary" />
                </div>
                <p className="text-sm text-muted-foreground mb-1">
                  {item.label}
                </p>
                {item.href ? (
                  <a
                    href={item.href}
                    className="text-xl font-serif hover:text-primary transition-colors"
                  >
                    {item.value}
                  </a>
                ) : (
                  <p className="text-xl font-serif">{item.value}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
