import Link from 'next/link'

export default function Confidentialite() {
  return (
    <main className="min-h-screen bg-[var(--bidi-creme)] text-[var(--bidi-encre)] font-sans pb-20">
      <header className="sticky top-0 z-10 flex items-center px-4 md:px-8 h-16 bg-[var(--bidi-creme)] border-b-[1.5px] border-[var(--bidi-gris)]">
        <Link href="/" className="w-11 h-11 flex items-center justify-center rounded-full hover:bg-[var(--bidi-gris)] transition-colors">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M19 12H5"/><path d="m11 6-6 6 6 6"/></svg>
        </Link>
        <span className="font-serif font-semibold text-xl ml-2">BIDI</span>
      </header>

      <div className="max-w-3xl mx-auto px-4 pt-16">
        <h1 className="font-serif font-semibold text-[40px] leading-tight mb-2">Politique de confidentialité</h1>
        <p className="text-sm text-[#6f6c64] mb-8">Dernière mise à jour : Décembre 2026</p>
        
        <div className="space-y-6 text-base leading-relaxed text-[#3A403A]">
          <p>BIDI respecte votre vie privée et s&apos;engage à protéger vos données personnelles conformément à la loi camerounaise n° 2024/017 relative à la protection des données à caractère personnel.</p>
          
          <section>
            <h2 className="font-serif font-semibold text-2xl mb-2">1. Données collectées</h2>
            <p>Nous collectons les données suivantes : adresse email (lors de la création d&apos;un compte Pro), numéro de téléphone (lors de l&apos;ajout d&apos;un restaurant), et données de navigation (favoris).</p>
          </section>

          <section>
            <h2 className="font-serif font-semibold text-2xl mb-2">2. Utilisation des données</h2>
            <p>Vos données sont utilisées uniquement pour le fonctionnement du service : authentification, affichage des restaurants, et gestion de vos favoris. Nous ne vendons jamais vos données.</p>
          </section>

          <section>
            <h2 className="font-serif font-semibold text-2xl mb-2">3. Vos droits</h2>
            <p>Vous disposez d&apos;un droit d&apos;accès, de modification et de suppression de vos données. Pour exercer ce droit, contactez-nous à <strong>[À COMPLÉTER : Email de contact]</strong>.</p>
          </section>
        </div>
      </div>
    </main>
  )
}