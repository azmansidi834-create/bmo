import BmoCharacter from "@/components/BmoCharacter";

export default function Home() {
  return (
    <main className="min-h-screen p-10 bg-zinc-950 text-zinc-200 font-sans overflow-hidden">
      
      <div className="max-w-3xl relative z-10">
        <h1 className="text-4xl font-bold mb-4">Area Kerja / Artikel</h1>
        <p className="text-lg text-zinc-400 mb-8">
          Ini adalah simulasi layar utama. Jika kursor masuk ke area ini (mengetik/riset),
          BMO akan bergeser menghindar agar tidak menutupi.
        </p>
        
        <div id="area-kerja" className="h-96 rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 shadow-2xl">
          <p className="text-zinc-500 font-mono">Kode atau dataset spasial kamu di sini...</p>
        </div>
      </div>

      {/* 
        PERBAIKAN: Kontainer ini menjadi "Lintasan BMO".
        w-full memanjang dari kiri ke kanan.
        pointer-events-none memastikan klik mouse tidak terblokir kontainer invisibel ini.
      */}
      <div className="fixed bottom-6 left-0 right-0 h-[260px] pointer-events-none z-50">
        <BmoCharacter />
      </div>

    </main>
  );
}