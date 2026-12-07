import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "INECTO Golden Keratin & Top Protein — Pack 399 DH / Unité 149 DH",
  description:
    "Routine complète INECTO Golden Keratin & Top Protein : Shampooing 850 ml, Masque 1000 ml et Sérum 100 ml. Pack à 399 DH ou chaque soin à 149 DH. Paiement à la livraison au Maroc.",
  icons: {
    icon: "/images/pack-boxed.webp",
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
      <body className="min-h-screen bg-[#FCF9F4] text-[#241D15] selection:bg-[#FAF3E3] selection:text-[#5A3F14]">
        {children}
      </body>
    </html>
  );
}
