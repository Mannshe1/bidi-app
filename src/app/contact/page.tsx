import Link from 'next/link'

export default function Contact() {
  return (
    <main className="min-h-screen bg-[#F7F3EC] text-[#1F2420] font-sans pb-20">
      <header className="sticky top-0 z-10 flex items-center px-4 md:px-8 h-16 bg-[#F7F3EC] border-b-[1.5px] border-[#D8D2C6]">
        <Link href="/" className="w-11 h-11 flex items-center justify-center rounded-full hover:bg-[#D8D2C6] transition-colors">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M19 12H5"/><path d="m11 6-6 6 6 6"/></svg>
        </Link>
        <span className="font-serif font-semibold text-xl ml-2">BIDI</span>
      </header>

      <div className="max-w-2xl mx-auto px-4 pt-16">
        <div className="w-14 h-3 bg-[#C8321E] rounded-md mb-6"></div>
        <h1 className="font-serif font-semibold text-[48px] leading-tight mb-4">Contactez-nous</h1>
        <p className="text-[#6f6c64] mb-8">Une question, une suggestion ou un problème ? Écrivez-nous.</p>

        <form className="space-y-4 bg-white p-6 rounded-2xl border-2 border-[#D8D2C6]">
          <div>
            <label className="block text-[12px] font-semibold tracking-wider uppercase text-[#6f6c64] mb-1">Votre nom</label>
            <input type="text" className="w-full h-12 px-4 bg-[#F7F3EC] border-2 border-[#D8D2C6] rounded-xl outline-none focus:border-[#1F2420]" />
          </div>
          <div>
            <label className="block text-[12px] font-semibold tracking-wider uppercase text-[#6f6c64] mb-1">Votre email</label>
            <input type="email" className="w-full h-12 px-4 bg-[#F7F3EC] border-2 border-[#D8D2C6] rounded-xl outline-none focus:border-[#1F2420]" />
          </div>
          <div>
            <label className="block text-[12px] font-semibold tracking-wider uppercase text-[#6f6c64] mb-1">Message</label>
            <textarea className="w-full h-32 p-4 bg-[#F7F3EC] border-2 border-[#D8D2C6] rounded-xl outline-none focus:border-[#1F2420] resize-none"></textarea>
          </div>
          <button type="button" className="w-full h-[52px] bg-[#1F2420] text-[#F7F3EC] rounded-full font-semibold hover:bg-[#3A403A] transition-colors">
            Envoyer le message
          </button>
          <p className="text-xs text-center text-[#6f6c64] mt-2">Fonctionnalité d'envoi en cours de développement.</p>
        </form>
      </div>
    </main>
  )
}