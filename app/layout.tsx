import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Meseriasi.ro - Găsește meseriași de încredere în România',
  description: 'Platformă pentru conectarea cu electricieni, instalatori, zidari și alți meseriași calificați. Cerere mare, ofertă organizată.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ro">
      <body>{children}</body>
    </html>
  )
}