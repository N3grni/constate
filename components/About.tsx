const axes = [
  {
    num: '01',
    title: 'Znajdujemy',
    desc: 'Selekcjonujemy grunty, nieruchomości, projekty i partnerów pod konkretny cel — nie przypadkowe oferty.',
  },
  {
    num: '02',
    title: 'Sprawdzamy',
    desc: 'Weryfikujemy potencjał, założenia i ryzyka — bez optymistycznego zaokrąglania.',
  },
  {
    num: '03',
    title: 'Porządkujemy',
    desc: 'Przekładamy informacje na decyzje, ryzyka i konkretne następne kroki.',
  },
  {
    num: '04',
    title: 'Łączymy',
    desc: 'Spinamy strony, które mogą wspólnie zbudować realny biznes.',
  },
]

export default function About() {
  return (
    <section className="section about">
      <div className="wrap">
        <div className="about-head reveal">
          <span className="eyebrow">02 — Kim jesteśmy</span>
          <h2 className="title">
            Szukamy, sprawdzamy, porządkujemy i łączymy — aż projekt stanie się biznesem.
          </h2>
          <p className="lead">
            CONSTATE działa na styku nieruchomości, OZE, inwestycji, doradztwa biznesowego
            i automatyzacji procesów. Pomagamy szukać gruntów oraz nieruchomości pod konkretne
            typy inwestycji, oceniać potencjał projektów, porządkować ryzyka i łączyć właścicieli,
            inwestorów, klientów, operatorów oraz partnerów technologicznych.
          </p>
          <p className="lead">
            Naszą rolą jest nazwać realny stan projektu: co ma sens, czego brakuje, co trzeba
            sprawdzić, z kim warto rozmawiać i jaki powinien być następny krok. Technologię,
            AI i automatyzację dobieramy do celu biznesowego — a nie odwrotnie.
          </p>
        </div>

        <div className="axis-grid reveal" data-stagger="">
          {axes.map(({ num, title, desc }) => (
            <div key={num} className="axis">
              <span className="ax-num">{num}</span>
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
