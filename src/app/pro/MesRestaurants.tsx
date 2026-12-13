'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useAuth } from '../AuthProvider'

type Restaurant = {
  id: string
  nom: string
  quartier: string
  est_valide: boolean
}

export default function MesRestaurants() {
  const { user } = useAuth()
  const [restaurants, setRestaurants] = useState<Restaurant[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchMesRestos() {
      if (!user) return
      
      const { data, error } = await supabase
        .from('restaurants')
        .select('id, nom, quartier, est_valide')
        .eq('proprietaire_id', user.id)
        .order('created_at', { ascending: false })

      if (error) console.error("ERREUR SUPABASE (MesRestaurants) :", error)
      if (!error && data) setRestaurants(data)
      setLoading(false)
    }

    fetchMesRestos()
  }, [user])

  if (loading) return <p className="text-[#6f6c64] text-sm mt-4">Chargement...</p>
  
  if (restaurants.length === 0) {
    return (
      <div className="mt-8 p-4 bg-[var(--bidi-carte)] border-2 border-[var(--bidi-gris)] rounded-2xl text-center">
        <p className="text-[#6f6c64] text-sm m-0">Vous n&apos;avez pas encore ajouté de restaurant.</p>
      </div>
    )
  }

  return (
    <div className="mt-8">
      <h2 className="font-serif font-semibold text-2xl mb-4">Mes adresses</h2>
      <div className="grid gap-3">
        {restaurants.map((resto) => (
          <div key={resto.id} className="p-4 bg-[var(--bidi-carte)] border-2 border-[var(--bidi-gris)] rounded-2xl flex justify-between items-center">
            <div>
              <h3 className="font-serif font-semibold text-lg m-0">{resto.nom}</h3>
              <p className="text-[12px] text-[#6f6c64] uppercase tracking-wider m-0">{resto.quartier}</p>
            </div>
            
            {resto.est_valide ? (
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[var(--bidi-sauge-clair)] text-[var(--bidi-feuille)]">
                Validé
              </span>
            ) : (
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[var(--bidi-miel)]/20 text-[var(--bidi-encre)]">
                En attente
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}