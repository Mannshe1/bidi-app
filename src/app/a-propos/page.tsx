import Link from 'next/link'

export default function APropos() {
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
        <h1 className="font-serif font-semibold text-[48px] leading-tight mb-8">À propos de BIDI</h1>
        
        <div className="space-y-6 text-lg leading-relaxed text-[#3A403A]">
          <p>
            <strong className="text-[var(--bidi-encre)]">BIDI</strong> est né d&apos;une conviction simple : à Ebolowa, les meilleures adresses ne se trouvent pas toujours là où l&apos;on croit. Parfois, il suffit de pousser une petite porte, de suivre une odeur de braisé ou d&apos;écouter les conseils d&apos;un habitué.
          </p>
          <p>
            BIDI est un guide culinaire indépendant, chaleureux et exigeant. Notre mission est de mettre en lumière les restaurants, maquis, grillades et stands de rue qui font la richesse gastronomique de notre ville.
          </p>
          
          <hr className="border-[var(--bidi-gris)] my-10" />
          
          <h2 className="font-serif font-semibold text-3xl mt-12 mb-4">Notre mission</h2>
          <p>
            Nous ne sommes pas un simple annuaire. Chaque adresse que nous présentons a été visitée, goûtée et validée par notre équipe. Nous croyons à la transparence, à l&apos;authenticité et au travail des restaurateurs locaux.
          </p>
          <p>
            Notre objectif est de vous faire gagner du temps, de vous éviter les mauvaises surprises, et de vous donner envie de découvrir ce que notre ville a de meilleur à offrir.
          </p>

          <hr className="border-[var(--bidi-gris)] my-10" />

          <h2 className="font-serif font-semibold text-3xl mt-12 mb-4">Notre engagement</h2>
          <ul className="list-disc pl-6 space-y-3">
            <li><strong>Indépendance :</strong> Aucun restaurant ne peut payer pour figurer sur BIDI.</li>
            <li><strong>Qualité :</strong> Chaque adresse est visitée de manière anonyme avant d&apos;être publiée.</li>
            <li><strong>Transparence :</strong> Nous indiquons clairement nos critères de sélection.</li>
          </ul>
        </div>

        <div className="mt-16 pt-8 border-t border-[var(--bidi-gris)]">
          <p className="text-[#6f6c64] text-sm">
            Une question ? Un partenariat ? <Link href="/contact" className="underline hover:text-[var(--bidi-piment)]">Contactez-nous</Link>.
          </p>
        </div>
      </div>
    </main>
  )
}