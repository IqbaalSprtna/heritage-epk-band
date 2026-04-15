export default function Biography() {
  return (
    <section className="w-full max-w-7xl mx-auto py-24 px-6 md:px-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Kolom Judul Kecil & Intro (3 Kolom) */}
        <div className="lg:col-span-4 border-l-4 border-heritage-ink pl-6 flex flex-col justify-between">
          <div>
            <h2 className="font-header text-4xl md:text-5xl font-bold leading-tight mb-6 uppercase">
              The Untold <br /> Stories of <br /> The Echoes
            </h2>
            <p className="font-body text-xl italic text-heritage-ink/80 leading-relaxed">
              &quot;Sebuah perjalanan melintasi waktu, menangkap esensi dari apa
              yang kita sebut sebagai suara kejujuran.&quot;
            </p>
          </div>

          {/* Ornamen Garis untuk Estetika */}
          <div className="hidden lg:block mt-8">
            <div className="w-20 h-1 bg-heritage-ink mb-1"></div>
            <div className="w-full h-[1px] bg-heritage-ink/30"></div>
          </div>
        </div>

        {/* Kolom Teks Utama (8 Kolom) - Layout Multi-Column */}
        <div className="lg:col-span-8">
          <div className="md:columns-2 gap-8 text-justify font-body text-lg leading-relaxed text-heritage-ink/90">
            {/* Dropcap (Huruf pertama besar) */}
            <span className="float-left text-7xl font-header font-bold mr-3 mt-1 leading-none text-heritage-ink">
              B
            </span>
            <p className="mb-4">
              erawal dari sebuah garasi kecil di sudut London tahun 1978, The
              Midnight Echoes tidak pernah berencana untuk menjadi ikon. Dengan
              peralatan seadanya dan semangat yang meluap, mereka mulai merekam
              suara-suara yang saat itu dianggap terlalu mentah oleh industri
              arus utama.
            </p>

            <p className="mb-4">
              Keunikan mereka terletak pada kejujuran lirik dan penggunaan
              instrumen vintage yang memberikan tekstur hangat—sebuah kontras
              tajam di tengah ledakan musik elektronik era tersebut. Setiap
              rekaman adalah artefak, setiap konser adalah sebuah upacara.
            </p>

            <p className="mb-4">
              Setelah hiatus selama dua dekade, kini mereka kembali. Bukan untuk
              mengejar tren, melainkan untuk merebut kembali jiwa musik rock
              yang telah lama hilang. Dengan tetap mempertahankan teknologi
              analog, mereka membuktikan bahwa kualitas suara yang organik tidak
              akan pernah lekang oleh waktu.
            </p>

            {/* Quote di tengah teks */}
            <blockquote className="my-6 py-4 border-y border-heritage-ink/20 font-header italic text-center text-2xl text-heritage-ink">
              &quot;Kami bukan sekadar band, kami adalah pengarsip suara masa
              lalu untuk masa depan.&quot;
            </blockquote>

            <p>
              EPK ini adalah pintu gerbang bagi Anda untuk merasakan kembali
              energi tersebut. Dari diskografi yang legendaris hingga arsip foto
              yang belum pernah dipublikasikan, selamat datang di warisan abadi
              The Midnight Echoes.
            </p>
          </div>
        </div>
      </div>

      {/* Garis Pemisah Sederhana di Akhir Section */}
      <div className="mt-24 w-full h-[1px] bg-heritage-ink/10 flex justify-center items-center">
        <span className="bg-heritage-cream px-4 font-header text-sm tracking-widest text-heritage-ink/40 uppercase">
          End of Chapter I
        </span>
      </div>
    </section>
  );
}
