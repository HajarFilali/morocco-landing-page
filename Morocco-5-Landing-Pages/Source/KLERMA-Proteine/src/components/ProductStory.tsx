import React from 'react'
import { motion } from 'framer-motion'
import { ShieldCheck, Award, Droplets } from 'lucide-react'

export const ProductStory: React.FC = () => {
  return (
    <section id="bienfaits" className="py-20 lg:py-28 bg-[#F8F7F4] relative overflow-hidden">
      {/* Background Accent */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Split Layout: Bottle | Story Text | Model Portrait */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
          
          {/* Left Column: Authentic Bottle on Champagne Satin */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-4"
          >
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-b from-[#EAE4DE] via-[#F8F7F4] to-[#E6E5E3] p-4 sm:p-6 border border-[#E6E5E3] shadow-luxury">
              <div className="aspect-[3/4] rounded-2xl overflow-hidden relative flex items-center justify-center">
                <img
                  src="/images/product_story_bottle.jpg"
                  alt="Flacon original A PROTEIN 300ml avec bouchon olive et étiquette argentée"
                  className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                
                {/* Floating Authenticity Badge */}
                <div className="absolute top-4 left-4 bg-[#F8F7F4]/90 backdrop-blur-md px-3 py-1.5 rounded-full border border-[#BFC2C5]/50 text-[10px] font-semibold tracking-widest uppercase text-[#202126]">
                  Flacon 300ml Authentique
                </div>
              </div>

              <div className="mt-4 text-center">
                <span className="text-xs uppercase font-serif tracking-[0.2em] text-[#777A67]">
                  Signature Brésilienne • NET: 300ML
                </span>
              </div>
            </div>
          </motion.div>

          {/* Center Column: Editorial Narrative & Typography */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-4 text-center lg:text-left px-2 sm:px-4"
          >
            <div className="inline-flex items-center space-x-3 mb-4 justify-center lg:justify-start">
              <span className="w-6 h-[1px] bg-[#B78F9A]" />
              <span className="text-xs uppercase tracking-[0.25em] text-[#B78F9A] font-semibold">
                L'Excellence Capillaire
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-[#202126] tracking-tight leading-tight mb-6">
              UN SOIN, <br />
              <span className="italic font-normal">UNE SIGNATURE</span>
            </h2>

            <p className="text-sm sm:text-base text-[#202126]/80 leading-relaxed mb-6 font-normal">
              <span className="font-semibold text-[#202126]">A PROTEIN</span> est un soin capillaire professionnel formulé à base de kératine et de collagène, comme mentionné sur l'emballage, pour sublimer la fibre capillaire et révéler un cheveu visiblement plus beau, plus soyeux et facile à coiffer.
            </p>

            <div className="p-4 rounded-2xl bg-[#EAE4DE]/40 border border-[#BFC2C5]/40 mb-8">
              <div className="font-serif text-sm tracking-[0.2em] text-[#777A67] uppercase font-semibold mb-1">
                PROTEIN • KERATIN &amp; COLLAGEN
              </div>
              <p className="text-xs text-[#202126]/75 italic">
                « Brazilian Protein Hair Treatment — Make your hair smooth and shining »
              </p>
            </div>

            <div className="space-y-3 text-left">
              <div className="flex items-start space-x-3">
                <ShieldCheck size={18} className="text-[#777A67] flex-shrink-0 mt-0.5" />
                <p className="text-xs text-[#202126]">
                  <strong className="font-semibold">Packaging officiel préservé :</strong> Flacon blanc aux formes arrondies, bouchon évasé olive-taupe et étiquette argentée soleillée.
                </p>
              </div>
              <div className="flex items-start space-x-3">
                <Droplets size={18} className="text-[#777A67] flex-shrink-0 mt-0.5" />
                <p className="text-xs text-[#202126]">
                  <strong className="font-semibold">Duo de protéines :</strong> Kératine et collagène pour un gainage uniforme de la racine aux pointes.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Glossy-Haired Brunette Model Portrait */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="lg:col-span-4"
          >
            <div className="relative rounded-3xl overflow-hidden bg-[#E6E5E3]/60 p-4 sm:p-6 border border-[#E6E5E3] shadow-luxury group">
              <div className="aspect-[3/4] rounded-2xl overflow-hidden relative">
                <img
                  src="/images/hair_model_portrait.jpg"
                  alt="Femme aux longs cheveux soyeux et brillants après rituel capillaire"
                  className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#202126]/40 via-transparent to-transparent pointer-events-none" />
                
                <div className="absolute bottom-4 left-4 right-4 text-center">
                  <span className="text-xs font-serif tracking-widest text-[#F8F7F4] uppercase font-light">
                    Résultat Soyeux &amp; Discipline
                  </span>
                </div>
              </div>

              <div className="mt-4 text-center">
                <span className="text-xs uppercase font-serif tracking-[0.2em] text-[#777A67]">
                  Finition Miroir &amp; Mouvement
                </span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}

