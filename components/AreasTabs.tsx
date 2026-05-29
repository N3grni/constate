'use client'

import { useState } from 'react'

type TabId = 'grunty' | 'oze' | 'tech'

const tabs: { id: TabId; num: string; label: string }[] = [
  { id: 'grunty', num: '01', label: 'Grunty i nieruchomości' },
  { id: 'oze', num: '02', label: 'OZE i energetyka' },
  { id: 'tech', num: '03', label: 'Biznes, procesy i AI' },
]

const panels: Record<TabId, { heading: string; text: string; items: string[] }> = {
  grunty: {
    heading: 'Szukamy i kwalifikujemy aktywa pod konkretny cel inwestycyjny.',
    text: 'Nie chodzi o przeglądanie przypadkowych ofert, tylko o selekcję gruntów, nieruchomości i projektów pod założenia — i o połączenie ich z właściwym inwestorem, deweloperem lub operatorem.',
    items: [
      'Selekcja gruntów i nieruchomości pod cel inwestycyjny',
      'Ocena potencjału, przeznaczenia i ryzyk',
      'Doradztwo przy projektach deweloperskich',
      'Kierunki optymalizacji i wzrostu wartości',
      'Łączenie właścicieli z inwestorami i operatorami',
    ],
  },
  oze: {
    heading: 'Potencjał OZE to nie tylko teren. To strony, model i kolejny krok.',
    text: 'Analizujemy grunty, nieruchomości i projekty pod kątem potencjału OZE oraz możliwych modeli współpracy. Wspieramy rozmowy między właścicielami, inwestorami, partnerami branżowymi i klientami biznesowymi.',
    items: [
      'Wstępna kwalifikacja potencjału OZE',
      'Wskazanie brakujących informacji',
      'Mapa stron potrzebnych do projektu',
      'Modele współpracy i dzierżawy',
      'Rekomendacja kolejnego kroku',
    ],
  },
  tech: {
    heading: 'Technologia dobrana do celu biznesowego — nie odwrotnie.',
    text: 'Porządkujemy procesy, które blokują wzrost, i wprowadzamy automatyzację, AI oraz narzędzia tam, gdzie mają realny sens. Pomagamy też przygotować wymagania i decyzję w rozmowach z dostawcami.',
    items: [
      'Mapa procesu i lista usprawnień',
      'Automatyzacja powtarzalnej pracy',
      'Praktyczne przypadki użycia AI',
      'Ocena opłacalności i plan wdrożenia',
      'Wsparcie w rozmowach z dostawcami',
    ],
  },
}

export default function AreasTabs() {
  const [active, setActive] = useState<TabId>('grunty')
  const panel = panels[active]

  return (
    <section className="section" id="obszary">
      <div className="wrap">
        <span className="eyebrow reveal">08 — Obszary</span>
        <h2 className="title reveal">Trzy obszary. Jedna logika.</h2>

        <div className="ind-tabs reveal" role="tablist">
          {tabs.map(({ id, num, label }) => (
            <button
              key={id}
              className={`ind-tab${active === id ? ' active' : ''}`}
              role="tab"
              aria-selected={active === id}
              onClick={() => setActive(id)}
            >
              <span className="tab-i">{num}</span>
              {label}
            </button>
          ))}
        </div>

        <div className="ind-panels">
          <div className="ind-panel active">
            <div className="ip-copy">
              <h3>{panel.heading}</h3>
              <p>{panel.text}</p>
            </div>
            <ul className="ip-list">
              {panel.items.map((item) => (
                <li key={item}>
                  <span className="li-i">→</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
