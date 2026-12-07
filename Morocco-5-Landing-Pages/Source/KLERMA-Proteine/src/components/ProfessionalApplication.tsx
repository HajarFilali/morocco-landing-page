import React from 'react'
import { motion } from 'framer-motion'
import { Check, Sparkles, AlertCircle } from 'lucide-react'

export const ProfessionalApplication: React.FC = () => {
  const steps = [
    {
      num: '01',
      title: 'Préparation du Cheveu',
      desc: 'Laver soigneusement la chevelure avec un shampoing clarifiant pour retirer tout résidu et préparer les cuticules.',
    },
    {
      num: '02',
      title: 'Application Mèche par Mèche',
      desc: 'Appliquer uniformément le soin A PROTEIN à l\'aide d\'un pinceau, en respectant une distance d\'un demi-centimètre du cuir chevelu.',
    },
    {
      num: '03',
      title: 'Temps de Pause & Séchage',
      desc: 'Laisser agir selon les recommandations précises inscrites sur votre flacon officiel, puis sécher méticuleusement.',
    },
    {
      num: '04',
      title: 'Fixation & Révélation',
      desc: 'Passer les plaques lissantes mèches fines par mèches pour sceller les protéines de kératine et révéler une brillance miroir.',
    },
  ]

  return (
    <section id="application" className="py-20 lg:py-28 bg-[#F8F7F4] border-t border-[#E6E5E3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Salon Photography */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-luxury-lg border border-[#E6E5E3] bg-[#EAE4DE] group">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden relative">
                <img
                  src="/images/salon_application.jpg"
                  alt="Application professionnelle du soin protéine en salon de coiffure"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <span className="text-[11px] font-mono tracking-[0.2em] uppercase text-white/80 block mb-1">
                    Geste Expert • Salon &amp; Home Care
                  </span>
                  <p className="text-sm font-light text-white/95">
                    Un rituel méthodique pour un résultat homogène de la racine jusqu'aux pointes.
                  </p>
                </div>
              </div>

              {/* Bottom detail pill */}
              <div className="p-4 bg-white/90 flex items-center justify-between text-xs text-[#777A67]">
                <span>Précision d'application</span>
                <span className="text-[#202126] font-semibold tracking-wider uppercase">Format 300 ml</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Title & Explanatory Narrative */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center space-x-3 mb-4">
              <span className="w-6 h-[1px] bg-[#777A67]" />
              <span className="text-xs uppercase tracking-[0.25em] text-[#777A67] font-semibold">
                Rituel de Beauté
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-[#202126] tracking-tight leading-tight mb-6">
              LE GESTE <br />
              <span className="italic font-normal">PROFESSIONNEL</span>
            </h2>

            <p className="text-sm sm:text-base text-[#202126]/80 leading-relaxed mb-8">
              Un soin expert, pensé pour une application en salon comme à la maison, afin d'offrir aux cheveux un résultat visiblement plus lisse, doux et discipliné.
            </p>

            {/* Steps list */}
            <div className="space-y-4 mb-8">
              {steps.map((st) => (
                <div key={st.num} className="flex items-start space-x-4 p-3.5 rounded-2xl bg-white border border-[#E6E5E3] hover:border-[#BFC2C5] transition-colors">
                  <span className="font-serif text-base font-bold text-[#777A67] px-2 py-0.5 rounded-lg bg-[#EAE4DE]/50">
                    {st.num}
                  </span>
                  <div>
                    <h3 className="font-serif text-sm font-bold text-[#202126] uppercase tracking-wide">
                      {st.title}
                    </h3>
                    <p className="text-xs text-[#202126]/75 mt-0.5 leading-relaxed">
                      {st.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Advisory disclaimer */}
            <div className="flex items-start space-x-3 p-4 rounded-2xl bg-[#EAE4DE]/40 border border-[#BFC2C5]/40 text-xs text-[#202126]/80">
              <AlertCircle size={16} className="text-[#777A67] flex-shrink-0 mt-0.5" />
              <p>
                <em>Recommandation :</em> Veuillez toujours vous référer aux indications et précautions d'emploi figurant sur l'étiquette et le packaging officiel avant toute application.
              </p>
            </div>

          </motion.div>

        </div>

      </div>
    </section>
  )
}

