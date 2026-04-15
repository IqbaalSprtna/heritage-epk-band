# Heritage EPK Band

EPK website untuk band fiksi **The Midnight Echoes** dengan nuansa vintage dan elegan.

## Tentang Website

Aplikasi ini dikembangkan sebagai Electronic Press Kit (EPK) untuk band fiksi dengan konsep heritage dan visual retro.

Website menampilkan:

- Hero section dengan branding band dan foto utama
- Bagian biografi band dengan tone klasik
- Discography interaktif lengkap dengan tombol play/pause audio
- Section Press Kit dengan asset downloadable
- Struktur data terpusat yang memudahkan pembaruan konten
- Metadata SEO untuk preview sosial dan pencarian

## Fitur Utama

- Next.js 16 dengan App Router
- React 19 dan Tailwind CSS v4
- Data konten dikelola di `src/lib/data.tsx`
- Custom hook `useAudio` untuk kontrol audio
- Mode download press kit via link asset
- Metadata SEO di `app/layout.tsx` untuk Open Graph dan Twitter Cards

## Cara Menjalankan

1. Install dependencies:

```bash
npm install
```

2. Jalankan development server:

```bash
npm run dev
```

3. Buka browser:

```text
http://localhost:3000
```

## Struktur Proyek

- `app/` — layout, metadata, dan halaman utama
- `app/globals.css` — gaya global Tailwind dan custom
- `src/components/` — komponen UI utama seperti `Hero`, `Discography`, `PressKit`, dan `Biography`
- `src/lib/data.tsx` — data band, tracks, assets, review, dan socials
- `src/hook/UseAudio.tsx` — custom audio hook
- `src/types/Index.tsx` — tipe TypeScript untuk model data

## Catatan Aset

Pastikan file aset yang dirujuk tersedia di folder `public/assets/`, contohnya:

- `/assets/images/band-hero.jpg`
- `/assets/images/paper-texture.jpg`
- `/assets/audio/track1.mp3`
- `/assets/presskit/technical-rider.pdf`

## Tips Pengembangan

Untuk menambah konten baru, update `src/lib/data.tsx`:

- tambahkan lagu pada `tracks`
- tambahkan file download pada `assets`
- tambahkan review pada `reviews`
- ubah `videoUrl` atau `socials`

Jika ingin menambah bahasa atau halaman statis baru, buat komponen baru di `src/components` dan panggil di `app/page.tsx`.

## Status Proyek

Website ini sudah siap sebagai prototype EPK dengan fitur audio dasar, press kit download, dan SEO metadata. Untuk versi produksi, pastikan semua asset lengkap dan link download mengarah ke file nyata.
