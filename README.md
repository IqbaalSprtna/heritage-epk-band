# Heritage EPK Band

EPK website untuk band fiksi **The Midnight Echoes** dengan nuansa vintage dan elegan.

## Tentang Website

Aplikasi ini dibangun menggunakan Next.js 16, React 19, dan Tailwind CSS v4. Tema utama adalah band promo dengan gaya heritage:

- Hero section dengan branding retro dan foto utama
- Biografi band
- Discography interaktif dengan audio play/pause
- Press kit download assets
- Sumber data terpusat di `src/lib/data.tsx`

## Fitur Utama

- Halaman modern One Page Band EPK
- Data band, tracks, assets, video, dan review dikelola di satu file
- Custom audio hook `useAudio` untuk kontrol play/pause
- Downloads press kit langsung dari halaman
- Font Google melalui `next/font`

## Cara Menjalankan

1. Install dependencies:

```bash
npm install
```

2. Jalankan server development:

```bash
npm run dev
```

3. Buka browser:

```text
http://localhost:3000
```

## Struktur Proyek

- `app/` – layout dan halaman Next.js
- `src/components/` – komponen UI seperti `Hero`, `Discography`, `PressKit`, dan `Biography`
- `src/lib/data.tsx` – data konten band terpusat
- `src/hook/UseAudio.tsx` – custom hook audio player
- `src/types/Index.tsx` – definisi tipe TypeScript

## Catatan Aset

Pastikan semua file aset yang dirujuk ada di folder `public/assets/`, contohnya:

- `/assets/images/band-hero.jpg`
- `/assets/audio/track1.mp3`
- `/assets/presskit/technical-rider.pdf`

## Pengembangan Selanjutnya

Untuk menambah konten baru, cukup update `src/lib/data.tsx`:

- tambahkan track baru di `tracks`
- tambahkan asset baru di `assets`
- tambahkan review baru di `reviews`
- ubah `videoUrl` atau `socials`

Selamat mengembangkan website EPK band Anda!
