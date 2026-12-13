import Link from 'next/link'

export default function MentionsLegales() {
  return (
    <main className="min-h-screen bg-[var(--bidi-creme)] text-[var(--bidi-encre)] font-sans pb-20">
      <header className="sticky top-0 z-10 flex items-center px-4 md:px-8 h-16 bg-[var(--bidi-creme)] border-b-[1.5px] border-[var(--bidi-gris)]">
        <Link href="/" className="w-11 h-11 flex items-center justify-center rounded-full hover:bg-[var(--bidi-gris)] transition-colors">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M19 12H5"/><path d="m11 6-6 6 6 6"/></svg>
        </Link>
        <span className="font-serif font-semibold text-xl ml-2">BIDI</span>
      </header>

      <div className="max-w-3xl mx-auto px-4 pt-16">
        <h1 className="font-serif font-semibold text-[40px] leading-tight mb-2">Mentions légales</h1>
        <p className="text-sm text-[#6f6c64] mb-8">Dernière mise à jour : Décembre 2026</p>
        
        <div className="space-y-6 text-base leading-relaxed text-[#3A403A]">
          <section>
            <h2 className="font-serif font-semibold text-2xl mb-2">1. Éditeur du site</h2>
            <p>Le site BIDI est édité par : <strong>[À COMPLÉTER PAR L&apos;ADMINISTRATEUR : Nom de l&apos;entreprise]</strong>.</p>
            <p>Adresse : <strong>[À COMPLÉTER : Adresse physique à Ebolowa]</strong>.</p>
            <p>Contact : <strong>[À COMPLÉTER : Adresse email de contact]</strong>.</p>
            <p>Numéro d&apos;immatriculation (RCCM) : <strong>[À COMPLÉTER]</strong>.</p>
          </section>

          <section>
            <h2 className="font-serif font-semibold text-2xl mb-2">2. Hébergement</h2>
            <p>Le site est hébergé par Vercel Inc. (440 N Barranca Ave #4133, Covina, CA 91723, États-Unis) et la base de données par Supabase Inc.</p>
          </section>

          <section>
            <h2 className="font-serif font-semibold text-2xl mb-2">3. Responsable de la publication</h2>
            <p>Le responsable de la publication est <strong>[À COMPLÉTER : Votre Nom]</strong>.</p>
          </section>

          <section>
            <h2 className="font-serif font-semibold text-2xl mb-2">4. Propriété intellectuelle</h2>
            <p>L&apos;ensemble des contenus présents sur BIDI (textes, logos, photographies) est protégé par le droit d&apos;auteur. Toute reproduction sans autorisation est interdite.</p>
          </section>
        </div>
      </div>
    </main>
  )
}