import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="w-full bg-[var(--bidi-encre)] text-[var(--bidi-papier)] mt-20 pt-16 pb-8 px-4 md:px-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        
        <div>
          <h3 className="font-serif font-semibold text-2xl mb-4">BIDI</h3>
          <ul className="space-y-2 text-sm text-[var(--bidi-gris)]">
            <li><Link href="/a-propos" className="hover:text-[var(--bidi-piment)] transition-colors">À propos</Link></li>
            <li><Link href="/mission" className="hover:text-[var(--bidi-piment)] transition-colors">Notre mission</Link></li>
            <li><Link href="/contact" className="hover:text-[var(--bidi-piment)] transition-colors">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-sm tracking-wider uppercase mb-4 text-[var(--bidi-sauge)]">Explorer</h4>
          <ul className="space-y-2 text-sm text-[var(--bidi-gris)]">
            <li><Link href="/" className="hover:text-[var(--bidi-piment)] transition-colors">Restaurants</Link></li>
            <li><Link href="/" className="hover:text-[var(--bidi-piment)] transition-colors">Catégories</Link></li>
            <li><Link href="/pro/ajouter" className="hover:text-[var(--bidi-piment)] transition-colors">Proposer un restaurant</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-sm tracking-wider uppercase mb-4 text-[var(--bidi-sauge)]">Restaurateurs</h4>
          <ul className="space-y-2 text-sm text-[var(--bidi-gris)]">
            <li><Link href="/pro/ajouter" className="hover:text-[var(--bidi-piment)] transition-colors">Référencer mon restaurant</Link></li>
            <li><Link href="/pro" className="hover:text-[var(--bidi-piment)] transition-colors">Espace Pro</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-sm tracking-wider uppercase mb-4 text-[var(--bidi-sauge)]">Informations</h4>
          <ul className="space-y-2 text-sm text-[var(--bidi-gris)]">
            <li><Link href="/mentions-legales" className="hover:text-[var(--bidi-piment)] transition-colors">Mentions légales</Link></li>
            <li><Link href="/confidentialite" className="hover:text-[var(--bidi-piment)] transition-colors">Confidentialité</Link></li>
            <li><Link href="/cgu" className="hover:text-[var(--bidi-piment)] transition-colors">CGU</Link></li>
            <li><Link href="/cookies" className="hover:text-[var(--bidi-piment)] transition-colors">Cookies</Link></li>
          </ul>
        </div>

      </div>

      <div className="max-w-6xl mx-auto mt-12 pt-8 border-t border-[#3A403A] text-center text-sm text-[#6f6c64]">
        © 2026 BIDI — Les bonnes adresses d&apos;Ebolowa.
      </div>
    </footer>
  )
}