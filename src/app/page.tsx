import { Suspense } from 'react'
import { supabase } from '@/lib/supabase'
import AccueilClient from './AccueilClient'
import Footer from '@/components/Footer'
import BottomNav from '@/components/BottomNav'

async function DonneesAccueil() {
  // On récupère les restaurants ET leurs photos liées via la relation
  const { data: restaurants, error } = await supabase
    .from('restaurants')
    .select(`
      *,
      photos (url)
    `)
    .eq('est_valide', true)
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Erreur de chargement:', error)
    return <p className="text-center text-[#6f6c64] mt-10">Erreur de chargement des données.</p>
  }

  return <AccueilClient restaurantsInitiaux={restaurants || []} />
}

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F7F3EC] text-[#1F2420] font-sans w-full flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-10 flex items-center justify-between px-4 md:px-8 h-16 bg-[#F7F3EC] border-b-[1.5px] border-[#D8D2C6]">
        <a href="#" className="w-9 h-9 flex items-center justify-center bg-[#1F2420] text-[#F7F3EC] rounded-[10px] font-serif font-semibold text-2xl">
          B
        </a>
        <a href="/pro" className="w-11 h-11 flex items-center justify-center rounded-full hover:bg-[#D8D2C6] transition-colors">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/></svg>
        </a>
      </header>

      {/* Contenu principal avec marge en bas pour la BottomNav sur mobile */}
      <div className="px-4 md:px-8 pt-12 pb-24 md:pb-20 max-w-7xl mx-auto flex-1 w-full">
        <Suspense fallback={<p className="text-center text-[#6f6c64] mt-10">Chargement des adresses...</p>}>
          <DonneesAccueil />
        </Suspense>
      </div>

      {/* Le Footer est ajouté ici */}
      <Footer />
      
      {/* La Bottom Navigation pour mobile */}
      <BottomNav />
    </main>
  )
}