'use client'

import { useRef, useState } from 'react'

type FieldErrors = { name: boolean; email: boolean; message: boolean }

export default function Contact() {
  const [errors, setErrors] = useState<FieldErrors>({ name: false, email: false, message: false })
  const [submitted, setSubmitted] = useState(false)

  const nameRef = useRef<HTMLInputElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)
  const msgRef = useRef<HTMLTextAreaElement>(null)

  const validators = {
    name: (v: string) => v.trim().length >= 2,
    email: (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
    message: (v: string) => v.trim().length >= 10,
  }

  const clearError = (field: keyof FieldErrors) => {
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: false }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const name = nameRef.current?.value ?? ''
    const email = emailRef.current?.value ?? ''
    const message = msgRef.current?.value ?? ''

    const newErrors: FieldErrors = {
      name: !validators.name(name),
      email: !validators.email(email),
      message: !validators.message(message),
    }
    setErrors(newErrors)

    if (Object.values(newErrors).some(Boolean)) {
      if (newErrors.name) nameRef.current?.focus()
      else if (newErrors.email) emailRef.current?.focus()
      else msgRef.current?.focus()
      return
    }

    // TODO: replace with POST to /api/contact or a form service (e.g. Resend, Formspree)
    setSubmitted(true)
  }

  return (
    <section className="section cta" id="kontakt">
      <div className="wrap cta-grid">
        <div className="reveal">
          <span className="eyebrow on-dark">10 — Kontakt</span>
          <h2>Porozmawiajmy o Twoim projekcie.</h2>
          <p className="cta-note">
            Napisz, czego szukasz: gruntu, nieruchomości, inwestora, partnera, klienta, oceny
            projektu albo usprawnienia procesu. Wrócimy z informacją, czy i jak możemy pomóc.
          </p>
          <div className="cta-contact">
            <span>
              <a href="mailto:kontakt@constate.pl">kontakt@constate.pl</a>
            </span>
            <span>Znajdujemy · Sprawdzamy · Porządkujemy · Łączymy</span>
          </div>
        </div>

        <div className="reveal">
          {!submitted ? (
            <form noValidate onSubmit={handleSubmit}>
              <div className={`form-field${errors.name ? ' invalid' : ''}`}>
                <label htmlFor="cf-name">Imię i nazwisko / firma</label>
                <input
                  type="text"
                  id="cf-name"
                  name="name"
                  placeholder="Jan Kowalski"
                  autoComplete="name"
                  ref={nameRef}
                  onChange={() => clearError('name')}
                />
                <div className="form-error">Podaj imię lub nazwę firmy.</div>
              </div>

              <div className={`form-field${errors.email ? ' invalid' : ''}`}>
                <label htmlFor="cf-email">Adres e-mail</label>
                <input
                  type="email"
                  id="cf-email"
                  name="email"
                  placeholder="jan@firma.pl"
                  autoComplete="email"
                  ref={emailRef}
                  onChange={() => clearError('email')}
                />
                <div className="form-error">Podaj poprawny adres e-mail.</div>
              </div>

              <div className={`form-field${errors.message ? ' invalid' : ''}`}>
                <label htmlFor="cf-msg">Czego szukasz? Opisz krótko projekt</label>
                <textarea
                  id="cf-msg"
                  name="message"
                  placeholder="Mam 4 ha gruntu — szukam inwestora lub operatora pod projekt PV. Albo: chcę uporządkować procesy i sprawdzić, gdzie pomoże AI."
                  ref={msgRef}
                  onChange={() => clearError('message')}
                />
                <div className="form-error">Opisz krótko, czego szukasz (min. 10 znaków).</div>
              </div>

              <div className="form-actions">
                <button type="submit" className="btn btn-gold">
                  Wyślij zgłoszenie <span className="arr">→</span>
                </button>
              </div>
            </form>
          ) : (
            <div className="form-success show">
              <span className="fs-mark">— Zgłoszenie przyjęte —</span>
              <h3>Dziękujemy. Wrócimy z informacją w ciągu jednego dnia roboczego.</h3>
              <p>
                Przygotujemy wstępne pytania do Twojego projektu, żeby pierwsza rozmowa była
                konkretna.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
