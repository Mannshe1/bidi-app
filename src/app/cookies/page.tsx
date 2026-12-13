import Link from 'next/link'

export default function Cookies() {
  return (
    <main className="min-h-screen bg-[var(--bidi-creme)] text-[var(--bidi-encre)] font-sans pb-20">
      <header className="sticky top-0 z-10 flex items-center px-4 md:px-8 h-16 bg-[var(--bidi-creme)] border-b-[1.5px] border-[var(--bidi-gris)]">
        <Link href="/" className="w-11 h-11 flex items-center justify-center rounded-full hover:bg-[var(--bidi-gris)] transition-colors">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M19 12H5"/><path d="m11 6-6 6 6 6"/></svg>
        </Link>
        <span className="font-serif font-semibold text-xl ml-2">BIDI</span>
      </header>

      <div className="max-w-3xl mx-auto px-4 pt-16">
        <h1 className="font-serif font-semibold text-[40px] leading-tight mb-2">Politique de cookies</h1>
        <p className="text-sm text-[#6f6c64] mb-8">Dernière mise à jour : Décembre 2026</p>
        
        <div className="space-y-6 text-base leading-relaxed text-[#3A403A]">
          <p>BIDI utilise uniquement des cookies strictement nécessaires au fonctionnement du site. Nous n&apos;utilisons aucun cookie publicitaire ou de traçage.</p>
          <section>
            <h2 className="font-serif font-semibold text-2xl mb-2">Cookies utilisés</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Cookies d&apos;authentification :</strong> Pour maintenir votre session connectée (Supabase Auth).</li>
              <li><strong>Stockage local :</strong> Pour sauvegarder vos restaurants favoris sur votre appareil.</li>
            </ul>
          </section>
        </div>
      </div>
    </main>
  )
}