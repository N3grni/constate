import type { Metadata } from 'next'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Usługi',
  description: 'Usługi CONSTATE — sourcing gruntów, doradztwo, OZE, automatyzacja i AI.',
}

export default function UslugiPage() {
  return (
    <>
      <Nav />
      <main style={{ paddingTop: '8rem', minHeight: '60vh' }}>
        <div className="wrap section">
          <span className="eyebrow">Usługi</span>
          <h1 className="title" style={{ marginTop: '1.5rem' }}>
            Usługi — wkrótce
          </h1>
          <p className="lead">Rozbudowana strona usług jest w przygotowaniu.</p>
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
