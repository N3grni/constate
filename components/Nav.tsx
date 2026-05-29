'use client'

import { useEffect, useState } from 'react'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className={`nav${scrolled ? ' scrolled' : ''}`} id="nav">
      <div className="wrap nav-inner">
        <a href="#top" className="wordmark" aria-label="CONSTATE — strona główna">
          <span className="mark">
            <span className="con">CON</span>
            <span className="wm-div" aria-hidden="true" />
            <span className="state">STATE</span>
            <span className="tick">.</span>
          </span>
          <span className="descriptor">Znajdujemy · Sprawdzamy · Łączymy</span>
        </a>

        <nav className={`nav-links${menuOpen ? ' open' : ''}`} id="navLinks">
          <a href="#uslugi" onClick={closeMenu}>W czym pomagamy</a>
          <a href="#dla-kogo" onClick={closeMenu}>Dla kogo</a>
          <a href="#jak-pracujemy" onClick={closeMenu}>Jak pracujemy</a>
          <a href="#obszary" onClick={closeMenu}>Obszary</a>
          <a href="#kontakt" onClick={closeMenu}>Kontakt</a>
        </nav>

        <div className="nav-cta">
          <a href="#kontakt" className="btn btn-gold nav-cta-btn">
            Porozmawiajmy <span className="arr">→</span>
          </a>
          <button
            className="nav-toggle"
            aria-label="Menu"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  )
}
