const triggers = [
  'Masz grunt lub nieruchomość i chcesz sprawdzić, co można z nią zrobić.',
  'Szukasz wyspecjalizowanego aktywa pod konkretny typ inwestycji.',
  'Analizujesz projekt deweloperski, OZE lub nieruchomościowy i potrzebujesz drugiej opinii.',
  'Brakuje Ci inwestora, klienta, operatora albo partnera do projektu.',
  'Masz kilka możliwych kierunków działania i potrzebujesz je uporządkować.',
  'Chcesz poprawić procesy — i nie wiesz, czy to automatyzacja, AI, nowe narzędzie czy lepsza organizacja.',
  'Rozmawiasz z dostawcą technologii i chcesz lepiej przygotować wymagania oraz decyzję.',
]

export default function WhenToContact() {
  return (
    <section className="section">
      <div className="wrap">
        <span className="eyebrow reveal">06 — Kiedy warto się odezwać</span>
        <h2 className="title reveal">
          Są momenty, w których warto połączyć właściwe elementy.
        </h2>
        <div className="triggers reveal" data-stagger="">
          {triggers.map((text, i) => (
            <div key={i} className="trigger">
              <span className="t-mark" />
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
