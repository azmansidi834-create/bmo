import BmoCharacter from "@/components/BmoCharacter";

export default function Home() {
  return (
    <main className="min-h-screen p-10 bg-zinc-950 text-zinc-200 font-sans">
      
      {/* Area Kerja Utama */}
      <div className="max-w-3xl">
        <h1 className="text-4xl font-bold mb-4">Area Kerja / Artikel</h1>
        <p className="text-lg text-zinc-400 mb-8">
          Ini adalah simulasi layar utama tempat kamu mengetik analisis atau riset web.
          BMO ada di pojok kanan bawah, siap menemani.
        </p>
        
        <div className="h-96 rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <p className="text-zinc-500 font-mono">Kode atau dataset kamu di sini...</p>
        </div>
      </div>

      {/* Kontainer BMO yang melayang di pojok kanan bawah */}
      <div className="fixed bottom-6 right-6 z-50">
        <BmoCharacter />
      </div>

    </main>
  );
}