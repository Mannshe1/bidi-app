'use client'

import { useState, useMemo, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import FicheRestaurant from './FicheRestaurant'

type Restaurant = {
  id: string
  nom: string
  quartier: string
  categorie: string
  horaires: string
  adresse: string | null
  prix: string | null
  telephone: string | null
  whatsapp: string | null
  livraison: boolean
  est_valide: boolean
  image_url: string | null
  created_at?: string
  numero_ordre?: number
  photos?: { url: string }[]
}

export default function AccueilClient({ restaurantsInitiaux }: { restaurantsInitiaux: Restaurant[] }) {
  const [filtreActif, setFiltreActif] = useState('tous')
  const [searchQuery, setSearchQuery] = useState('')
  const [restoSelectionne, setRestoSelectionne] = useState<Restaurant | null>(null)
  const [favoris, setFavoris] = useState<string[]>([])
  
  const [placeholderIndex, setPlaceholderIndex] = useState(0)
  const placeholders = [
    "Qu'est-ce qui vous ferait plaisir aujourd'hui ?",
    "Un poisson braisé ce soir ?",
    "Un maquis près de chez vous ?",
    "Envie de grillades ?"
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setPlaceholderIndex((prev) => (prev + 1) % placeholders.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [placeholders.length])

  useEffect(() => {
    const favorisSauvegardes = localStorage.getItem('bidi-favoris')
    if (favorisSauvegardes) {
      setFavoris(JSON.parse(favorisSauvegardes))
    }
  }, [])

  const toggleFavori = (e: React.MouseEvent, id: string) => {
    e.stopPropagation()
    let nouveauxFavoris;
    if (favoris.includes(id)) {
      nouveauxFavoris = favoris.filter(favId => favId !== id)
    } else {
      nouveauxFavoris = [...favoris, id]
    }
    setFavoris(nouveauxFavoris)
    localStorage.setItem('bidi-favoris', JSON.stringify(nouveauxFavoris))
  }

  const categories = [
    { id: 'tous', label: 'Tous' },
    { id: 'maquis', label: 'Maquis' },
    { id: 'grillades', label: 'Grillades' },
    { id: 'traditionnel', label: 'Traditionnel' },
  ]

  const restaurantsFiltres = useMemo(() => {
    let resultat = restaurantsInitiaux
    if (filtreActif !== 'tous') {
      resultat = resultat.filter(r => r.categorie === filtreActif)
    }
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase()
      resultat = resultat.filter(r => 
        r.nom.toLowerCase().includes(query) || 
        r.quartier.toLowerCase().includes(query)
      )
    }
    return resultat
  }, [filtreActif, searchQuery, restaurantsInitiaux])

  const estNouveau = (dateCreation?: string) => {
    if (!dateCreation) return false
    const date = new Date(dateCreation)
    const maintenant = new Date()
    const differenceEnJours = (maintenant.getTime() - date.getTime()) / (1000 * 3600 * 24)
    return differenceEnJours < 7
  }

  return (
    <div className="w-full max-w-6xl mx-auto">
      <div className="w-14 h-3 bg-[#C8321E] rounded-md mb-4"></div>
      <h1 className="font-serif font-semibold text-[56px] md:text-[72px] leading-[1.15] tracking-tight">
        Ebolowa,<br />à table.
      </h1>
      <p className="text-[#6f6c64] mt-4 text-lg max-w-lg">
        Découvrez les meilleures adresses gastronomiques de la ville, sélectionnées par notre équipe.
      </p>

      <div className="relative mt-8 max-w-2xl">
        <svg className="absolute left-4 top-3.5 w-6 h-6 z-20" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>
        
        <input 
          type="search" 
          placeholder="" 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="relative z-10 w-full h-[52px] pl-[52px] pr-4 bg-white border-2 border-[#D8D2C6] rounded-full text-base outline-none focus:border-[#1F2420]" 
        />

        {searchQuery === '' && (
          <div className="absolute left-[52px] top-0 h-[52px] flex items-center pointer-events-none overflow-hidden w-[calc(100%-68px)] z-20">
            <AnimatePresence mode="wait">
              <motion.span
                key={placeholderIndex}
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -10, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="text-[#6f6c64] text-base whitespace-nowrap"
              >
                {placeholders[placeholderIndex]}
              </motion.span>
            </AnimatePresence>
          </div>
        )}
      </div>

      <div className="flex gap-2 mt-6 overflow-x-auto pb-2 scrollbar-hide">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setFiltreActif(cat.id)}
            className={`px-5 py-3 border-2 rounded-full text-[13px] font-semibold tracking-wider uppercase whitespace-nowrap transition-colors duration-200
              ${filtreActif === cat.id 
                ? 'border-[#1F2420] bg-[#1F2420] text-[#F7F3EC]' 
                : 'border-[#D8D2C6] text-[#1F2420] hover:border-[#1F2420]'
              }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="grid gap-8 mt-12 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {restaurantsFiltres.map((resto, index) => (
          <motion.div 
            key={resto.id} 
            onClick={() => setRestoSelectionne(resto)}
            whileHover={{ y: -4 }}
            className="relative block w-full text-left cursor-pointer bg-[#F7F3EC] border-2 border-[#D8D2C6] rounded-[20px] p-4 shadow-sm hover:shadow-md transition-shadow"
            style={{ animationDelay: `${index * 60}ms`, animationFillMode: 'both' }}
          >
            <div className="aspect-[16/10] bg-[#D8D2C6] rounded-xl mb-4 relative overflow-hidden flex items-center justify-center">
              {resto.image_url ? (
                <motion.img 
                  src={resto.image_url} 
                  alt={resto.nom} 
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.4 }}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              ) : (
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm">
                  <div className="flex gap-1">
                    <div className="w-2.5 h-2.5 bg-[#A9B99A] rounded-full"></div>
                    <div className="w-2.5 h-2.5 bg-[#C8321E] rounded-full"></div>
                  </div>
                </div>
              )}

              <div className="absolute top-2 left-2 flex flex-col gap-1 z-10">
                {estNouveau(resto.created_at) && (
                  <span className="bg-[#C8321E] text-white text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-md">
                    Nouveau
                  </span>
                )}
                {resto.livraison && (
                  <span className="bg-[#A9B99A] text-[#1F2420] text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-md flex items-center gap-1">
                    🛵 Livraison
                  </span>
                )}
              </div>

              <button 
                onClick={(e) => toggleFavori(e, resto.id)}
                className="absolute top-2 right-2 w-10 h-10 flex items-center justify-center bg-white/80 backdrop-blur-sm rounded-full hover:bg-white transition-colors z-10"
              >
                <svg 
                  className={`w-5 h-5 transition-colors ${favoris.includes(resto.id) ? 'fill-[#C8321E] stroke-[#C8321E]' : 'fill-none stroke-[#1F2420]'}`} 
                  strokeWidth="2" viewBox="0 0 24 24"
                >
                  <path d="M7 3h10v18l-5-4-5 4z"/>
                </svg>
              </button>
            </div>
            <div>
              {/* Affichage du numéro fixe */}
              <p className="font-serif italic font-semibold text-2xl text-[#1F2420] m-0">
                N° {resto.numero_ordre ? String(resto.numero_ordre).padStart(2, '0') : '01'}
              </p>
              <h2 className="font-serif font-semibold text-2xl mt-1 m-0">{resto.nom}</h2>
              <p className="text-[12px] font-semibold tracking-wider uppercase text-[#6f6c64] mt-2 m-0">
                {resto.quartier} · {resto.horaires}
              </p>
            </div>
          </motion.div>
        ))}
        
        {restaurantsFiltres.length === 0 && (
          <p className="text-center text-[#6f6c64] mt-10 col-span-full">Aucune adresse ne correspond à votre recherche.</p>
        )}
      </div>

      <FicheRestaurant 
        resto={restoSelectionne} 
        onClose={() => setRestoSelectionne(null)} 
        photosSupp={restoSelectionne?.photos?.map(p => p.url) || []} 
      />
    </div>
  )
}