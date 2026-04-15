import { Download } from "lucide-react";
import { bandData } from "../lib/data";

export default function PressKit() {
  return (
    <section className="w-full max-w-7xl mx-auto py-24 px-6 md:px-12 border-t-2 border-heritage-ink/10">
      <div className="flex flex-col md:flex-row gap-12 items-start">
        {/* Sisi Kiri: Judul & Stempel */}
        <div className="md:w-1/3 relative">
          <h2 className="font-header text-5xl font-bold leading-none mb-4 uppercase">
            Press <br /> Materials
          </h2>
          <p className="font-body text-lg text-heritage-ink/70 mb-8">
            Unduh aset resmi untuk kebutuhan promosi, ulasan media, dan
            kebutuhan teknis panggung.
          </p>

          {/* Stempel Visual (Gaya Heritage) */}
          <div className="inline-block border-4 border-red-800/60 rounded-md px-4 py-2 rotate-[-15deg] opacity-70">
            <span className="font-header text-red-800/80 font-bold text-2xl uppercase tracking-[0.2em]">
              Approved
            </span>
          </div>
        </div>

        {/* Sisi Kanan: Kartu Aset (Gaya Label Kargo) */}
        <div className="md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {bandData.assets.map((asset, index) => (
            <div
              key={index}
              className="group relative bg-[#E8E4D9] border-2 border-heritage-ink/20 p-6 hover:border-heritage-ink transition-all cursor-pointer"
            >
              {/* Ornamen pojok ala kargo */}
              <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-heritage-ink/10 group-hover:border-heritage-ink transition-colors"></div>

              <div className="flex justify-between items-start mb-4">
                <div className="p-2 bg-heritage-ink text-heritage-cream">
                  {asset.icon}
                </div>
                <span className="font-header text-xs font-bold opacity-40 uppercase tracking-tighter">
                  {asset.type}
                </span>
              </div>

              <h3 className="font-header text-xl font-bold mb-1 uppercase group-hover:text-heritage-gold">
                {asset.name}
              </h3>
              <p className="font-body text-sm opacity-60 mb-6">
                File size: {asset.size}
              </p>

              <a
                href={asset.href}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 font-header text-sm font-bold uppercase border-b-2 border-heritage-ink pb-1 group-hover:gap-4 transition-all"
              >
                Download <Download size={14} />
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Footer Sederhana / Kontak Booking */}
      <div className="mt-32 text-center border-t border-heritage-ink/20 pt-12">
        <p className="font-header tracking-widest text-sm opacity-50 mb-4 uppercase">
          Booking & Management
        </p>
        <h4 className="font-header text-3xl font-bold italic underline decoration-heritage-gold underline-offset-8">
          hello@theechoes-mgmt.com
        </h4>
      </div>
    </section>
  );
}
