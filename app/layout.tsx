import type { Metadata } from "next";
import { Playfair_Display, EB_Garamond } from "next/font/google";
import "./globals.css";

// Font untuk Judul (Serif Bold)
const fontHeader = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-header",
  display: "swap",
});

// Font untuk Teks Body (Classic Serif)
const fontBody = EB_Garamond({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Midnight Echoes — Heritage Band EPK",
  description:
    "Electronic Press Kit untuk band vintage rock The Midnight Echoes — temukan musik, biografi, discography, dan press kit resmi.",
  icons: {
    icon: "/assets/images/favicon.png",
    shortcut: "/favicon.png",
    apple: "/apple-touch-icon.png",
  },
  keywords: [
    "band EPK",
    "press kit",
    "electronic press kit",
    "vintage rock",
    "heritage band",
    "The Midnight Echoes",
    "music promotion",
  ],
  authors: [{ name: "The Midnight Echoes" }],
  openGraph: {
    title: "The Midnight Echoes — Heritage Band EPK",
    description:
      "Electronic Press Kit untuk band vintage rock The Midnight Echoes — temukan musik, biografi, discography, dan press kit resmi.",
    type: "website",
    siteName: "The Midnight Echoes",
    locale: "id_ID",
    images: [
      {
        url: "/assets/images/band-hero.jpg",
        width: 1200,
        height: 630,
        alt: "The Midnight Echoes Heritage Band",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Midnight Echoes — Heritage Band EPK",
    description:
      "Electronic Press Kit untuk band vintage rock The Midnight Echoes — temukan musik, biografi, discography, dan press kit resmi.",
    images: ["/assets/images/band-hero.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={`${fontHeader.variable} ${fontBody.variable}`}>
      <body className="bg-[#F5F5DC] text-[#333333] antialiased min-h-screen relative">
        <div
          className="fixed inset-0 pointer-events-none z-50 opacity-30 mix-blend-multiply"
          style={{ backgroundImage: "url('/assets/images/paper-texture.jpg')" }}
        />

        {children}
      </body>
    </html>
  );
}
