import React, { useState, useEffect } from 'react'
import { ShoppingBag, ArrowRight } from 'lucide-react'

interface StickyMobileCTAProps {
  onOrderClick: () => void
}

export const StickyMobileCTA: React.FC<StickyMobileCTAProps> = ({ onOrderClick }) => {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      // Show when scrolled down past hero (e.g. 400px) and hide near bottom if already in commander
      const scrollY = window.scrollY
      const commanderEl = document.getElementById('commander')
      const isPastHero = scrollY > 450
      
      let isNearCommander = false
      if (commanderEl) {
        const rect = commanderEl.getBoundingClientRect()
        // If commander section is currently occupying most of the viewport
        if (rect.top <= 200 && rect.bottom >= 300) {
          isNearCommander = true
        }
      }

      setVisible(isPastHero && !isNearCommander)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  if (!visible) return null

  return (
    <div className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#F8F7F4]/95 backdrop-blur-md border-t border-[#E6E5E3] px-4 py-3 shadow-[0_-8px_20px_rgba(0,0,0,0.06)] animate-in slide-in-from-bottom duration-300">
      <div className="flex items-center justify-between space-x-3">
        <div className="flex flex-col">
          <div className="flex items-center space-x-1.5">
            <span className="font-serif font-bold text-sm text-[#202126] tracking-wider uppercase">
              A PROTEIN
            </span>
            <span className="text-[10px] text-[#777A67] font-medium">300ml</span>
          </div>
          <div className="flex items-baseline space-x-1.5">
            <span className="font-serif font-bold text-base text-[#202126]">399 DH</span>
            <span className="text-[10px] text-green-700 font-semibold uppercase">Livraison Gratuite</span>
          </div>
        </div>

        <button
          onClick={onOrderClick}
          className="bg-[#202126] active:bg-[#34363F] text-white px-5 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase flex items-center space-x-1.5 shadow-md flex-shrink-0"
        >
          <span>Commander</span>
          <ArrowRight size={14} />
        </button>
      </div>
    </div>
  )
}

