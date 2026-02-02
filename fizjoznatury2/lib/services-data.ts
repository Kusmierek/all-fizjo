export interface Service {
  slug: string
  title: string
  shortDescription: string
  fullDescription: string
  benefits: string[]
  indications: string[]
  icon: string
}

export const services: Service[] = [
  {
    slug: "diagnostyka",
    title: "Diagnostyka",
    shortDescription: "Kompleksowa ocena stanu zdrowia pacjenta, która pozwala na precyzyjne określenie przyczyn dolegliwości.",
    fullDescription: "Diagnostyka fizjoterapeutyczna to fundament skutecznej terapii. Przeprowadzamy szczegółowy wywiad, ocenę postawy ciała, badanie zakresu ruchu oraz testy funkcjonalne. Dzięki holistycznemu podejściu jesteśmy w stanie zidentyfikować źródło problemu, a nie tylko leczyć objawy.",
    benefits: [
      "Precyzyjne określenie przyczyn dolegliwości",
      "Indywidualny plan terapii",
      "Holistyczne podejście do pacjenta",
      "Ocena postępów leczenia"
    ],
    indications: [
      "Bóle kręgosłupa i stawów",
      "Ograniczenia ruchomości",
      "Problemy z postawą ciała",
      "Przewlekłe dolegliwości bólowe"
    ],
    icon: "stethoscope"
  },
  {
    slug: "terapia-manualna",
    title: "Terapia manualna",
    shortDescription: "Zaawansowane techniki manualne przywracające prawidłową funkcję stawów i tkanek miękkich.",
    fullDescription: "Terapia manualna to specjalistyczna metoda leczenia dysfunkcji układu ruchu za pomocą precyzyjnych technik wykonywanych rękami terapeuty. Obejmuje mobilizacje i manipulacje stawowe, techniki tkanek miękkich oraz neuromobilizacje. Skutecznie eliminuje blokady stawowe i przywraca prawidłową biomechanikę ciała.",
    benefits: [
      "Szybka ulga w bólu",
      "Przywrócenie prawidłowej ruchomości stawów",
      "Rozluźnienie napiętych mięśni",
      "Poprawa funkcji układu nerwowego"
    ],
    indications: [
      "Bóle kręgosłupa szyjnego, piersiowego i lędźwiowego",
      "Bóle głowy pochodzenia szyjnego",
      "Dysfunkcje stawów obwodowych",
      "Rwa kulszowa i barkowa"
    ],
    icon: "hand"
  },
  {
    slug: "terapia-czaszkowo-krzyzowa",
    title: "Terapia Czaszkowo-Krzyżowa",
    shortDescription: "Delikatna terapia przywracająca równowagę układu nerwowego poprzez pracę z rytmem czaszkowo-krzyżowym.",
    fullDescription: "Terapia czaszkowo-krzyżowa to subtelna, ale niezwykle skuteczna metoda terapeutyczna. Polega na delikatnej pracy z czaszką, kręgosłupem i kością krzyżową, wykorzystując naturalny rytm przepływu płynu mózgowo-rdzeniowego. Wspomaga samoleczenie organizmu i przywraca równowagę całego systemu.",
    benefits: [
      "Głębokie odprężenie i relaks",
      "Redukcja stresu i napięcia",
      "Poprawa jakości snu",
      "Wzmocnienie układu odpornościowego"
    ],
    indications: [
      "Migreny i bóle głowy",
      "Zaburzenia snu",
      "Stres i napięcie emocjonalne",
      "Zaburzenia hormonalne",
      "Problemy z koncentracją"
    ],
    icon: "brain"
  },
  {
    slug: "masaz-breussa",
    title: "Masaż kręgosłupa metodą Breussa",
    shortDescription: "Regenerujący masaż kręgosłupa z użyciem oleju z dziurawca, który nawilża i odżywia krążki międzykręgowe.",
    fullDescription: "Masaż Breussa to delikatna, ale głęboko działająca technika masażu kręgosłupa. Wykonywany jest z użyciem oleju z dziurawca, który przenika do krążków międzykręgowych, nawilżając je i wspierając ich regenerację. Idealny dla osób z problemami dyskowymi i przewlekłymi bólami pleców.",
    benefits: [
      "Regeneracja krążków międzykręgowych",
      "Rozluźnienie mięśni przykręgosłupowych",
      "Poprawa elastyczności kręgosłupa",
      "Głęboki relaks i odprężenie"
    ],
    indications: [
      "Zwyrodnienia kręgosłupa",
      "Przepukliny i wypukliny dyskowe",
      "Przewlekłe bóle pleców",
      "Napięcie mięśni przykręgosłupowych"
    ],
    icon: "spine"
  },
  {
    slug: "funkcjonalna-terapia-trzewi",
    title: "Funkcjonalna Terapia Trzewi",
    shortDescription: "Terapia narządów wewnętrznych poprawiająca ich funkcjonowanie i wpływająca na cały organizm.",
    fullDescription: "Funkcjonalna Terapia Trzewi to zaawansowana metoda terapeutyczna skupiająca się na narządach wewnętrznych. Poprzez delikatne techniki manualne przywracamy prawidłową ruchomość i funkcję organów, co przekłada się na poprawę trawienia, oddychania i ogólnego samopoczucia.",
    benefits: [
      "Poprawa funkcji narządów wewnętrznych",
      "Lepsze trawienie i wchłanianie",
      "Redukcja wzdęć i dyskomfortu brzusznego",
      "Wsparcie dla układu odpornościowego"
    ],
    indications: [
      "Zaburzenia trawienia",
      "Refluks żołądkowy",
      "Zespół jelita drażliwego",
      "Przewlekłe bóle brzucha",
      "Problemy z oddychaniem"
    ],
    icon: "heart-pulse"
  },
  {
    slug: "hirudoterapia",
    title: "Hirudoterapia medyczna",
    shortDescription: "Naturalna terapia z wykorzystaniem pijawek medycznych o szerokim działaniu leczniczym.",
    fullDescription: "Hirudoterapia to sprawdzona od tysięcy lat metoda lecznicza wykorzystująca pijawki medyczne. Ślina pijawki zawiera ponad 100 substancji biologicznie czynnych, które działają przeciwzakrzepowo, przeciwzapalnie i przeciwbólowo. Wspomaga krążenie, oczyszcza organizm i wspiera procesy regeneracyjne.",
    benefits: [
      "Poprawa mikrokrążenia",
      "Działanie przeciwzapalne i przeciwbólowe",
      "Oczyszczanie organizmu z toksyn",
      "Wspomaganie gojenia ran"
    ],
    indications: [
      "Żylaki i niewydolność żylna",
      "Choroby stawów i reumatyczne",
      "Nadciśnienie tętnicze",
      "Migreny i bóle głowy",
      "Problemy skórne"
    ],
    icon: "droplet"
  },
  {
    slug: "banki-w-fizjoterapii",
    title: "Bańki w fizjoterapii",
    shortDescription: "Tradycyjna metoda terapeutyczna wykorzystująca podciśnienie do stymulacji tkanek.",
    fullDescription: "Bańki (cupping therapy) to starożytna technika terapeutyczna, która wykorzystuje podciśnienie do stymulacji tkanek. Poprawiają krążenie krwi i limfy, rozluźniają napięte mięśnie oraz przyspieszają regenerację. Skuteczne w leczeniu bólów mięśniowych i napięć powięziowych.",
    benefits: [
      "Poprawa krążenia krwi i limfy",
      "Rozluźnienie napiętych mięśni",
      "Redukcja bólu i stanów zapalnych",
      "Przyspieszenie regeneracji tkanek"
    ],
    indications: [
      "Napięcia mięśniowe",
      "Bóle pleców i karku",
      "Cellulitis",
      "Przeziębienia i infekcje górnych dróg oddechowych",
      "Zmęczenie i osłabienie"
    ],
    icon: "circle"
  }
]

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find(service => service.slug === slug)
}
