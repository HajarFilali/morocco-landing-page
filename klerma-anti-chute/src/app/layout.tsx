import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KLERMA Sérum Capillaire Anti-Chute 100 ml — 5 Huiles Précieuses · 199 DH",
  description:
    "Sérum Capillaire KLERMA Anti-Chute 100 ml aux 5 huiles précieuses (Argan, Amande, Sésame, Romarin, Lavande) et Vitamine E. Prix unique 199 DH au Maroc.",
  icons: {
    icon: "/images/klerma-serum.webp",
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
      <body className="min-h-screen bg-[#FAF8F3] text-[#141926] selection:bg-[#F3EFE3] selection:text-[#131D33]">
        {children}
      </body>
    </html>
  );
}
