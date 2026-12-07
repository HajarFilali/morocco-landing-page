import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ZoomIn } from 'lucide-react'

export const ResultsGallery: React.FC = () => {
  const [activeImage, setActiveImage] = useState<string | null>(null)

  const galleryItems = [
    {
      src: '/images/hair_fiber_gloss.jpg',
      alt: 'Gros plan fibre capillaire lustrée et soyeuse',
      title: 'Fibre Gainée & Éclat',
      subtitle: 'Alignement parfait de la cuticule',
    },
    {
      src: '/images/hero_staged_product.jpg',
      alt: 'Duo Flacon et Boîte A PROTEIN 300ml officiel',
      title: 'A PROTEIN 300ml',
      subtitle: 'Packaging d\'origine & Boîte officielle',
    },
    {
      src: '/images/hair_model_portrait.jpg',
      alt: 'Portrait chevelure brune fluide et éclatante',
      title: 'Mouvement Naturel',
      subtitle: 'Finition soyeuse et disciplinée',
    },
  ]

  return (
    <section className="py-20 lg:py-28 bg-[#F8F7F4] border-t border-[#E6E5E3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-3 mb-3">
            <span className="w-6 h-[1px] bg-[#777A67]" />
            <span className="text-xs uppercase tracking-[0.25em] text-[#777A67] font-semibold">
              Galerie Éditoriale
            </span>
            <span className="w-6 h-[1px] bg-[#777A67]" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-[#202126] tracking-tight mb-4">
            L'ÉLÉGANCE DU RÉSULTAT
          </h2>
          <p className="text-sm text-[#202126]/75 max-w-md mx-auto">
            La beauté d'une chevelure soignée sous tous les angles.
          </p>
        </div>

        {/* 3 Columns Editorial Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {galleryItems.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: idx * 0.15 }}
              onClick={() => setActiveImage(item.src)}
              className="group cursor-pointer rounded-3xl overflow-hidden bg-white border border-[#E6E5E3] p-3 shadow-luxury hover:shadow-luxury-lg transition-all duration-500"
            >
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-[#EAE4DE]">
                <img
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-[#202126]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-[#202126] transform scale-75 group-hover:scale-100 transition-transform duration-300 shadow-lg">
                    <ZoomIn size={20} />
                  </div>
                </div>

                <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  <span className="text-[10px] uppercase font-mono tracking-widest text-white/80 block">
                    A PROTEIN • 300ML
                  </span>
                  <span className="font-serif text-sm font-light text-white">
                    {item.title}
                  </span>
                </div>
              </div>

              <div className="p-4 text-center">
                <h3 className="font-serif text-base font-semibold text-[#202126] uppercase tracking-wide">
                  {item.title}
                </h3>
                <p className="text-xs text-[#777A67] mt-0.5">
                  {item.subtitle}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveImage(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <button
              onClick={() => setActiveImage(null)}
              className="absolute top-6 right-6 text-white hover:text-[#BFC2C5] p-2 rounded-full bg-white/10"
              aria-label="Fermer"
            >
              <X size={24} />
            </button>
            <div
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl max-h-[85vh] rounded-2xl overflow-hidden shadow-2xl border border-white/20"
            >
              <img
                src={activeImage}
                alt="Vue agrandie"
                className="w-full h-full object-contain"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

