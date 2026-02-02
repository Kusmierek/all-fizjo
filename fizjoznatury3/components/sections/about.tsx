import { CheckCircle } from "lucide-react"

const qualifications = [
  "Dyplomowany fizjoterapeuta",
  "Certyfikowany terapeuta manualny",
  "Specjalista terapii czaszkowo-krzyzowej",
  "Certyfikat hirudoterapii medycznej",
  "Ciagly rozwoj i szkolenia",
]

const stats = [
  { number: "5000+", label: "Zadowolonych pacjentow" },
  { number: "7", label: "Specjalistycznych terapii" },
  { number: "100%", label: "Indywidualne podejscie" },
]

export function AboutSection() {
  return (
    <section id="o-mnie" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-20">
          <p className="text-sm tracking-[0.2em] uppercase text-primary mb-4">O mnie</p>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-foreground text-balance">
            Pasja do pomagania
            <br />i leczenia
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Image Column */}
          <div className="relative">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-muted">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                    <svg className="w-10 h-10 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                  <p className="text-muted-foreground text-sm">Zdjecie terapeuty</p>
                </div>
              </div>
            </div>
            
            {/* Stats Row */}
            <div className="grid grid-cols-3 gap-4 mt-6">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center p-4 bg-card rounded-2xl border border-border">
                  <p className="font-serif text-2xl lg:text-3xl font-semibold text-primary">{stat.number}</p>
                  <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Content Column */}
          <div className="lg:pt-8">
            <div className="prose prose-lg text-muted-foreground mb-10">
              <p className="text-lg leading-relaxed">
                Witaj! Jestem <strong className="text-foreground">Magdalena Batruch-Skoczypiec</strong>, 
                dyplomowana fizjoterapeutka z ponad 15-letnim doswiadczeniem w pracy z pacjentami.
              </p>
              <p className="leading-relaxed">
                Moja droga zawodowa rozpoczela sie od fascynacji ludzkim cialem i jego zdolnoscia 
                do samoregeneracji. Przez lata zdobylam liczne certyfikaty i ukonczylam wiele 
                specjalistycznych szkolen.
              </p>
              <p className="leading-relaxed">
                Wierze, ze kazdy pacjent jest wyjatkowy i wymaga indywidualnego podejscia. 
                Moja filozofia opiera sie na holistycznym spojrzeniu na zdrowie - lacze tradycyjne 
                metody fizjoterapii z nowoczesnymi technikami.
              </p>
            </div>

            {/* Qualifications */}
            <div className="space-y-4">
              <p className="text-sm tracking-[0.15em] uppercase text-foreground font-medium">Kwalifikacje</p>
              <div className="space-y-3">
                {qualifications.map((item) => (
                  <div key={item} className="flex items-center gap-3 p-3 bg-card rounded-xl border border-border">
                    <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                    <span className="text-foreground">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
