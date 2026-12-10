'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import { useAuth } from '../../AuthProvider'

export default function AjouterRestaurant() {
  const router = useRouter()
  const { user, loading } = useAuth()
  
  const [chargement, setChargement] = useState(false)
  const [erreur, setErreur] = useState('')
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [photosSupp, setPhotosSupp] = useState<File[]>([])
  const [livraison, setLivraison] = useState(false)

  if (!loading && !user) {
    router.push('/pro')
    return null
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files)
      // On limite à 3 photos supplémentaires (pour un total de 4 avec la photo de couverture)
      setPhotosSupp(files.slice(0, 3))
    }
  }

  const uploadImage = async (file: File) => {
    const fileExt = file.name.split('.').pop()
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`
    
    const { error } = await supabase.storage
      .from('photos-restaurants')
      .upload(fileName, file)

    if (error) throw error

    const { data } = supabase.storage.from('photos-restaurants').getPublicUrl(fileName)
    return data.publicUrl
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setChargement(true)
    setErreur('')

    const formData = new FormData(e.currentTarget)
    let imageUrl = null
    const urlsPhotosSupp: string[] = []

    try {
      // 1. Upload de la photo de couverture
      if (imageFile) {
        imageUrl = await uploadImage(imageFile)
      }

      // 2. Upload des photos supplémentaires
      for (const photo of photosSupp) {
        const url = await uploadImage(photo)
        urlsPhotosSupp.push(url)
      }

      // 3. Enregistrement du restaurant
      const nouveauRestaurant = {
        nom: formData.get('nom'),
        quartier: formData.get('quartier'),
        categorie: formData.get('categorie'),
        description: formData.get('description'),
        adresse: formData.get('adresse'),
        horaires: formData.get('horaires'),
        prix: formData.get('prix'),
        telephone: formData.get('telephone'),
        whatsapp: formData.get('whatsapp') || formData.get('telephone'), // Si pas de whatsapp, on prend le tel
        livraison: livraison,
        proprietaire_id: user?.id,
        est_valide: false,
        image_url: imageUrl
      }

      const { data: restoData, error: restoError } = await supabase
        .from('restaurants')
        .insert([nouveauRestaurant])
        .select()
        .single()

      if (restoError) throw restoError

      // 4. Enregistrement des photos supplémentaires dans la table 'photos'
      if (urlsPhotosSupp.length > 0 && restoData) {
        const photosToInsert = urlsPhotosSupp.map(url => ({
          restaurant_id: restoData.id,
          url: url
        }))

        const { error: photosError } = await supabase
          .from('photos')
          .insert(photosToInsert)

        if (photosError) throw photosError
      }

      router.push('/pro')
    } catch (err: any) {
      console.error(err)
      setErreur("Erreur lors de l'enregistrement. Vérifiez les données.")
      setChargement(false)
    }
  }

  return (
    <main className="max-w-[390px] mx-auto min-h-screen bg-[#F7F3EC] text-[#1F2420] pb-20 font-sans">
      <header className="sticky top-0 z-10 flex items-center px-4 h-16 bg-[#F7F3EC] border-b-[1.5px] border-[#D8D2C6]">
        <button onClick={() => router.push('/pro')} className="w-11 h-11 flex items-center justify-center rounded-full hover:bg-[#D8D2C6]">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M19 12H5"/><path d="m11 6-6 6 6 6"/></svg>
        </button>
        <h1 className="font-serif font-semibold text-2xl ml-2">Nouveau restaurant</h1>
      </header>

      <form onSubmit={handleSubmit} className="p-4 space-y-4">
        {/* Photos */}
        <div className="p-4 bg-white border-2 border-[#D8D2C6] rounded-xl space-y-4">
          <div>
            <label className="block text-[12px] font-semibold tracking-wider uppercase text-[#6f6c64] mb-2">Photo de couverture (Obligatoire)</label>
            <input 
              type="file" 
              accept="image/*" 
              onChange={(e) => setImageFile(e.target.files?.[0] || null)}
              className="w-full text-sm text-[#6f6c64] file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-[#1F2420] file:text-[#F7F3EC] hover:file:bg-[#3A403A]"
            />
          </div>
          <div>
            <label className="block text-[12px] font-semibold tracking-wider uppercase text-[#6f6c64] mb-2">Photos supplémentaires (Max 3)</label>
            <input 
              type="file" 
              accept="image/*" 
              multiple
              onChange={handleFileChange}
              className="w-full text-sm text-[#6f6c64] file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-[#D8D2C6] file:text-[#1F2420] hover:file:bg-[#C0B9AA]"
            />
          </div>
        </div>

        {/* Infos de base */}
        <div>
          <label className="block text-[12px] font-semibold tracking-wider uppercase text-[#6f6c64] mb-1">Nom du restaurant</label>
          <input name="nom" required type="text" className="w-full h-12 px-4 bg-white border-2 border-[#D8D2C6] rounded-xl outline-none focus:border-[#1F2420]" />
        </div>

        <div className="flex gap-2">
          <div className="flex-1">
            <label className="block text-[12px] font-semibold tracking-wider uppercase text-[#6f6c64] mb-1">Quartier</label>
            <input name="quartier" required type="text" className="w-full h-12 px-4 bg-white border-2 border-[#D8D2C6] rounded-xl outline-none focus:border-[#1F2420]" />
          </div>
          <div className="flex-1">
            <label className="block text-[12px] font-semibold tracking-wider uppercase text-[#6f6c64] mb-1">Catégorie</label>
            <select name="categorie" required className="w-full h-12 px-4 bg-white border-2 border-[#D8D2C6] rounded-xl outline-none focus:border-[#1F2420]">
              <option value="maquis">Maquis</option>
              <option value="grillades">Grillades</option>
              <option value="traditionnel">Traditionnel</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-[12px] font-semibold tracking-wider uppercase text-[#6f6c64] mb-1">Adresse complète</label>
          <input name="adresse" required type="text" className="w-full h-12 px-4 bg-white border-2 border-[#D8D2C6] rounded-xl outline-none focus:border-[#1F2420]" />
        </div>

        <div>
          <label className="block text-[12px] font-semibold tracking-wider uppercase text-[#6f6c64] mb-1">Description courte</label>
          <textarea name="description" required className="w-full h-24 p-4 bg-white border-2 border-[#D8D2C6] rounded-xl outline-none focus:border-[#1F2420] resize-none"></textarea>
        </div>

        <div className="flex gap-2">
          <div className="flex-1">
            <label className="block text-[12px] font-semibold tracking-wider uppercase text-[#6f6c64] mb-1">Horaires</label>
            <input name="horaires" required type="text" placeholder="11h - 23h" className="w-full h-12 px-4 bg-white border-2 border-[#D8D2C6] rounded-xl outline-none focus:border-[#1F2420]" />
          </div>
          <div className="flex-1">
            <label className="block text-[12px] font-semibold tracking-wider uppercase text-[#6f6c64] mb-1">Prix</label>
            <input name="prix" required type="text" placeholder="2000 - 5000 FCFA" className="w-full h-12 px-4 bg-white border-2 border-[#D8D2C6] rounded-xl outline-none focus:border-[#1F2420]" />
          </div>
        </div>

        {/* Contact */}
        <div className="flex gap-2">
          <div className="flex-1">
            <label className="block text-[12px] font-semibold tracking-wider uppercase text-[#6f6c64] mb-1">Téléphone</label>
            <input name="telephone" required type="tel" className="w-full h-12 px-4 bg-white border-2 border-[#D8D2C6] rounded-xl outline-none focus:border-[#1F2420]" />
          </div>
          <div className="flex-1">
            <label className="block text-[12px] font-semibold tracking-wider uppercase text-[#6f6c64] mb-1">WhatsApp (Optionnel)</label>
            <input name="whatsapp" type="tel" placeholder="Idem si vide" className="w-full h-12 px-4 bg-white border-2 border-[#D8D2C6] rounded-xl outline-none focus:border-[#1F2420]" />
          </div>
        </div>

        {/* Livraison */}
        <div className="flex items-center gap-3 p-4 bg-white border-2 border-[#D8D2C6] rounded-xl">
          <input 
            type="checkbox" 
            id="livraison" 
            checked={livraison}
            onChange={(e) => setLivraison(e.target.checked)}
            className="w-6 h-6 accent-[#1F2420]" 
          />
          <label htmlFor="livraison" className="font-semibold text-[#1F2420] cursor-pointer">
            Ce restaurant propose la livraison à domicile
          </label>
        </div>

        {erreur && <p className="text-[#C8321E] font-semibold text-sm">{erreur}</p>}

        <button type="submit" disabled={chargement} className="w-full h-[52px] mt-6 bg-[#1F2420] text-[#F7F3EC] rounded-full font-semibold text-lg disabled:opacity-70">
          {chargement ? 'Enregistrement...' : 'Enregistrer mon restaurant'}
        </button>
      </form>
    </main>
  )
}