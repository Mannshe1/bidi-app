'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { supabase } from '@/lib/supabase'
import { useAuth } from '../AuthProvider'
import MesRestaurants from './MesRestaurants'

export default function EspacePro() {
  const router = useRouter()
  const { user, loading: authLoading } = useAuth()
  
  const [isInscription, setIsInscription] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [erreur, setErreur] = useState('')
  const [succes, setSucces] = useState('')
  const [chargement, setChargement] = useState(false)

  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [suppressionEnCours, setSuppressionEnCours] = useState(false)

  if (authLoading) return <p className="text-center mt-20">Chargement...</p>

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault()
    setErreur('')
    setSucces('')
    setChargement(true)

    if (isInscription) {
      // Inscription
      const { error } = await supabase.auth.signUp({
        email,
        password,
      })
      if (error) {
        setErreur(error.message)
      } else {
        setSucces("Compte créé avec succès ! Vous êtes maintenant connecté.")
      }
    } else {
      // Connexion
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })
      if (error) {
        setErreur("Identifiants incorrects.")
      }
    }
    setChargement(false)
  }

  const supprimerCompte = async () => {
    setSuppressionEnCours(true)
    const { error } = await supabase.rpc('delete_user')
    
    if (error) {
      alert("Erreur lors de la suppression.")
      setSuppressionEnCours(false)
    } else {
      await supabase.auth.signOut()
      router.push('/')
    }
  }

  // --- VUE DASHBOARD (Si connecté) ---
  if (user) {
    return (
      <main className="max-w-[390px] mx-auto min-h-screen bg-[#F7F3EC] text-[#1F2420] p-4 pt-20 pb-32">
        <div className="w-14 h-3 bg-[#C8321E] rounded-md mb-4"></div>
        <h1 className="font-serif font-semibold text-[40px] leading-tight m-0">Bienvenue</h1>
        <p className="mt-2 text-[#6f6c64]">Connecté : {user.email}</p>
        
        <div className="grid gap-4 mt-8">
          <a href="/pro/ajouter" className="flex items-center gap-4 w-full p-4 bg-[#F7F3EC] border-2 border-[#D8D2C6] rounded-[20px] text-left transition-transform active:scale-[0.98]">
            <div className="w-12 h-12 flex items-center justify-center bg-[#D8D2C6] rounded-xl text-xl">➕</div>
            <div className="flex-1">
              <h2 className="font-serif font-semibold text-2xl m-0">Ajouter un restaurant</h2>
              <p className="text-[#6f6c64] text-sm m-0 mt-1">Créez votre fiche en quelques minutes</p>
            </div>
          </a>
        </div>

        <MesRestaurants />

        <button onClick={() => supabase.auth.signOut()} className="mt-12 w-full h-[52px] border-2 border-[#D8D2C6] rounded-full font-semibold hover:border-[#1F2420] transition-colors">
          Déconnexion
        </button>

        <div className="mt-16 pt-8 border-t border-[#D8D2C6]">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-[#6f6c64] mb-4">Zone de danger</h3>
          {!showDeleteConfirm ? (
            <button onClick={() => setShowDeleteConfirm(true)} className="w-full h-[52px] border-2 border-[#C8321E] text-[#C8321E] rounded-full font-semibold hover:bg-[#C8321E] hover:text-white transition-colors">
              Supprimer mon compte
            </button>
          ) : (
            <div className="p-4 bg-[#C8321E] text-white rounded-2xl">
              <p className="font-semibold mb-4">Action irréversible. Supprimer tous vos restaurants ?</p>
              <div className="flex gap-2">
                <button onClick={() => setShowDeleteConfirm(false)} className="flex-1 h-[44px] bg-white text-[#C8321E] rounded-full font-semibold">Annuler</button>
                <button onClick={supprimerCompte} disabled={suppressionEnCours} className="flex-1 h-[44px] bg-[#1F2420] text-white rounded-full font-semibold">
                  {suppressionEnCours ? '...' : 'Oui, supprimer'}
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    )
  }

  // --- VUE CONNEXION / INSCRIPTION ---
  return (
    <main className="max-w-[390px] mx-auto min-h-screen bg-[#F7F3EC] text-[#1F2420] font-sans relative overflow-hidden">
      <header className="sticky top-0 z-10 flex items-center justify-between px-4 h-16 bg-[#F7F3EC]">
        <button onClick={() => router.push('/')} className="w-11 h-11 flex items-center justify-center rounded-full hover:bg-[#D8D2C6]">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M19 12H5"/><path d="m11 6-6 6 6 6"/></svg>
        </button>
      </header>

      <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="px-4 pt-6">
        <div className="w-14 h-3 bg-[#C8321E] rounded-md mb-4"></div>
        <h1 className="font-serif font-semibold text-[40px] leading-tight m-0">
          {isInscription ? 'Créer un compte' : 'Espace Pro'}
        </h1>
        <p className="text-lg mt-2">
          {isInscription ? 'Rejoignez BIDI en tant que restaurateur.' : 'Gérez votre adresse sur BIDI.'}
        </p>

        <form onSubmit={handleAuth} className="mt-10 space-y-4">
          <div>
            <label className="block text-[12px] font-semibold tracking-wider uppercase text-[#6f6c64] mb-2">Adresse Email</label>
            <input 
              type="email" 
              placeholder="gerant@exemple.com" 
              value={email}
              onChange={(e) => { setEmail(e.target.value); setErreur(''); }}
              className="w-full h-[56px] px-5 bg-white border-2 border-[#D8D2C6] rounded-full outline-none focus:border-[#1F2420]"
            />
          </div>

          <div>
            <label className="block text-[12px] font-semibold tracking-wider uppercase text-[#6f6c64] mb-2">Mot de passe</label>
            <input 
              type="password" 
              placeholder="••••••••" 
              value={password}
              onChange={(e) => { setPassword(e.target.value); setErreur(''); }}
              className="w-full h-[56px] px-5 bg-white border-2 border-[#D8D2C6] rounded-full outline-none focus:border-[#1F2420]"
            />
          </div>
          
          {erreur && <p className="text-[#C8321E] font-semibold flex items-center gap-2"><span>⚠️</span>{erreur}</p>}
          {succes && <p className="text-[#A9B99A] font-semibold flex items-center gap-2"><span>✅</span>{succes}</p>}

          <button type="submit" disabled={chargement} className="w-full h-[56px] mt-4 bg-[#1F2420] text-[#F7F3EC] rounded-full font-semibold text-lg flex items-center justify-center disabled:opacity-70">
            {chargement ? 'Chargement...' : (isInscription ? "S'inscrire" : 'Se connecter')}
          </button>
        </form>

        <div className="mt-8 text-center">
          <button 
            onClick={() => { setIsInscription(!isInscription); setErreur(''); setSucces(''); }}
            className="text-sm font-semibold text-[#6f6c64] underline hover:text-[#1F2420]"
          >
            {isInscription ? 'Déjà un compte ? Se connecter' : 'Pas encore de compte ? S\'inscrire'}
          </button>
        </div>
      </motion.div>
    </main>
  )
}