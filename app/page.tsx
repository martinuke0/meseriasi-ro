import Link from 'next/link'

const trades = [
  { name: 'Electrician', city: 'București', rating: 4.8, jobs: 120 },
  { name: 'Instalator', city: 'Cluj-Napoca', rating: 4.9, jobs: 85 },
  { name: 'Zidar', city: 'Timișoara', rating: 4.7, jobs: 200 },
  { name: 'Sudor', city: 'Brașov', rating: 4.6, jobs: 60 },
]

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      <header className="bg-blue-600 text-white p-6">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">Meseriasi.ro</h1>
          <nav>
            <Link href="#how" className="mr-4 hover:underline">Cum funcționează</Link>
            <Link href="#list" className="hover:underline">Meseriași</Link>
          </nav>
        </div>
      </header>

      <section className="py-20 text-center max-w-4xl mx-auto px-4">
        <h2 className="text-4xl font-bold mb-4">Găsește meseriași calificați rapid</h2>
        <p className="text-xl text-gray-600 mb-8">
          România are deficit major de electricieni, instalatori, zidari. Noi îi conectăm pe cei buni cu clienții care au nevoie.
        </p>
        <button className="bg-blue-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-blue-700">
          Postează un job
        </button>
      </section>

      <section id="list" className="max-w-6xl mx-auto px-4 py-12">
        <h3 className="text-2xl font-bold mb-6">Meseriași disponibili</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {trades.map((t) => (
            <div key={t.name} className="bg-white p-6 rounded-lg shadow">
              <h4 className="font-bold text-lg">{t.name}</h4>
              <p className="text-gray-600">{t.city}</p>
              <p className="mt-2">⭐ {t.rating} · {t.jobs} lucrări</p>
              <button className="mt-4 w-full bg-blue-100 text-blue-700 py-2 rounded hover:bg-blue-200">
                Contactează
              </button>
            </div>
          ))}
        </div>
      </section>

      <footer className="bg-gray-800 text-white p-6 text-center mt-12">
        <p>© 2026 Meseriasi.ro — Soluție practică pentru deficitul de meseriași din România.</p>
      </footer>
    </main>
  )
}