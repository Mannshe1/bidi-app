export default function Offline() {
  return (
    <main className="max-w-[390px] mx-auto min-h-screen bg-[#F7F3EC] text-[#1F2420] flex flex-col items-center justify-center p-6 text-center">
      <div className="w-14 h-3 bg-[#C8321E] rounded-md mb-6"></div>
      <h1 className="font-serif font-semibold text-[32px] mb-4">Vous êtes hors ligne</h1>
      <p className="text-[#6f6c64]">Vérifiez votre connexion internet et réessayez.</p>
    </main>
  )
}