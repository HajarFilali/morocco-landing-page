import React from 'react'
import { motion } from 'framer-motion'
import { ShieldCheck, Truck, Sparkles } from 'lucide-react'

interface HeroProps {
  onOrderClick: () => void
  onDiscoverClick: () => void
}

export const Hero: React.FC<HeroProps> = ({ onOrderClick, onDiscoverClick }) => {
  return (
    <section
      id="hero"
      className="relative min-h-[660px] sm:min-h-[720px] lg:min-h-[780px] xl:min-h-[820px] flex items-center bg-[#F8F7F4] overflow-hidden"
    >
      {/* Full Hero Panoramic Background with Staged Authentic Product & Flowing Hair */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero_full_background.jpg"
          alt="A PROTEIN Kératine et Collagène 300ml avec son packaging officiel et chevelure soyeuse"
          className="w-full h-full object-cover object-[78%_center] sm:object-[72%_center] md:object-[68%_center] lg:object-center"
          loading="eager"
        />

        {/* Soft pearl-white gradient on the left side to guarantee perfect editorial typography contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#F8F7F4] via-[#F8F7F4]/95 sm:via-[#F8F7F4]/90 md:via-[#F8F7F4]/80 to-transparent w-full md:w-4/5 lg:w-[60%] pointer-events-none" />
        
        {/* Subtle top & bottom blending */}
        <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#F8F7F4] to-transparent pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#F8F7F4] to-transparent pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Editorial Typography & Actions */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 xl:col-span-6 text-left max-w-xl"
          >
            {/* Eyebrow with bilateral delicate lines matching reference */}
            <div className="flex items-center space-x-3 mb-5">
              <span className="w-8 h-[1px] bg-[#BFC2C5]" />
              <span className="text-[10px] sm:text-xs uppercase tracking-[0.28em] text-[#777A67] font-semibold">
                PROTEIN • KERATIN &amp; COLLAGEN
              </span>
              <span className="w-8 h-[1px] bg-[#BFC2C5]" />
            </div>

            {/* Main Editorial Headline */}
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-normal tracking-tight text-[#202126] leading-[1.05] mb-5">
              LA SCIENCE <br />
              D'UN CHEVEU <br />
              SUBLIMÉ
            </h1>

            {/* Subtitle in elegant italic serif */}
            <p className="font-serif italic text-base sm:text-lg text-[#777A67] mb-4">
              Soin capillaire professionnel — 300 ml
            </p>

            {/* Supporting Copy */}
            <p className="text-xs sm:text-sm text-[#202126]/80 font-normal leading-relaxed max-w-lg mb-8">
              Découvrez <strong className="font-semibold text-[#202126]">A PROTEIN</strong>, un soin capillaire professionnel à base de kératine et de collagène, conçu pour accompagner votre rituel beauté.
            </p>

            {/* Action Buttons matching reference */}
            <div className="flex flex-row items-center space-x-3 sm:space-x-4 mb-8">
              <button
                onClick={onDiscoverClick}
                className="px-5 sm:px-7 py-3 rounded-md border border-[#BFC2C5] bg-white/90 backdrop-blur-sm text-[#202126] text-[10px] sm:text-[11px] font-semibold tracking-[0.18em] uppercase hover:bg-white hover:border-[#202126] transition-all duration-300 shadow-sm"
              >
                Découvrir le soin
              </button>
              <button
                onClick={onOrderClick}
                className="px-6 sm:px-8 py-3 rounded-md bg-[#202126] text-[#F8F7F4] text-[10px] sm:text-[11px] font-semibold tracking-[0.18em] uppercase hover:bg-[#34363F] shadow-md hover:shadow-lg transition-all duration-300"
              >
                Commander
              </button>
            </div>

            {/* Moroccan Market Trust Badges */}
            <div className="pt-5 border-t border-[#E6E5E3]/80 flex flex-wrap gap-y-2.5 gap-x-6 text-[11px] text-[#777A67] tracking-wider uppercase">
              <div className="flex items-center space-x-2">
                <Truck size={14} className="text-[#202126]" />
                <span>Livraison 24/48h au Maroc</span>
              </div>
              <div className="flex items-center space-x-2">
                <ShieldCheck size={14} className="text-[#202126]" />
                <span>Paiement à la livraison</span>
              </div>
              <div className="flex items-center space-x-2">
                <Sparkles size={14} className="text-[#B78F9A]" />
                <span>300ml Original</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Negative Space on desktop showing the background product, with optional floating luxury tag */}
          <div className="lg:col-span-5 xl:col-span-6 relative flex justify-end items-end min-h-[180px] sm:min-h-[260px] lg:min-h-[460px] pointer-events-none">
            {/* Floating Luxury Quality Tag */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="bg-[#F8F7F4]/90 backdrop-blur-md px-4 py-2 rounded-full border border-[#BFC2C5]/70 shadow-luxury pointer-events-auto flex items-center space-x-2 mb-2 sm:mb-4 lg:mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-[#777A67] animate-pulse" />
              <span className="text-[10px] sm:text-xs font-semibold tracking-[0.2em] text-[#202126] uppercase">
                Authentique Flacon 300 ml &amp; Boîte
              </span>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  )
}
