'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function BottomNav() {
  const pathname = usePathname()

  // On cache la navigation sur les pages de l'espace pro et admin
  if (pathname.startsWith('/pro') || pathname.startsWith('/admin')) return null

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-[#F7F3EC] border-t-[1.5px] border-[#D8D2C6] md:hidden pb-[env(safe-area-inset-bottom)]">
      <div className="flex justify-around items-center h-16 max-w-[390px] mx-auto">
        
        {/* Bouton Accueil */}
        <Link 
          href="/" 
          className={`flex flex-col items-center justify-center w-full h-full gap-1 transition-colors ${pathname === '/' ? 'text-[#1F2420]' : 'text-[#6f6c64]'}`}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path d="M4 11.500 12 4l8 7.500V20H4z"/><path d="M10 20v-5h4v5"/>
          </svg>
          <span className="text-[10px] font-semibold uppercase tracking-wider">Accueil</span>
        </Link>

        {/* Bouton Recherche */}
        <button 
          onClick={() => {
            window.scrollTo({ top: 0, behavior: 'smooth' })
            // On déclenche un focus sur l'input de recherche s'il existe
            const input = document.querySelector('input[type="search"]') as HTMLInputElement
            if (input) setTimeout(() => input.focus(), 300)
          }}
          className="flex flex-col items-center justify-center w-full h-full gap-1 text-[#6f6c64]"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>
          </svg>
          <span className="text-[10px] font-semibold uppercase tracking-wider">Recherche</span>
        </button>

        {/* Bouton Profil */}
        <Link 
          href="/pro" 
          className={`flex flex-col items-center justify-center w-full h-full gap-1 transition-colors ${pathname.startsWith('/pro') ? 'text-[#1F2420]' : 'text-[#6f6c64]'}`}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.400 3.600-7 8-7s8 2.600 8 7"/>
          </svg>
          <span className="text-[10px] font-semibold uppercase tracking-wider">Profil</span>
        </Link>

      </div>
    </nav>
  )
}