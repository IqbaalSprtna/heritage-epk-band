import Image from "next/image";
import { bandData } from "../lib/data";

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center p-6 md:p-12 border-b-2 border-heritage-ink/20">
      {/* 1. Header Bagian Atas ala Koran (Est. Date & Slogan) */}
      <div className="w-full max-w-7xl flex flex-col md:flex-row justify-between items-center border-t-2 border-b-2 border-heritage-ink py-4 mb-12 font-header tracking-widest text-sm md:text-base text-heritage-ink/80">
        <div className="mb-2 md:mb-0">VOL. I / NO. 1</div>
        <div className="font-bold text-center">{bandData.slogan}</div>
        <div>LONDON, UK</div>
      </div>

      {/* 2. Nama Band - Headline Utama (Typography heavy) */}
      <div className="w-full max-w-7xl text-center mb-12">
        <h1 className="font-header text-6xl md:text-9xl lg:text-[160px] font-extrabold leading-none tracking-tighter text-heritage-ink uppercase break-words">
          {bandData.name}
        </h1>
        {/* Garis dekoratif di bawah nama band */}
        <div className="w-full h-1 bg-heritage-ink mt-2"></div>
        <div className="w-full h-0.5 bg-heritage-ink mt-1"></div>
      </div>

      {/* 3. Foto Band dengan Frame Klasik */}
      <div className="w-full max-w-5xl relative group">
        {/* Efek bayangan dan rotasi sedikit agar terlihat seperti foto fisik yang ditempel */}
        <div className="absolute -inset-2 bg-heritage-ink/5 rotate-1 group-hover:rotate-0 transition-transform duration-500 rounded-sm"></div>

        <div className="relative photo-frame overflow-hidden rotate-[-1deg] group-hover:rotate-0 transition-transform duration-500 ease-in-out">
          {/* Gunakan filter grayscale untuk memperkuat vibe vintage */}
          <Image
            src={bandData.heroImage}
            alt={`Foto utama ${bandData.name}`}
            width={1200}
            height={800}
            className="w-full h-auto object-cover grayscale hover:grayscale-0 transition-all duration-1000 ease-in-out scale-105 group-hover:scale-100"
            priority // Prioritaskan pemuatan gambar ini (LCP)
          />
        </div>

        {/* Caption Foto ala Koran */}
        <p className="font-body italic text-center text-heritage-ink/70 mt-6 text-lg">
          Keterangan foto: The Midnight Echoes saat sesi rekaman di Abbey Road
          Studios, Winter 1978.
        </p>
      </div>

      {/* 4. Tanda Panah Scroll Down (Optional, gaya klasik) */}
      <div className="mt-20 animate-bounce text-heritage-ink/50 text-3xl">
        ↓
      </div>
    </section>
  );
}
