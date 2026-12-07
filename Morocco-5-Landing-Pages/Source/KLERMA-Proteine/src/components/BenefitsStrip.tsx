import React from 'react'
import { Sparkles, Feather, Waves, Scissors } from 'lucide-react'

export const BenefitsStrip: React.FC = () => {
  const benefits = [
    {
      title: 'Brillance',
      subtitle: 'Éclat miroir naturel',
      icon: <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-[#202126]" />,
    },
    {
      title: 'Douceur',
      subtitle: 'Toucher soyeux',
      icon: <Feather className="w-4 h-4 sm:w-5 sm:h-5 text-[#202126]" />,
    },
    {
      title: 'Souplesse',
      subtitle: 'Mouvement fluide',
      icon: <Waves className="w-4 h-4 sm:w-5 sm:h-5 text-[#202126]" />,
    },
    {
      title: 'Discipline',
      subtitle: 'Maîtrise des mèches',
      icon: <Scissors className="w-4 h-4 sm:w-5 sm:h-5 text-[#202126]" />,
    },
  ]

  return (
    <section className="bg-[#EAE4DE]/50 border-y border-[#E6E5E3] py-6 sm:py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-4 divide-y sm:divide-y-0 sm:divide-x divide-[#BFC2C5]/50">
          {benefits.map((item, idx) => (
            <div
              key={item.title}
              className={`flex items-center justify-center space-x-3.5 px-3 py-2 sm:py-0 ${
                idx > 0 ? 'pt-4 sm:pt-0' : ''
              }`}
            >
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#F8F7F4] flex items-center justify-center shadow-sm border border-[#BFC2C5]/40 flex-shrink-0">
                {item.icon}
              </div>
              <div className="text-left">
                <h3 className="font-serif text-base sm:text-lg font-semibold tracking-wider text-[#202126] uppercase">
                  {item.title}
                </h3>
                <p className="text-[11px] text-[#777A67] font-medium tracking-wide">
                  {item.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

