import type { Metadata } from 'next'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Realizacje',
  description: 'Case studies CONSTATE — zrealizowane projekty i połączenia.',
}

export default function RealizacjePage() {
  return (
    <>
      <Nav />
      <main style={{ paddingTop: '8rem', minHeight: '60vh' }}>
        <div className="wrap section">
          <span className="eyebrow">Realizacje</span>
          <h1 className="title" style={{ marginTop: '1.5rem' }}>
            Case studies — wkrótce
          </h1>
          <p className="lead">Pracujemy nad publiczną prezentacją realizacji.</p>
          <div style={{ marginTop: '2.5rem' }}>
            <a href="/" className="btn btn-outline">
              ← Wróć na stronę główną
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
