"use client"

import React from "react"

import { useState } from "react"
import { Phone, Mail, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { SocialLinks } from "@/components/social-links"

export function ContactSection() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    alert("Dziekujemy za wiadomosc! Odezwiemy sie wkrotce.")
    setFormData({ firstName: "", lastName: "", email: "", phone: "", message: "" })
  }

  return (
    <section id="kontakt" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-sm tracking-[0.2em] uppercase text-primary mb-4">Kontakt</p>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-foreground mb-6 text-balance">
            Zapytaj o cokolwiek
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Chetnie odpowiem na Twoje pytania i pomoge umowic wizyte. 
            Skontaktuj sie ze mna w wygodny dla Ciebie sposob.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Left Column - Contact Info */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <p className="text-sm tracking-[0.15em] uppercase text-foreground font-medium mb-6">
                Dane kontaktowe
              </p>
              
              <div className="space-y-6">
                <a 
                  href="tel:+48660222440"
                  className="flex items-center gap-4 group"
                >
                  <span className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors">
                    <Phone className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
                  </span>
                  <div>
                    <p className="text-sm text-muted-foreground">Telefon</p>
                    <p className="text-lg font-medium text-foreground">660 222 440</p>
                  </div>
                </a>
                
                <a 
                  href="mailto:kontakt@fizjoznatury.pl"
                  className="flex items-center gap-4 group"
                >
                  <span className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors">
                    <Mail className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
                  </span>
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <p className="text-lg font-medium text-foreground">kontakt@fizjoznatury.pl</p>
                  </div>
                </a>
              </div>
            </div>
            
            <div className="pt-6 border-t border-border">
              <p className="text-sm text-muted-foreground mb-4">Znajdz mnie w social mediach</p>
              <SocialLinks iconSize="lg" />
            </div>

            <div className="p-6 bg-accent/10 rounded-2xl border border-accent/20">
              <p className="font-serif text-xl text-foreground mb-2">Godziny pracy</p>
              <p className="text-muted-foreground">Poniedzialek - Piatek</p>
              <p className="text-foreground font-medium">8:00 - 18:00</p>
            </div>
          </div>

          {/* Right Column - Form */}
          <div className="lg:col-span-3">
            <div className="bg-card rounded-3xl border border-border p-8 lg:p-10">
              <p className="text-sm tracking-[0.15em] uppercase text-foreground font-medium mb-8">
                Wyslij wiadomosc
              </p>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="firstName" className="text-sm text-muted-foreground">Imie</Label>
                    <Input
                      id="firstName"
                      placeholder="Jan"
                      value={formData.firstName}
                      onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                      className="border-0 border-b border-border rounded-none px-0 focus-visible:ring-0 focus-visible:border-primary"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName" className="text-sm text-muted-foreground">Nazwisko</Label>
                    <Input
                      id="lastName"
                      placeholder="Kowalski"
                      value={formData.lastName}
                      onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                      className="border-0 border-b border-border rounded-none px-0 focus-visible:ring-0 focus-visible:border-primary"
                      required
                    />
                  </div>
                </div>
                
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-sm text-muted-foreground">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="jan@przyklad.pl"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="border-0 border-b border-border rounded-none px-0 focus-visible:ring-0 focus-visible:border-primary"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-sm text-muted-foreground">Telefon</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+48 123 456 789"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="border-0 border-b border-border rounded-none px-0 focus-visible:ring-0 focus-visible:border-primary"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="message" className="text-sm text-muted-foreground">Wiadomosc</Label>
                  <Textarea
                    id="message"
                    placeholder="Opisz swoj problem lub zadaj pytanie..."
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="border-0 border-b border-border rounded-none px-0 focus-visible:ring-0 focus-visible:border-primary resize-none"
                    required
                  />
                </div>
                
                <Button 
                  type="submit" 
                  className="rounded-full px-8 py-6 text-base group"
                >
                  Wyslij wiadomosc
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
