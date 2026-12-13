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

  if (authLoading) return <p className="text-center mt-20 text-[var(--bidi-encre)]">Chargement...</p>

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault()
    setErreur('')
    setSucces('')
    setChargement(true)

    if (isInscription) {
      const { error } = await supabase.auth.signUp({ email, password })
      if (error) setErreur(error.message)
      else setSucces("Compte créé avec succès !")
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) setErreur("Identifiants incorrects.")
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

  if (user) {
    return (
      <main className="max-w-[390px] mx-auto min-h-screen bg-[var(--bidi-creme)] text-[var(--bidi-encre)] p-4 pt-20 pb-40">
        <div className="w-14 h-3 bg-[var(--bidi-piment)] rounded-md mb-4"></div>
        <h1 className="font-serif font-semibold text-[40px] leading-tight m-0">Bienvenue</h1>
        <p className="mt-2 text-[#6f6c64]">Connecté : {user.email}</p>
        
        <div className="grid gap-4 mt-8">
          <a href="/pro/ajouter" className="flex items-center gap-4 w-full p-4 bg-[var(--bidi-carte)] border-2 border-[var(--bidi-gris)] rounded-[20px] text-left transition-transform active:scale-[0.98]">
            <div className="w-12 h-12 flex items-center justify-center bg-[var(--bidi-sauge-clair)] rounded-xl">
              <svg className="w-6 h-6 text-[var(--bidi-encre)]" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M12 5v14"/><path d="M5 12h14"/></svg>
            </div>
            <div className="flex-1">
              <h2 className="font-serif font-semibold text-2xl m-0">Ajouter un restaurant</h2>
              <p className="text-[#6f6c64] text-sm m-0 mt-1">Créez votre fiche en quelques minutes</p>
            </div>
          </a>
          
          <button className="flex items-center gap-4 w-full p-4 bg-[var(--bidi-carte)] border-2 border-[var(--bidi-gris)] rounded-[20px] text-left transition-transform active:scale-[0.98]">
            <div className="w-12 h-12 flex items-center justify-center bg-[var(--bidi-sauge-clair)] rounded-xl">
              <svg className="w-6 h-6 text-[var(--bidi-encre)]" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>
            </div>
            <div className="flex-1">
              <h2 className="font-serif font-semibold text-2xl m-0">Modifier les photos</h2>
              <p className="text-[#6f6c64] text-sm m-0 mt-1">Ajoutez ou remplacez vos images</p>
            </div>
          </button>
          
          <button className="flex items-center gap-4 w-full p-4 bg-[var(--bidi-carte)] border-2 border-[var(--bidi-gris)] rounded-[20px] text-left transition-transform active:scale-[0.98]">
            <div className="w-12 h-12 flex items-center justify-center bg-[var(--bidi-sauge-clair)] rounded-xl">
              <svg className="w-6 h-6 text-[var(--bidi-encre)]" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M5 6h14"/><path d="M5 12h14"/><path d="M5 18h9"/></svg>
            </div>
            <div className="flex-1">
              <h2 className="font-serif font-semibold text-2xl m-0">Mettre à jour le menu</h2>
              <p className="text-[#6f6c64] text-sm m-0 mt-1">Plats, prix et horaires</p>
            </div>
          </button>
        </div>

        <MesRestaurants />

        <button onClick={() => supabase.auth.signOut()} className="mt-12 w-full h-[52px] border-2 border-[var(--bidi-gris)] rounded-full font-semibold hover:border-[var(--bidi-encre)] transition-colors">
          Déconnexion
        </button>

        <div className="mt-16 pt-8 border-t border-[var(--bidi-gris)]">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-[#6f6c64] mb-4">Zone de danger</h3>
          {!showDeleteConfirm ? (
            <button onClick={() => setShowDeleteConfirm(true)} className="w-full h-[52px] border-2 border-[var(--bidi-piment)] text-[var(--bidi-piment)] rounded-full font-semibold hover:bg-[var(--bidi-piment)] hover:text-white transition-colors">
              Supprimer mon compte
            </button>
          ) : (
            <div className="p-4 bg-[var(--bidi-piment)] text-white rounded-2xl">
              <p className="font-semibold mb-4">Action irréversible. Supprimer tous vos restaurants ?</p>
              <div className="flex gap-2">
                <button onClick={() => setShowDeleteConfirm(false)} className="flex-1 h-[44px] bg-white text-[var(--bidi-piment)] rounded-full font-semibold">Annuler</button>
                <button onClick={supprimerCompte} disabled={suppressionEnCours} className="flex-1 h-[44px] bg-[var(--bidi-encre)] text-white rounded-full font-semibold">
                  {suppressionEnCours ? '...' : 'Oui, supprimer'}
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="fixed bottom-6 left-0 right-0 px-4 flex justify-center z-40">
          <div className="flex items-center gap-3 w-full max-w-[358px] p-4 bg-[var(--bidi-sauge)] text-[var(--bidi-encre)] rounded-[20px] shadow-sm">
            <svg className="w-6 h-6 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>
            <span className="text-sm font-medium leading-tight">Votre dossier est en cours de validation par l&apos;équipe BIDI</span>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-[var(--bidi-creme)] text-[var(--bidi-encre)] font-sans flex flex-col md:flex-row">
      
      <div className="w-full md:w-1/2 bg-[var(--bidi-encre)] text-[var(--bidi-papier)] p-8 md:p-16 flex flex-col justify-center relative">
        <button onClick={() => router.push('/')} className="absolute top-6 left-6 md:top-8 md:left-8 w-11 h-11 flex items-center justify-center rounded-full hover:bg-white/10 transition-colors">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M19 12H5"/><path d="m11 6-6 6 6 6"/></svg>
        </button>
        
        <div className="mt-12 md:mt-0">
          <div className="w-14 h-3 bg-[var(--bidi-piment)] rounded-md mb-6"></div>
          <h1 className="font-serif font-semibold text-[40px] md:text-[56px] leading-tight m-0">
            Rejoignez<br />le guide.
          </h1>
          <p className="text-[var(--bidi-gris)] mt-4 text-lg max-w-sm">
            Faites découvrir votre restaurant aux habitants et visiteurs d&apos;Ebolowa.
          </p>
        </div>
      </div>

      <div className="w-full md:w-1/2 flex items-center justify-center p-6 md:p-16 bg-[var(--bidi-creme)]">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
          <h2 className="font-serif font-semibold text-[32px] m-0">
            {isInscription ? 'Créer un compte' : 'Se connecter'}
          </h2>
          <p className="text-[#6f6c64] mt-2 mb-8">
            {isInscription ? 'Inscrivez-vous en tant que restaurateur.' : 'Accédez à votre espace gérant.'}
          </p>

          <form onSubmit={handleAuth} className="space-y-4">
            <div>
              <label className="block text-[12px] font-semibold tracking-wider uppercase text-[#6f6c64] mb-2">Adresse Email</label>
              <input 
                type="email" 
                placeholder="gerant@exemple.com" 
                value={email}
                onChange={(e) => { setEmail(e.target.value); setErreur(''); }}
                className="w-full h-[56px] px-5 bg-[var(--bidi-carte)] border-2 border-[var(--bidi-gris)] rounded-full outline-none focus:border-[var(--bidi-encre)] transition-colors"
              />
            </div>

            <div>
              <label className="block text-[12px] font-semibold tracking-wider uppercase text-[#6f6c64] mb-2">Mot de passe</label>
              <input 
                type="password" 
                placeholder="••••••••" 
                value={password}
                onChange={(e) => { setPassword(e.target.value); setErreur(''); }}
                className="w-full h-[56px] px-5 bg-[var(--bidi-carte)] border-2 border-[var(--bidi-gris)] rounded-full outline-none focus:border-[var(--bidi-encre)] transition-colors"
              />
            </div>
            
            {erreur && <p className="text-[var(--bidi-piment)] font-semibold flex items-center gap-2"><span>⚠️</span>{erreur}</p>}
            {succes && <p className="text-[var(--bidi-feuille)] font-semibold flex items-center gap-2"><span>✅</span>{succes}</p>}

            <button type="submit" disabled={chargement} className="w-full h-[56px] mt-4 bg-[var(--bidi-encre)] text-[var(--bidi-papier)] rounded-full font-semibold text-lg flex items-center justify-center disabled:opacity-70 hover:bg-[#3A403A] transition-colors">
              {chargement ? 'Chargement...' : (isInscription ? "S'inscrire" : 'Se connecter')}
            </button>
          </form>

          <div className="mt-8 text-center">
            <button 
              onClick={() => { setIsInscription(!isInscription); setErreur(''); setSucces(''); }}
              className="text-sm font-semibold text-[#6f6c64] underline hover:text-[var(--bidi-encre)]"
            >
              {isInscription ? 'Déjà un compte ? Se connecter' : 'Pas encore de compte ? S\'inscrire'}
            </button>
          </div>
        </motion.div>
      </div>
    </main>
  )
}