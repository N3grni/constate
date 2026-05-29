export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap hero-inner">
        <div className="hero-index reveal">
          <span>GRUNTY</span>
          <span className="sep">/</span>
          <span>NIERUCHOMOŚCI</span>
          <span className="sep">/</span>
          <span>OZE</span>
          <span className="sep">/</span>
          <span>INWESTYCJE</span>
          <span className="sep">/</span>
          <span>AI</span>
        </div>

        <h1 className="reveal">
          Znajdujemy, sprawdzamy i łączymy projekty z ludźmi, którzy{' '}
          <span className="em">zrobią z nich biznes.</span>
        </h1>

        <p className="hero-sub reveal">
          CONSTATE wspiera inwestorów, właścicieli gruntów, deweloperów i przedsiębiorców
          w poszukiwaniu nieruchomości pod inwestycje, ocenie potencjału projektów, doradztwie
          biznesowym oraz łączeniu stron, które wspólnie mogą doprowadzić projekt do realizacji.
        </p>

        <div className="hero-actions reveal">
          <a href="#kontakt" className="btn btn-gold">
            Porozmawiajmy o projekcie <span className="arr">→</span>
          </a>
          <a href="#uslugi" className="btn btn-outline-dark">
            Sprawdź, w czym pomagamy <span className="arr">↓</span>
          </a>
        </div>
      </div>

      <div className="hero-strip">
        <div className="wrap">
          <span>Sourcing gruntów</span>
          <span className="dot">·</span>
          <span>Doradztwo</span>
          <span className="dot">·</span>
          <span>OZE</span>
          <span className="dot">·</span>
          <span>Łączenie stron</span>
          <span className="dot">·</span>
          <span>Automatyzacja</span>
          <span className="dot">·</span>
          <span>AI w biznesie</span>
        </div>
      </div>
    </section>
  )
}
