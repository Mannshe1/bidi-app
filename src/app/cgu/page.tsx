import Link from 'next/link'

export default function CGU() {
  return (
    <main className="min-h-screen bg-[var(--bidi-creme)] text-[var(--bidi-encre)] font-sans pb-20">
      <header className="sticky top-0 z-10 flex items-center px-4 md:px-8 h-16 bg-[var(--bidi-creme)] border-b-[1.5px] border-[var(--bidi-gris)]">
        <Link href="/" className="w-11 h-11 flex items-center justify-center rounded-full hover:bg-[var(--bidi-gris)] transition-colors">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M19 12H5"/><path d="m11 6-6 6 6 6"/></svg>
        </Link>
        <span className="font-serif font-semibold text-xl ml-2">BIDI</span>
      </header>

      <div className="max-w-3xl mx-auto px-4 pt-16">
        <h1 className="font-serif font-semibold text-[40px] leading-tight mb-2">Conditions Générales d&apos;Utilisation</h1>
        <p className="text-sm text-[#6f6c64] mb-8">Dernière mise à jour : Décembre 2026</p>
        
        <div className="space-y-6 text-base leading-relaxed text-[#3A403A]">
          <section>
            <h2 className="font-serif font-semibold text-2xl mb-2">1. Objet</h2>
            <p>BIDI est un guide gastronomique en ligne. L&apos;utilisation du site implique l&apos;acceptation pleine et entière des présentes CGU.</p>
          </section>

          <section>
            <h2 className="font-serif font-semibold text-2xl mb-2">2. Comptes utilisateurs</h2>
            <p>Les restaurateurs peuvent créer un compte pour référencer leur établissement. Ils s&apos;engagent à fournir des informations exactes. BIDI se réserve le droit de supprimer tout compte ou contenu non conforme.</p>
          </section>

          <section>
            <h2 className="font-serif font-semibold text-2xl mb-2">3. Responsabilité</h2>
            <p>BIDI s&apos;efforce de fournir des informations exactes, mais ne peut garantir l&apos;exhaustivité ou la mise à jour permanente des données. Les utilisateurs sont invités à vérifier les informations directement auprès des établissements.</p>
          </section>
        </div>
      </div>
    </main>
  )
}