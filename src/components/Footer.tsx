import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="w-full bg-[#1F2420] text-[#F7F3EC] mt-20 pt-16 pb-8 px-4 md:px-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Colonne 1 : BIDI */}
        <div>
          <h3 className="font-serif font-semibold text-2xl mb-4">BIDI</h3>
          <ul className="space-y-2 text-sm text-[#D8D2C6]">
            <li><Link href="/a-propos" className="hover:text-[#C8321E] transition-colors">À propos</Link></li>
            <li><Link href="/mission" className="hover:text-[#C8321E] transition-colors">Notre mission</Link></li>
            <li><Link href="/contact" className="hover:text-[#C8321E] transition-colors">Contact</Link></li>
          </ul>
        </div>

        {/* Colonne 2 : Explorer */}
        <div>
          <h4 className="font-semibold text-sm tracking-wider uppercase mb-4 text-[#A9B99A]">Explorer</h4>
          <ul className="space-y-2 text-sm text-[#D8D2C6]">
            <li><Link href="/" className="hover:text-[#C8321E] transition-colors">Restaurants</Link></li>
            <li><Link href="/" className="hover:text-[#C8321E] transition-colors">Catégories</Link></li>
            <li><Link href="/pro/ajouter" className="hover:text-[#C8321E] transition-colors">Proposer un restaurant</Link></li>
          </ul>
        </div>

        {/* Colonne 3 : Restaurateurs */}
        <div>
          <h4 className="font-semibold text-sm tracking-wider uppercase mb-4 text-[#A9B99A]">Restaurateurs</h4>
          <ul className="space-y-2 text-sm text-[#D8D2C6]">
            <li><Link href="/pro/ajouter" className="hover:text-[#C8321E] transition-colors">Référencer mon restaurant</Link></li>
            <li><Link href="/pro" className="hover:text-[#C8321E] transition-colors">Espace Pro</Link></li>
          </ul>
        </div>

        {/* Colonne 4 : Informations Légales */}
        <div>
          <h4 className="font-semibold text-sm tracking-wider uppercase mb-4 text-[#A9B99A]">Informations</h4>
          <ul className="space-y-2 text-sm text-[#D8D2C6]">
            <li><Link href="/mentions-legales" className="hover:text-[#C8321E] transition-colors">Mentions légales</Link></li>
            <li><Link href="/confidentialite" className="hover:text-[#C8321E] transition-colors">Confidentialité</Link></li>
            <li><Link href="/cgu" className="hover:text-[#C8321E] transition-colors">CGU</Link></li>
            <li><Link href="/cookies" className="hover:text-[#C8321E] transition-colors">Cookies</Link></li>
          </ul>
        </div>

      </div>

      <div className="max-w-6xl mx-auto mt-12 pt-8 border-t border-[#3A403A] text-center text-sm text-[#6f6c64]">
        © 2026 BIDI — Les bonnes adresses d'Ebolowa.
      </div>
    </footer>
  )
}