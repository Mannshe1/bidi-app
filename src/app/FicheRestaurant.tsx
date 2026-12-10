'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { supabase } from '@/lib/supabase'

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
  image_url: string | null
  numero_ordre?: number
}

export default function FicheRestaurant({ resto, onClose, photosSupp = [] }: { resto: Restaurant | null, onClose: () => void, photosSupp?: string[] }) {
  const [photoActive, setPhotoActive] = useState(0)
  
  const [showSignalement, setShowSignalement] = useState(false)
  const [motif, setMotif] = useState('')
  const [message, setMessage] = useState('')
  const [envoiEnCours, setEnvoiEnCours] = useState(false)
  const [succes, setSucces] = useState('')

  if (!resto) return null

  const toutesLesPhotos = [
    ...(resto.image_url ? [resto.image_url] : []),
    ...photosSupp
  ]

  const photoActuelle = toutesLesPhotos[photoActive]
  const messageWhatsApp = encodeURIComponent(`Bonjour, je vous contacte via l'application BIDI. Je souhaite avoir des informations sur votre établissement.`)
  const lienWhatsApp = `https://wa.me/${resto.whatsapp?.replace(/\D/g, '')}?text=${messageWhatsApp}`

  const envoyerSignalement = async () => {
    if (!motif) return
    setEnvoiEnCours(true)
    
    const { error } = await supabase.from('signalements').insert([{
      restaurant_id: resto.id,
      type_signalement: motif,
      message: message
    }])
    
    if (!error) {
      setSucces("Merci ! Votre signalement a bien été pris en compte.")
      setTimeout(() => {
        setShowSignalement(false)
        setSucces('')
        setMotif('')
        setMessage('')
      }, 2000)
    }
    setEnvoiEnCours(false)
  }

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex justify-center items-end md:items-center p-0 md:p-6">
        <motion.div 
          initial={{ opacity: 0 }} animate={{ opacity: 0.6 }} exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-[#1F2420] backdrop-blur-sm"
        />

        <motion.div 
          initial={{ y: "100%", opacity: 0 }} 
          animate={{ y: 0, opacity: 1 }} 
          exit={{ y: "100%", opacity: 0 }}
          transition={{ type: "spring", damping: 25, stiffness: 200 }}
          className="relative w-full max-w-[390px] md:max-w-3xl h-[92vh] md:h-auto md:max-h-[85vh] bg-white rounded-t-[20px] md:rounded-[20px] flex flex-col overflow-hidden shadow-2xl"
        >
          <div className="flex justify-center py-3 bg-white z-10 cursor-pointer md:hidden" onClick={onClose}>
            <div className="w-10 h-1 bg-[#D8D2C6] rounded-full"></div>
          </div>

          <motion.button 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onClose} 
            className="hidden md:flex absolute top-4 right-4 z-20 w-10 h-10 bg-white/80 backdrop-blur rounded-full items-center justify-center hover:bg-[#D8D2C6]"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
          </motion.button>

          <div className="overflow-y-auto pb-24 md:pb-0 flex flex-col md:flex-row h-full">
            
            <div className="relative w-full md:w-1/2 bg-[#D8D2C6] flex flex-col">
              <div className="relative aspect-[4/3] md:aspect-auto md:flex-1 overflow-hidden flex items-center justify-center">
                {photoActuelle ? (
                  <img 
                    src={photoActuelle} 
                    alt={resto.nom} 
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-sm z-10">
                    <div className="flex gap-1">
                      <div className="w-3 h-3 bg-[#A9B99A] rounded-full"></div>
                      <div className="w-3 h-3 bg-[#C8321E] rounded-full"></div>
                    </div>
                  </div>
                )}

                {toutesLesPhotos.length > 1 && (
                  <>
                    <button 
                      onClick={() => setPhotoActive(prev => prev > 0 ? prev - 1 : toutesLesPhotos.length - 1)}
                      className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/50 hover:bg-white rounded-full flex items-center justify-center z-20"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="m15 18-6-6 6-6"/></svg>
                    </button>
                    <button 
                      onClick={() => setPhotoActive(prev => prev < toutesLesPhotos.length - 1 ? prev + 1 : 0)}
                      className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/50 hover:bg-white rounded-full flex items-center justify-center z-20"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="m9 18 6-6-6-6"/></svg>
                    </button>
                  </>
                )}

                {photoActuelle && (
                  <div className="absolute bottom-0 left-0 right-0 h-3/4 flex justify-center gap-6 opacity-60 pointer-events-none">
                    <div className="w-8 h-12 bg-white rounded-full blur-md animate-[vapeur_3s_ease-out_infinite]"></div>
                    <div className="w-10 h-16 bg-white rounded-full blur-md animate-[vapeur_4s_ease-out_infinite_0.5s]"></div>
                    <div className="w-8 h-12 bg-white rounded-full blur-md animate-[vapeur_3.5s_ease-out_infinite_1s]"></div>
                  </div>
                )}
              </div>

              {toutesLesPhotos.length > 1 && (
                <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-20">
                  {toutesLesPhotos.map((_, idx) => (
                    <button 
                      key={idx}
                      onClick={() => setPhotoActive(idx)}
                      className={`w-2 h-2 rounded-full transition-colors ${idx === photoActive ? 'bg-white' : 'bg-white/50'}`}
                    />
                  ))}
                </div>
              )}
            </div>

            <div className="w-full md:w-1/2 flex flex-col p-6">
              <div className="flex justify-between items-start">
                <div>
                  {/* Affichage du numéro fixe */}
                  <p className="font-serif italic font-semibold text-2xl text-[#1F2420] m-0">
                    N° {resto.numero_ordre ? String(resto.numero_ordre).padStart(2, '0') : '01'}
                  </p>
                  <h2 className="font-serif font-semibold text-[36px] leading-tight m-0 mt-1">{resto.nom}</h2>
                  <p className="text-[12px] font-semibold tracking-wider uppercase text-[#6f6c64] mt-2 m-0">
                    {resto.quartier} · {resto.horaires}
                  </p>
                </div>
                
                <div className="shrink-0 mt-2">
                  <svg width="60" height="60" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="50" cy="50" r="46" stroke="#C8321E" strokeWidth="4"/>
                    <circle cx="50" cy="50" r="38" stroke="#C8321E" strokeWidth="2"/>
                    <text x="50" y="65" fontFamily="Fraunces, serif" fontSize="40" fontWeight="bold" fill="#1F2420" textAnchor="middle">B</text>
                  </svg>
                </div>
              </div>

              {resto.livraison && (
                <div className="mt-4 inline-flex items-center gap-2 bg-[#A9B99A] text-[#1F2420] px-3 py-1 rounded-full w-fit">
                  <span className="text-sm font-bold">🛵 Livraison disponible</span>
                </div>
              )}

              <hr className="border-[#D8D2C6] my-6" />

              <div>
                <h3 className="font-serif font-semibold text-2xl mb-4">Infos pratiques</h3>
                <div className="space-y-4">
                  <div className="flex gap-3">
                    <span className="text-xl">📍</span>
                    <div>
                      <p className="text-[12px] font-semibold tracking-wider uppercase text-[#6f6c64] m-0">Adresse</p>
                      <p className="m-0">{resto.adresse || 'Non renseignée'}</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <span className="text-xl">💰</span>
                    <div>
                      <p className="text-[12px] font-semibold tracking-wider uppercase text-[#6f6c64] m-0">Prix</p>
                      <p className="m-0">{resto.prix || 'Non renseigné'}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-auto pt-8 flex flex-col gap-2">
                {resto.whatsapp && (
                  <motion.a 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    href={lienWhatsApp}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full h-[52px] flex items-center justify-center gap-2 bg-[#25D366] text-white rounded-full font-semibold hover:bg-[#1DA851] transition-colors"
                  >
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                    Contacter sur WhatsApp
                  </motion.a>
                )}
                
                <div className="flex gap-2">
                  <motion.a 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    href={`tel:${resto.telephone || ''}`} 
                    className="flex-1 h-[52px] flex items-center justify-center bg-[#1F2420] text-[#F7F3EC] rounded-full font-semibold hover:bg-[#3A403A] transition-colors"
                  >
                    Appeler
                  </motion.a>
                  <motion.a 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    href={`https://maps.google.com/?q=${resto.nom} ${resto.adresse || ''}`} 
                    target="_blank" 
                    rel="noreferrer" 
                    className="flex-1 h-[52px] flex items-center justify-center border-2 border-[#D8D2C6] rounded-full font-semibold hover:border-[#1F2420] transition-colors"
                  >
                    Itinéraire
                  </motion.a>
                </div>

                <button 
                  onClick={() => setShowSignalement(true)}
                  className="text-sm text-[#6f6c64] underline hover:text-[#C8321E] mt-4 text-center"
                >
                  Signaler un problème
                </button>
              </div>
            </div>
          </div>

          {showSignalement && (
            <div className="absolute inset-0 bg-white/95 z-50 flex flex-col p-6 rounded-t-[20px] md:rounded-[20px]">
              <h3 className="font-serif font-semibold text-2xl mb-4">Signaler un problème</h3>
              
              {succes ? (
                <div className="p-4 bg-[#A9B99A] text-[#1F2420] rounded-xl font-semibold text-center">
                  {succes}
                </div>
              ) : (
                <>
                  <label className="text-sm font-semibold mb-2">Quel est le problème ?</label>
                  <select 
                    value={motif} 
                    onChange={(e) => setMotif(e.target.value)}
                    className="w-full h-12 px-4 bg-[#F7F3EC] border-2 border-[#D8D2C6] rounded-xl mb-4 outline-none focus:border-[#1F2420]"
                  >
                    <option value="">Sélectionnez un motif</option>
                    <option value="ferme">Le restaurant est fermé</option>
                    <option value="info_incorrecte">Les informations sont incorrectes</option>
                    <option value="abus">Contenu inapproprié</option>
                  </select>

                  <label className="text-sm font-semibold mb-2">Détails (optionnel)</label>
                  <textarea 
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full h-24 p-4 bg-[#F7F3EC] border-2 border-[#D8D2C6] rounded-xl mb-4 outline-none focus:border-[#1F2420] resize-none"
                    placeholder="Expliquez-nous ce qui ne va pas..."
                  />

                  <div className="flex gap-2 mt-auto">
                    <button 
                      onClick={() => setShowSignalement(false)}
                      className="flex-1 h-[52px] border-2 border-[#D8D2C6] rounded-full font-semibold"
                    >
                      Annuler
                    </button>
                    <button 
                      onClick={envoyerSignalement}
                      disabled={!motif || envoiEnCours}
                      className="flex-1 h-[52px] bg-[#1F2420] text-[#F7F3EC] rounded-full font-semibold disabled:opacity-50"
                    >
                      {envoiEnCours ? 'Envoi...' : 'Envoyer'}
                    </button>
                  </div>
                </>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  )
}