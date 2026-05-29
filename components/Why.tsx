const items = [
  {
    num: '01',
    title: 'Konkretne aktywa pod konkretny cel.',
    desc: 'Szukamy tego, co pasuje do założeń — nie przeglądamy przypadkowych ofert.',
  },
  {
    num: '02',
    title: 'Odsiewamy przypadkowe okazje.',
    desc: 'Oddzielamy opcje warte sprawdzenia od tych, które tylko zabierają czas.',
  },
  {
    num: '03',
    title: 'Łączymy strony, które stworzą projekt.',
    desc: 'Właściciel, inwestor, klient, operator, partner — przy jednym stole.',
  },
  {
    num: '04',
    title: 'Przygotowujemy decyzję, nie tylko dane.',
    desc: 'Wynikiem jest podstawa do działania, a nie raport do szuflady.',
  },
  {
    num: '05',
    title: 'Technologia tam, gdzie służy biznesowi.',
    desc: 'AI i automatyzację wprowadzamy wtedy, gdy realnie wspierają wynik.',
  },
]

export default function Why() {
  return (
    <section className="section why">
      <div className="wrap">
        <span className="eyebrow reveal">07 — Dlaczego CONSTATE</span>
        <h2 className="title reveal">Patrzymy na projekt z kilku stron naraz.</h2>
        <p className="lead reveal">
          Nieruchomość, inwestycja, biznes, ludzie, proces i technologia. Nie zatrzymujemy się
          na samej analizie ani na samym kontakcie — pomagamy ustalić, co realnie można zrobić
          i kto powinien usiąść przy stole, żeby projekt mógł ruszyć.
        </p>
        <div className="why-grid reveal" data-stagger="">
          {items.map(({ num, title, desc }) => (
            <div key={num} className="why-item">
              <span className="y-num">{num}</span>
              <div>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
