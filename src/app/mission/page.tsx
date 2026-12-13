import Link from 'next/link'

export default function Mission() {
  return (
    <main className="min-h-screen bg-[var(--bidi-creme)] text-[var(--bidi-encre)] font-sans pb-20">
      <header className="sticky top-0 z-10 flex items-center px-4 md:px-8 h-16 bg-[var(--bidi-creme)] border-b-[1.5px] border-[var(--bidi-gris)]">
        <Link href="/" className="w-11 h-11 flex items-center justify-center rounded-full hover:bg-[var(--bidi-gris)] transition-colors">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M19 12H5"/><path d="m11 6-6 6 6 6"/></svg>
        </Link>
        <span className="font-serif font-semibold text-xl ml-2">BIDI</span>
      </header>

      <div className="max-w-3xl mx-auto px-4 pt-16">
        <div className="w-14 h-3 bg-[var(--bidi-piment)] rounded-md mb-6"></div>
        <h1 className="font-serif font-semibold text-[48px] leading-tight mb-8">Notre mission</h1>
        
        <div className="space-y-6 text-lg leading-relaxed text-[#3A403A]">
          <p>
            BIDI a pour vocation de devenir la référence des bonnes adresses à Ebolowa. Nous croyons que la gastronomie locale mérite d&apos;être valorisée à sa juste valeur.
          </p>
          <p>
            Notre mission est de guider les habitants et les visiteurs vers des expériences culinaires authentiques, en mettant en avant le savoir-faire des restaurateurs de notre ville.
          </p>
          <h2 className="font-serif font-semibold text-3xl mt-12 mb-4">Nos principes</h2>
          <ul className="list-disc pl-6 space-y-3">
            <li><strong>Indépendance :</strong> Nous refusons toute forme de paiement pour figurer dans notre guide.</li>
            <li><strong>Exigence :</strong> Chaque adresse est testée anonymement par notre équipe.</li>
            <li><strong>Transparence :</strong> Nous publions nos critères d&apos;évaluation et nos avis en toute honnêteté.</li>
            <li><strong>Proximité :</strong> Nous sommes un guide local, fait par des gens d&apos;ici, pour des gens d&apos;ici.</li>
          </ul>
        </div>
      </div>
    </main>
  )
}