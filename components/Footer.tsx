export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <div>
            <span className="wordmark">
              <span className="mark">
                <span className="con">CON</span>
                <span className="wm-div" aria-hidden="true" />
                <span className="state">STATE</span>
                <span className="tick">.</span>
              </span>
            </span>
            <p className="footer-about">
              Grunty, nieruchomości, OZE, inwestycje, doradztwo biznesowe i automatyzacja
              procesów — w jednym miejscu.
            </p>
            <p className="footer-tag">Znajdujemy. Sprawdzamy. Porządkujemy. Łączymy.</p>
          </div>

          <div className="footer-col">
            <h4>Nawigacja</h4>
            <a href="#uslugi">W czym pomagamy</a>
            <a href="#dla-kogo">Dla kogo</a>
            <a href="#jak-pracujemy">Jak pracujemy</a>
            <a href="#obszary">Obszary</a>
          </div>

          <div className="footer-col">
            <h4>Obszary</h4>
            <a href="#obszary">Grunty i nieruchomości</a>
            <a href="#obszary">OZE i energetyka</a>
            <a href="#obszary">Biznes, procesy i AI</a>
            <a href="#uslugi">Łączenie stron</a>
          </div>

          <div className="footer-col">
            <h4>Kontakt</h4>
            <a href="mailto:kontakt@constate.pl">kontakt@constate.pl</a>
            <a href="https://constate.pl">constate.pl</a>
            <a href="#" aria-label="LinkedIn">LinkedIn</a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 CONSTATE · Grunty · Nieruchomości · OZE · Inwestycje · AI</span>
          <span>
            <a href="#">Polityka prywatności</a> · <a href="#">RODO</a>
          </span>
        </div>
      </div>
    </footer>
  )
}
