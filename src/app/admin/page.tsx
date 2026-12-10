'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'

type RestaurantEnAttente = {
  id: string
  nom: string
  quartier: string
  categorie: string
  telephone: string
}

type Signalement = {
  id: string
  restaurant_id: string
  type_signalement: string
  message: string | null
  created_at: string
}

export default function AdminPage() {
  const [estConnecte, setEstConnecte] = useState(false)
  const [motDePasse, setMotDePasse] = useState('')
  const [erreur, setErreur] = useState('')
  
  // Onglet actif : 'restaurants' ou 'signalements'
  const [ongletActif, setOngletActif] = useState<'restaurants' | 'signalements'>('restaurants')
  
  const [restaurants, setRestaurants] = useState<RestaurantEnAttente[]>([])
  const [signalements, setSignalements] = useState<Signalement[]>([])
  const [chargement, setChargement] = useState(false)

  // Charger les données
  const fetchData = async () => {
    setChargement(true)
    
    // 1. Charger les restaurants en attente
    const { data: restosData } = await supabase
      .from('restaurants')
      .select('id, nom, quartier, categorie, telephone')
      .eq('est_valide', false)
      .order('created_at', { ascending: false })
      
    if (restosData) setRestaurants(restosData)

    // 2. Charger les signalements non traités
    const { data: sigsData } = await supabase
      .from('signalements')
      .select('*')
      .eq('est_traite', false)
      .order('created_at', { ascending: false })
      
    if (sigsData) setSignalements(sigsData)

    setChargement(false)
  }

  useEffect(() => {
    if (estConnecte) fetchData()
  }, [estConnecte])

  const handleConnexion = (e: React.FormEvent) => {
    e.preventDefault()
    if (motDePasse === process.env.NEXT_PUBLIC_ADMIN_PASSWORD) {
      setEstConnecte(true)
      setErreur('')
    } else {
      setErreur('Mot de passe incorrect.')
    }
  }

  const validerRestaurant = async (id: string) => {
    const { error } = await supabase.rpc('valider_restaurant_admin', { resto_id: id })
    if (!error) {
      setRestaurants(restaurants.filter(r => r.id !== id))
    } else {
      alert(`Erreur : ${error.message}`)
    }
  }

  const marquerTraite = async (id: string) => {
    // On utilise une requête directe car c'est l'admin (anon) qui fait l'action
    const { error } = await supabase
      .from('signalements')
      .update({ est_traite: true })
      .eq('id', id)
      
    if (!error) {
      setSignalements(signalements.filter(s => s.id !== id))
    } else {
      alert(`Erreur : ${error.message}`)
    }
  }

  // --- VUE CONNEXION ADMIN ---
  if (!estConnecte) {
    return (
      <main className="max-w-[390px] mx-auto min-h-screen bg-[#1F2420] text-[#F7F3EC] flex flex-col items-center justify-center p-6">
        <div className="w-14 h-3 bg-[#C8321E] rounded-md mb-6"></div>
        <h1 className="font-serif font-semibold text-3xl mb-2">Accès Restreint</h1>
        <p className="text-[#A9B99A] text-sm mb-8 text-center">Espace réservé à l'équipe BIDI.</p>
        
        <form onSubmit={handleConnexion} className="w-full">
          <input 
            type="password" 
            placeholder="Mot de passe Admin" 
            value={motDePasse}
            onChange={(e) => setMotDePasse(e.target.value)}
            className="w-full h-[52px] px-4 bg-[#2A302B] border-2 border-[#3A403A] rounded-xl outline-none focus:border-[#C8321E] text-white mb-4"
          />
          {erreur && <p className="text-[#C8321E] text-sm font-semibold mb-4">{erreur}</p>}
          <button type="submit" className="w-full h-[52px] bg-[#C8321E] text-white rounded-xl font-semibold">
            Se connecter
          </button>
        </form>
      </main>
    )
  }

  // --- VUE DASHBOARD ADMIN ---
  return (
    <main className="max-w-[390px] mx-auto min-h-screen bg-[#F7F3EC] text-[#1F2420] p-4 font-sans pb-20">
      <div className="flex justify-between items-center mb-6 mt-4">
        <h1 className="font-serif font-semibold text-3xl m-0">Admin BIDI</h1>
        <button onClick={() => setEstConnecte(false)} className="text-sm font-semibold underline text-[#6f6c64]">Quitter</button>
      </div>

      {/* Onglets */}
      <div className="flex gap-2 mb-6 bg-[#D8D2C6] p-1 rounded-full">
        <button 
          onClick={() => setOngletActif('restaurants')}
          className={`flex-1 py-2 text-sm font-semibold rounded-full transition-colors ${ongletActif === 'restaurants' ? 'bg-white text-[#1F2420] shadow-sm' : 'text-[#6f6c64]'}`}
        >
          Restaurants ({restaurants.length})
        </button>
        <button 
          onClick={() => setOngletActif('signalements')}
          className={`flex-1 py-2 text-sm font-semibold rounded-full transition-colors ${ongletActif === 'signalements' ? 'bg-white text-[#1F2420] shadow-sm' : 'text-[#6f6c64]'}`}
        >
          Signalements ({signalements.length})
        </button>
      </div>

      {chargement && <p className="text-center text-[#6f6c64]">Chargement...</p>}

      {/* CONTENU : RESTAURANTS */}
      {ongletActif === 'restaurants' && (
        <>
          {!chargement && restaurants.length === 0 && (
            <div className="p-6 bg-white border-2 border-[#D8D2C6] rounded-2xl text-center">
              <p className="text-[#6f6c64] m-0">Aucun restaurant en attente.</p>
            </div>
          )}

          <div className="grid gap-4">
            {restaurants.map((resto) => (
              <div key={resto.id} className="p-4 bg-white border-2 border-[#D8D2C6] rounded-2xl">
                <h3 className="font-serif font-semibold text-xl m-0">{resto.nom}</h3>
                <p className="text-[12px] text-[#6f6c64] uppercase tracking-wider m-0 mt-1">{resto.quartier} · {resto.categorie}</p>
                <p className="text-sm mt-2 mb-4">📞 {resto.telephone}</p>
                
                <button 
                  onClick={() => validerRestaurant(resto.id)}
                  className="w-full h-10 bg-[#A9B99A] text-[#1F2420] rounded-full font-semibold flex items-center justify-center gap-2 transition-transform active:scale-[0.98]"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path d="m5 13 4 4L19 7"/></svg>
                  Valider le sceau
                </button>
              </div>
            ))}
          </div>
        </>
      )}

      {/* CONTENU : SIGNALEMENTS */}
      {ongletActif === 'signalements' && (
        <>
          {!chargement && signalements.length === 0 && (
            <div className="p-6 bg-white border-2 border-[#D8D2C6] rounded-2xl text-center">
              <p className="text-[#6f6c64] m-0">Aucun signalement en attente.</p>
            </div>
          )}

          <div className="grid gap-4">
            {signalements.map((sig) => (
              <div key={sig.id} className="p-4 bg-white border-2 border-[#C8321E] rounded-2xl">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-serif font-semibold text-lg m-0 text-[#C8321E]">
                    {sig.type_signalement === 'ferme' ? 'Restaurant fermé' : 
                     sig.type_signalement === 'info_incorrecte' ? 'Info incorrecte' : 'Contenu abusif'}
                  </h3>
                  <span className="text-xs text-[#6f6c64]">{new Date(sig.created_at).toLocaleDateString('fr-FR')}</span>
                </div>
                
                <p className="text-sm text-[#3A403A] mb-4 bg-[#F7F3EC] p-3 rounded-lg">
                  {sig.message || "Aucun détail fourni."}
                </p>
                
                <button 
                  onClick={() => marquerTraite(sig.id)}
                  className="w-full h-10 bg-[#1F2420] text-[#F7F3EC] rounded-full font-semibold transition-transform active:scale-[0.98]"
                >
                  Marquer comme traité
                </button>
              </div>
            ))}
          </div>
        </>
      )}
    </main>
  )
}