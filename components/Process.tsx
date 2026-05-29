const steps = [
  {
    num: '01',
    title: 'Ustalamy cel',
    desc: 'Czego szukasz, jaki problem chcesz rozwiązać albo jaki projekt chcesz uruchomić.',
  },
  {
    num: '02',
    title: 'Zbieramy fakty',
    desc: 'Aktywa, ograniczenia, lokalizacje, strony, dokumenty, założenia i ryzyka.',
  },
  {
    num: '03',
    title: 'Kwalifikujemy możliwości',
    desc: 'Co ma sens, co wymaga sprawdzenia, co odpada, a gdzie warto pogłębić rozmowę.',
  },
  {
    num: '04',
    title: 'Łączymy strony',
    desc: 'Inwestorów, właścicieli, klientów, operatorów, partnerów branżowych lub technologicznych.',
  },
  {
    num: '05',
    title: 'Porządkujemy następny krok',
    desc: 'Rekomendacja, rozmowa, lista działań, zakres analizy, proces lub wdrożenie.',
  },
]

export default function Process() {
  return (
    <section className="section process" id="jak-pracujemy">
      <div className="wrap">
        <span className="eyebrow reveal">05 — Jak pracujemy</span>
        <h2 className="title reveal">Od celu do połączenia właściwych stron.</h2>
        <div className="steps reveal" data-stagger="">
          {steps.map(({ num, title, desc }) => (
            <div key={num} className="step">
              <div className="s-line" />
              <span className="s-num">{num}</span>
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
