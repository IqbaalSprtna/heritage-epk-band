import { ImageIcon, FileText, Music } from "lucide-react";
import { BandData } from "../types/Index";

export const bandData: BandData = {
  name: "The Midnight Echoes",
  established: "1978",
  bio: "Membawa kembali nuansa rock n' roll klasik dengan sentuhan modern...",
  slogan: "EST. 1978 — RECLAIMING THE SOUND OF AUTHENTIC ROCK",
  heroImage: "/assets/images/band-hero.jpg",
  tracks: [
    {
      id: 1,
      title: "Old Street Blues",
      album: "The First Archive",
      duration: "04:20",
      file: "/assets/audio/track1.mp3",
    },
    {
      id: 2,
      title: "Vintage Soul",
      album: "Analogue Dreams",
      duration: "03:45",
      file: "/assets/audio/track2.mp3",
    },
    {
      id: 3,
      title: "Neon Alley Nights",
      album: "The First Archive",
      duration: "04:01",
      file: "/assets/audio/track3.mp3",
    },
    {
      id: 4,
      title: "Shadow Waltz",
      album: "Midnight Reverie",
      duration: "05:08",
      file: "/assets/audio/track4.mp3",
    },
    {
      id: 5,
      title: "Rust & Roses",
      album: "Analogue Dreams",
      duration: "03:58",
      file: "/assets/audio/track5.mp3",
    },
  ],
  assets: [
    {
      name: "Official Band Photos",
      size: "45 MB",
      type: "ZIP/HD",
      icon: <ImageIcon size={20} />,
      href: "/assets/presskit/band-photos.zip",
    },
    {
      name: "Technical Rider 2026",
      size: "2.4 MB",
      type: "PDF",
      icon: <FileText size={20} />,
      href: "/assets/presskit/technical-rider.pdf",
    },
    {
      name: "Full Press Release",
      size: "1.2 MB",
      type: "DOCX",
      icon: <FileText size={20} />,
      href: "/assets/presskit/press-release.docx",
    },
    {
      name: "Band Logo Pack",
      size: "8.5 MB",
      type: "SVG/PNG",
      icon: <Music size={20} />,
      href: "/assets/presskit/logo-pack.zip",
    },
  ],
  reviews: [
    {
      quote:
        "Satu-satunya band yang berhasil menangkap kembali keajaiban rekaman analog di era digital ini.",
      author: "Rolling Stone Magazine",
      year: "2026",
    },
    {
      quote:
        "Vokal yang menghantui dipadukan dengan riff gitar yang terasa seperti dikirim langsung dari tahun 1978.",
      author: "NME",
      year: "2025",
    },
  ],
  socials: {
    instagram: "@midnightechoes",
    spotify: "link-spotify",
  },
  videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
};
