import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MIELLE Rosemary Mint Oil 59 ml — Soin Fortifiant Cuir Chevelu & Pointes · 189 DH",
  description:
    "Huile capillaire MIELLE Rosemary Mint 59 ml enrichie à la biotine, au romarin et à la menthe poivrée. Prix unique 189 DH au Maroc, paiement à la livraison.",
  icons: {
    icon: "/images/mielle-bottle.webp",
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
      <body className="min-h-screen bg-[#F8FCF9] text-[#14221B] selection:bg-[#E8F3EC] selection:text-[#143D2B]">
        {children}
      </body>
    </html>
  );
}
