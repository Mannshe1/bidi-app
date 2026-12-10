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

export default function AdminPage() {
  const [estConnecte, setEstConnecte] = useState(false)
  const [motDePasse, setMotDePasse] = useState('')
  const [erreur, setErreur] = useState('')
  
  const [restaurants, setRestaurants] = useState<RestaurantEnAttente[]>([])
  const [chargement, setChargement] = useState(false)

  // Charger les restaurants en attente
  const fetchEnAttente = async () => {
    setChargement(true)
    const { data, error } = await supabase
      .from('restaurants')
      .select('id, nom, quartier, categorie, telephone')
      .eq('est_valide', false)
      .order('created_at', { ascending: false })

    if (error) {
      console.error("ERREUR DE CHARGEMENT ADMIN :", error)
    }
    if (data) setRestaurants(data)
    setChargement(false)
  }

  useEffect(() => {
    if (estConnecte) fetchEnAttente()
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
    // On appelle la fonction RPC créée dans Supabase pour éviter les blocages RLS
    const { error } = await supabase.rpc('valider_restaurant_admin', { resto_id: id })

    if (error) {
      console.error("ERREUR DE VALIDATION :", error)
      alert(`Erreur : ${error.message}`)
    } else {
      // Si succès, on retire le restaurant de la liste locale
      setRestaurants(restaurants.filter(r => r.id !== id))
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
    <main className="max-w-[390px] mx-auto min-h-screen bg-[#F7F3EC] text-[#1F2420] p-4 font-sans">
      <div className="flex justify-between items-center mb-6 mt-4">
        <h1 className="font-serif font-semibold text-3xl m-0">Admin BIDI</h1>
        <button onClick={() => setEstConnecte(false)} className="text-sm font-semibold underline text-[#6f6c64]">Quitter</button>
      </div>

      <h2 className="text-[12px] font-semibold tracking-wider uppercase text-[#6f6c64] mb-4">
        Adresses en attente de validation ({restaurants.length})
      </h2>

      {chargement && <p className="text-center text-[#6f6c64]">Chargement...</p>}

      {!chargement && restaurants.length === 0 && (
        <div className="p-6 bg-white border-2 border-[#D8D2C6] rounded-2xl text-center">
          <p className="text-[#6f6c64] m-0">Aucun restaurant en attente. Tout est à jour !</p>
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
    </main>
  )
}