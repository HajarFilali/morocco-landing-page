import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2, FileText, ChevronDown, Sparkles, AlertCircle } from 'lucide-react'

export const FormulaSection: React.FC = () => {
  const [inciExpanded, setInciExpanded] = useState(false)

  return (
    <section id="formule" className="py-20 lg:py-28 bg-[#EAE4DE]/40 border-t border-[#E6E5E3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-3 mb-3">
            <span className="w-6 h-[1px] bg-[#777A67]" />
            <span className="text-xs uppercase tracking-[0.25em] text-[#777A67] font-semibold">
              Rigueur &amp; Transparence
            </span>
            <span className="w-6 h-[1px] bg-[#777A67]" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-[#202126] tracking-tight mb-4">
            AU CŒUR DE LA FORMULE
          </h2>
          <p className="text-sm text-[#202126]/75 max-w-xl mx-auto">
            Une formule professionnelle à base de kératine et de collagène, tels que mentionnés sur l'emballage, pour un soin capillaire de qualité.
          </p>
        </div>

        {/* Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Texture Macro & Editorial Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-luxury border border-[#E6E5E3] bg-white p-4 sm:p-6 group">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden relative">
                <img
                  src="/images/cosmetic_texture_macro.jpg"
                  alt="Texture crème onctueuse nacrée aux reflets platine"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
                
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <span className="text-xs font-serif tracking-[0.2em] uppercase text-white/90 block mb-1">
                    Texture Sensorielle
                  </span>
                  <p className="text-sm font-light text-white/95">
                    Émulsion riche et crémeuse facilitant l'imprégnation homogène de chaque fibre.
                  </p>
                </div>
              </div>

              <div className="mt-6 px-2 flex items-center justify-between text-xs text-[#777A67]">
                <span>Micro-réflexion argentée</span>
                <span className="uppercase tracking-widest font-semibold text-[#202126]">300ml Standard Pro</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: 3 Informational Cards */}
          <div className="lg:col-span-6 space-y-5">
            
            {/* Card 1: Kératine */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="p-6 rounded-2xl bg-white border border-[#E6E5E3] shadow-sm hover:shadow-luxury transition-all"
            >
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-full bg-[#EAE4DE] flex items-center justify-center flex-shrink-0 text-[#202126]">
                  <Sparkles size={20} />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-bold tracking-wide text-[#202126] uppercase mb-1">
                    Kératine
                  </h3>
                  <div className="text-[11px] font-semibold text-[#777A67] uppercase tracking-wider mb-2">
                    Mentionnée sur l'emballage officiel
                  </div>
                  <p className="text-xs text-[#202126]/80 leading-relaxed">
                    Composant fondamental de la structure capillaire, la kératine agit comme un bouclier pour lisser les cuticules et redonner de la consistance aux mèches fragilisées.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Card 2: Collagène */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="p-6 rounded-2xl bg-white border border-[#E6E5E3] shadow-sm hover:shadow-luxury transition-all"
            >
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-full bg-[#EAE4DE] flex items-center justify-center flex-shrink-0 text-[#202126]">
                  <CheckCircle2 size={20} />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-bold tracking-wide text-[#202126] uppercase mb-1">
                    Collagène
                  </h3>
                  <div className="text-[11px] font-semibold text-[#777A67] uppercase tracking-wider mb-2">
                    Mentionné sur l'emballage officiel
                  </div>
                  <p className="text-xs text-[#202126]/80 leading-relaxed">
                    Reconnu pour ses propriétés de souplesse et d'hydratation, le collagène contribue à maintenir l'élasticité naturelle des cheveux sans les alourdir.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Card 3: Liste INCI Expandable */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="p-6 rounded-2xl bg-white border border-[#E6E5E3] shadow-sm hover:shadow-luxury transition-all"
            >
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-full bg-[#EAE4DE] flex items-center justify-center flex-shrink-0 text-[#202126]">
                  <FileText size={20} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-serif text-lg font-bold tracking-wide text-[#202126] uppercase mb-1">
                        Liste INCI
                      </h3>
                      <div className="text-[11px] font-semibold text-[#777A67] uppercase tracking-wider">
                        À vérifier sur l'emballage officiel
                      </div>
                    </div>
                    <button
                      onClick={() => setInciExpanded(!inciExpanded)}
                      className="p-2 text-[#777A67] hover:text-[#202126] transition-colors"
                      aria-label="Afficher les détails de la formule"
                    >
                      <ChevronDown
                        size={18}
                        className={`transform transition-transform duration-300 ${
                          inciExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </div>

                  <p className="text-xs text-[#202126]/80 leading-relaxed mt-2">
                    Conformément aux normes cosmétiques, la formulation intégrale détaillée figure directement sur la boîte et le flacon livrés.
                  </p>

                  {/* Expandable INCI Drawer */}
                  <AnimatePresence>
                    {inciExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="mt-4 pt-4 border-t border-[#E6E5E3] text-xs space-y-2 text-[#202126]/70 overflow-hidden"
                      >
                        <div className="flex items-center space-x-2 text-[#777A67] font-medium">
                          <AlertCircle size={14} />
                          <span>Information emballage certifiée :</span>
                        </div>
                        <p className="italic bg-[#F8F7F4] p-3 rounded-lg border border-[#E6E5E3]/60">
                          « A PROTEIN — Brazilian Protein Hair Treatment • Keratin &amp; Collagen • NET: 300ML. Pour toute sensibilité ou allergie connue, veuillez toujours inspecter le dos du packaging officiel avant l'application. »
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>

          </div>

        </div>

      </div>
    </section>
  )
}

