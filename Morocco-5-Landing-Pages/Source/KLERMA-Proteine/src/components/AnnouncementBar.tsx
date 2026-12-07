import React from 'react'

export const AnnouncementBar: React.FC = () => {
  return (
    <div className="bg-[#B78F9A] text-white text-[11px] sm:text-xs font-medium tracking-[0.2em] uppercase py-2 px-4 text-center transition-all duration-300">
      <div className="max-w-7xl mx-auto flex items-center justify-center space-x-2 sm:space-x-4">
        <span className="hidden sm:inline">✦</span>
        <span>SOIN CAPILLAIRE PROFESSIONNEL • KÉRATINE & COLLAGÈNE • 300 ML</span>
        <span className="hidden sm:inline">✦</span>
        <span className="hidden md:inline text-white/80 font-normal">
          | LIVRAISON GRATUITE PARTOUT AU MAROC (PAIEMENT À LA LIVRAISON)
        </span>
      </div>
    </div>
  )
}

