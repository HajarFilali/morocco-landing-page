import React from 'react'
import { motion } from 'framer-motion'
import { Shield, Sparkles, Waves, SunMedium } from 'lucide-react'
import { BENEFITS_GRID } from '../data/productData'

export const BenefitsGrid: React.FC = () => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'ShieldCheck':
        return <Shield className="w-5 h-5 text-[#202126]" />
      case 'Sparkles':
        return <Sparkles className="w-5 h-5 text-[#202126]" />
      case 'Waves':
        return <Waves className="w-5 h-5 text-[#202126]" />
      case 'SunMedium':
        return <SunMedium className="w-5 h-5 text-[#202126]" />
      default:
        return <Sparkles className="w-5 h-5 text-[#202126]" />
    }
  }

  return (
    <section className="py-20 lg:py-28 bg-[#F8F7F4] border-t border-[#E6E5E3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-3 mb-3">
            <span className="w-6 h-[1px] bg-[#777A67]" />
            <span className="text-xs uppercase tracking-[0.25em] text-[#777A67] font-semibold">
              Action Sur La Fibre
            </span>
            <span className="w-6 h-[1px] bg-[#777A67]" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-[#202126] tracking-tight mb-4">
            LES BIENFAITS D'EXCEPTION
          </h2>
          <p className="text-sm text-[#202126]/75 max-w-lg mx-auto">
            Une synergie d'actifs sélectionnés pour transformer visiblement la texture et l'apparence de chaque mèche.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {BENEFITS_GRID.map((card, idx) => (
            <motion.div
              key={card.number}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="group bg-white rounded-3xl overflow-hidden border border-[#E6E5E3] shadow-luxury hover:shadow-luxury-lg hover:-translate-y-1 transition-all duration-500 flex flex-col"
            >
              {/* Card Image Header */}
              <div className="relative aspect-[4/3] overflow-hidden bg-[#EAE4DE]">
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none" />
                
                {/* Number Badge */}
                <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-[#202126] text-xs font-mono font-semibold px-3 py-1 rounded-full border border-[#BFC2C5]/50">
                  {card.number}
                </span>

                {/* Floating Icon */}
                <div className="absolute bottom-4 right-4 w-9 h-9 rounded-full bg-white/95 backdrop-blur-sm flex items-center justify-center shadow-md border border-[#BFC2C5]/40">
                  {getIcon(card.iconName)}
                </div>
              </div>

              {/* Card Content */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-serif text-xl font-bold tracking-wide text-[#202126] mb-1 uppercase">
                    {card.title}
                  </h3>
                  <div className="text-[11px] uppercase tracking-wider font-semibold text-[#777A67] mb-3">
                    {card.subtitle}
                  </div>
                  <p className="text-xs text-[#202126]/80 leading-relaxed font-normal">
                    {card.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E6E5E3]/70 flex items-center justify-between text-[11px] text-[#777A67]">
                  <span className="font-medium tracking-wide">Mention officielle</span>
                  <span className="text-[#202126] group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}

