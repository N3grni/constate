const cards = [
  {
    num: '01',
    title: 'Właściciele gruntów i nieruchomości',
    desc: 'Chcą sprawdzić możliwe kierunki wykorzystania aktywa i jego realny potencjał.',
  },
  {
    num: '02',
    title: 'Inwestorzy',
    desc: 'Szukają gruntów, nieruchomości lub projektów pod określony cel inwestycyjny.',
  },
  {
    num: '03',
    title: 'Deweloperzy i firmy nieruchomościowe',
    desc: 'Potrzebują oceny, optymalizacji lub wsparcia przy projekcie.',
  },
  {
    num: '04',
    title: 'Firmy zainteresowane OZE',
    desc: 'Chcą wykorzystać własne nieruchomości pod energetykę lub wejść w projekty OZE.',
  },
  {
    num: '05',
    title: 'Przedsiębiorcy',
    desc: 'Szukają partnerów, klientów, inwestorów albo operatorów do wspólnego przedsięwzięcia.',
  },
  {
    num: '06',
    title: 'Firmy porządkujące procesy',
    desc: 'Chcą wdrożyć automatyzację lub praktycznie wykorzystać AI w biznesie.',
  },
]

export default function ForWhom() {
  return (
    <section className="section whom" id="dla-kogo">
      <div className="wrap">
        <span className="eyebrow on-dark reveal">04 — Dla kogo</span>
        <h2 className="title reveal" style={{ color: '#fff' }}>
          Masz aktywo, kapitał, potrzebę lub pomysł — pomagamy połączyć je z właściwym projektem.
        </h2>
        <div className="whom-grid reveal" data-stagger="">
          {cards.map(({ num, title, desc }) => (
            <div key={num} className="whom-card">
              <span className="w-num">{num}</span>
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
