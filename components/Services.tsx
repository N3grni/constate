const services = [
  {
    id: 'A',
    title: 'Poszukiwanie gruntów i nieruchomości pod inwestycje',
    desc: 'Selekcja aktywów pod konkretny cel: lokalizacja, potencjał, przeznaczenie, skala, ryzyka, model i scenariusz wyjścia.',
    get: 'krótką listę dopasowanych opcji, wstępną ocenę sensu biznesowego i rekomendację działań.',
  },
  {
    id: 'B',
    title: 'Doradztwo przy projektach nieruchomościowych i deweloperskich',
    desc: 'Ocena, czy projekt ma sens inwestycyjny, operacyjny i biznesowy — założenia, ryzyka, funkcje, kierunki optymalizacji.',
    get: 'uporządkowany obraz projektu, listę ryzyk, scenariusze i rekomendację.',
  },
  {
    id: 'C',
    title: 'OZE i projekty energetyczne',
    desc: 'Analiza gruntów, nieruchomości i projektów pod potencjał OZE oraz modele współpracy między stronami.',
    get: 'wstępną kwalifikację potencjału, mapę potrzebnych stron i kolejny krok.',
  },
  {
    id: 'D',
    title: 'Łączenie inwestorów, właścicieli, klientów i partnerów',
    desc: 'Działamy jako łącznik: właściciel ↔ inwestor, inwestor ↔ operator, klient ↔ rozwiązanie, projekt ↔ partnerzy.',
    get: 'dostęp do właściwych rozmów i lepsze przygotowanie do negocjacji.',
  },
  {
    id: 'E',
    title: 'Automatyzacja procesów biznesowych',
    desc: 'Porządkujemy procesy, które blokują wzrost i decyzje: powtarzalna praca, ręczne przekazywanie informacji, rozmyta odpowiedzialność.',
    get: 'mapę procesu, listę usprawnień, rekomendację narzędzi i plan wdrożenia.',
  },
  {
    id: 'F',
    title: 'AI w biznesie',
    desc: 'Praktyczne zastosowania: analiza danych, obsługa zapytań, raportowanie, wsparcie decyzji, porządkowanie wiedzy firmowej.',
    get: 'konkretne przypadki użycia, ocenę opłacalności i plan wdrożenia.',
  },
  {
    id: 'G',
    title: 'Konsultacje okołotechnologiczne',
    desc: 'Ocena, jakie narzędzia i systemy mają sens w danym biznesie — wymagania, wybór rozwiązań, rozmowy z dostawcami.',
    get: 'uporządkowane wymagania, ocenę kierunku i mniejsze ryzyko przepalenia budżetu.',
  },
]

export default function Services() {
  return (
    <section className="section" id="uslugi">
      <div className="wrap">
        <div className="services-head">
          <div className="reveal">
            <span className="eyebrow">03 — W czym pomagamy</span>
            <h2 className="title">Od gruntu i kapitału po proces i AI.</h2>
          </div>
          <p className="lead reveal">
            Jedna logika spina wszystko: szukamy, sprawdzamy, porządkujemy i łączymy elementy
            potrzebne, by projekt ruszył.
          </p>
        </div>

        <div className="services-grid reveal" data-stagger="">
          {services.map(({ id, title, desc, get }) => (
            <article key={id} className="svc">
              <span className="svc-idx">{id}</span>
              <h3>{title}</h3>
              <p>{desc}</p>
              <span className="svc-get">
                <b>Otrzymujesz</b>
                {get}
              </span>
            </article>
          ))}
          <a className="svc svc-cta" href="#kontakt">
            <span className="sc-k">Twój temat?</span>
            <h3>Nie widzisz swojej sytuacji na liście?</h3>
            <span className="sc-go">Opisz projekt → wrócimy z oceną</span>
          </a>
        </div>
      </div>
    </section>
  )
}
