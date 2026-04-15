import { bandData } from "../lib/data";

export default function VideoSection() {
  return (
    <section className="w-full max-w-7xl mx-auto py-24 px-6 md:px-12 bg-heritage-cream">
      <div className="border-2 border-heritage-ink p-4 md:p-8">
        <h2 className="font-header text-4xl font-bold mb-8 uppercase text-center tracking-tighter">
          Live Performance Archive
        </h2>
        <div className="relative aspect-video w-full photo-frame grayscale hover:grayscale-0 transition-all duration-700 ease-in-out">
          <iframe
            src={bandData.videoUrl}
            className="absolute inset-0 w-full h-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
        <p className="mt-6 font-body italic text-center text-heritage-ink/60">
          Direkam secara langsung di Studio 2, Abbey Road (2026).
        </p>
      </div>
    </section>
  );
}
