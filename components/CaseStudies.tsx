const cases = [
  { tag: 'Grunty', meta: 'Sourcing · połączenie z inwestorem' },
  { tag: 'OZE', meta: 'Teren PV · kwalifikacja potencjału' },
  { tag: 'Procesy / AI', meta: 'Automatyzacja · wdrożenie' },
]

export default function CaseStudies() {
  return (
    <section className="section">
      <div className="wrap">
        <span className="eyebrow reveal">09 — Realizacje</span>
        <h2 className="title reveal">Projekty i połączenia.</h2>
        <p className="lead reveal">
          Pracujemy nad publiczną prezentacją realizacji. Case studies — wkrótce.
        </p>
        <div className="cases-grid reveal" data-stagger="">
          {cases.map(({ tag, meta }) => (
            <div key={tag} className="case-ph">
              <span className="c-tag">{tag}</span>
              <span className="c-soon">— wkrótce —</span>
              <span className="c-meta">{meta}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
