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
  title: "Band EPK - The Heritage Concept",
  description: "Electronic Press Kit dengan nuansa vintage klasik",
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
