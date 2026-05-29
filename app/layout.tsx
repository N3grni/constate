import type { Metadata } from 'next'
import { Schibsted_Grotesk, IBM_Plex_Sans, IBM_Plex_Mono } from 'next/font/google'
import './globals.css'

const displayFont = Schibsted_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
})

const bodyFont = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-body',
  display: 'swap',
})

const monoFont = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'CONSTATE | Grunty, nieruchomości, OZE, inwestycje i automatyzacja biznesu',
    template: '%s | CONSTATE',
  },
  description:
    'CONSTATE pomaga szukać i kwalifikować grunty, nieruchomości oraz projekty inwestycyjne, doradza przy ich ocenie, łączy inwestorów, właścicieli i partnerów oraz wspiera automatyzację procesów i wykorzystanie AI w biznesie.',
  keywords: ['grunty', 'nieruchomości', 'OZE', 'inwestycje', 'automatyzacja', 'AI', 'doradztwo'],
  openGraph: {
    title: 'CONSTATE | Grunty, nieruchomości, OZE, inwestycje i automatyzacja biznesu',
    description: 'Znajdujemy, sprawdzamy i łączymy projekty z ludźmi, którzy zrobią z nich biznes.',
    type: 'website',
    locale: 'pl_PL',
    siteName: 'CONSTATE',
    url: 'https://constate.pl',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CONSTATE',
    description: 'Znajdujemy, sprawdzamy i łączymy projekty z ludźmi, którzy zrobią z nich biznes.',
  },
  robots: { index: true, follow: true },
  alternates: { canonical: 'https://constate.pl' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="pl"
      className={`${displayFont.variable} ${bodyFont.variable} ${monoFont.variable}`}
    >
      <body>{children}</body>
    </html>
  )
}
