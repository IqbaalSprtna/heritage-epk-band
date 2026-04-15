import { bandData } from "../lib/data";

export default function Reviews() {
  return (
    <section className="w-full max-w-7xl mx-auto py-24 px-6 md:px-12 bg-heritage-cream border-y-2 border-heritage-ink/10">
      <div className="text-center mb-16">
        <h2 className="font-header text-4xl font-bold uppercase tracking-widest text-heritage-ink/40">
          What the Press Says
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
        {bandData.reviews.map((review, index) => (
          <div key={index} className="flex flex-col items-center text-center">
            <span className="text-6xl font-header text-heritage-gold mb-4">
              “
            </span>
            <p className="font-header text-2xl md:text-3xl italic leading-relaxed text-heritage-ink mb-6">
              {review.quote}
            </p>
            <div className="w-12 h-[2px] bg-heritage-ink/20 mb-4"></div>
            <p className="font-body font-bold uppercase tracking-[0.2em] text-sm">
              — {review.author}, {review.year}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
