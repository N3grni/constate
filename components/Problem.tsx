const problems = [
  { id: 'A', text: 'Właściciel ma grunt, ale nie wie, jaki projekt można na nim realnie zbudować.' },
  { id: 'B', text: 'Inwestor szuka okazji, ale dostaje zbyt wiele przypadkowych ofert.' },
  { id: 'C', text: 'Deweloper widzi potencjał, ale potrzebuje chłodnej oceny ryzyk i założeń.' },
  { id: 'D', text: 'Firma chce wejść w OZE lub nieruchomości, ale nie wie, od czego zacząć.' },
  {
    id: 'E',
    text: 'Projekt ma biznesowy sens, ale brakuje klienta, operatora, partnera lub finansowania.',
  },
  {
    id: 'F',
    text: 'Procesy w firmie blokują skalowanie — informacje, decyzje i odpowiedzialności są rozproszone.',
  },
  {
    id: 'G',
    text: 'AI i automatyzacja pojawiają się jako hasło, ale nikt nie przekłada ich na konkretny proces, oszczędność czy lepszą decyzję.',
  },
]

export default function Problem() {
  return (
    <section className="section">
      <div className="wrap">
        <span className="eyebrow reveal">01 — Problem</span>
        <h2 className="title reveal">
          W projektach problemem nie jest brak pomysłu. Brakuje połączenia potencjału z wykonaniem.
        </h2>
        <p className="lead reveal">
          CONSTATE pomaga uporządkować tę sytuację: znaleźć właściwe aktywa, sprawdzić założenia,
          połączyć odpowiednich ludzi i wskazać, co realnie warto zrobić dalej.
        </p>
        <div className="problem-grid reveal" data-stagger="">
          {problems.map(({ id, text }) => (
            <div key={id} className="problem-card">
              <span className="idx">{id}</span>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
