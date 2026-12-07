import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KLERMA Protéine — Soin Kératine & Collagène 300 ml | 299 DH",
  description:
    "Découvrez KLERMA Protéine 300 ml enrichi en kératine et collagène. 299 DH — Livraison partout au Maroc avec paiement à la réception.",
  icons: {
    icon: "/images/klerma-bottle.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" dir="ltr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,400;1,600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#FBF8F4] text-[#241F1C] selection:bg-[#EEF2E6] selection:text-[#2E371D]">
        {children}
      </body>
    </html>
  );
}
