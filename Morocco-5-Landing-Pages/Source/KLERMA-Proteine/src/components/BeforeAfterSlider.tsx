import React, { useState, useRef, useCallback } from 'react'
import { motion } from 'framer-motion'
import { ChevronsLeftRight } from 'lucide-react'

export const BeforeAfterSlider: React.FC = () => {
  const [sliderPosition, setSliderPosition] = useState(50)
  const [isDragging, setIsDragging] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const x = clientX - rect.left
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100))
    setSliderPosition(percentage)
  }, [])

  const handleMouseDown = () => setIsDragging(true)
  const handleMouseUp = () => setIsDragging(false)

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return
    handleMove(e.clientX)
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX)
  }

  return (
    <section id="resultats" className="py-20 lg:py-28 bg-[#EAE4DE]/30 border-t border-[#E6E5E3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-3 mb-3">
            <span className="w-6 h-[1px] bg-[#777A67]" />
            <span className="text-xs uppercase tracking-[0.25em] text-[#777A67] font-semibold">
              Transformation Visible
            </span>
            <span className="w-6 h-[1px] bg-[#777A67]" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-[#202126] tracking-tight mb-4">
            AVANT / APRÈS
          </h2>
          <p className="font-serif italic text-lg sm:text-xl text-[#777A67] mb-2">
            Révélez la beauté de vos cheveux
          </p>
          <p className="text-sm text-[#202126]/75 max-w-md mx-auto">
            Un cheveu visiblement plus lisse, plus doux et plus brillant.
          </p>
        </div>

        {/* Interactive Comparison Slider */}
        <div className="max-w-4xl mx-auto">
          <div className="relative rounded-3xl overflow-hidden shadow-luxury-lg border border-[#E6E5E3] bg-white p-3 sm:p-4">
            
            <div
              ref={containerRef}
              onMouseDown={handleMouseDown}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
              onMouseMove={handleMouseMove}
              onTouchMove={handleTouchMove}
              className="relative w-full aspect-[4/3] sm:aspect-[16/9] rounded-2xl overflow-hidden cursor-ew-resize select-none"
            >
              {/* After Image (Background / Right Side) */}
              <img
                src="/images/hair_after_sleek.jpg"
                alt="Cheveux après soin A PROTEIN : lisses, soyeux et brillants"
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                loading="lazy"
              />

              {/* Before Image (Foreground / Left Side, clipped by sliderPosition) */}
              <div
                className="absolute inset-0 overflow-hidden pointer-events-none"
                style={{ width: `${sliderPosition}%` }}
              >
                <img
                  src="/images/hair_before_frizzy.jpg"
                  alt="Cheveux avant soin : volumineux et indisciplinés"
                  className="absolute inset-0 w-full h-full object-cover max-w-none"
                  style={{
                    width: containerRef.current ? `${containerRef.current.clientWidth}px` : '100%',
                    height: '100%',
                  }}
                  loading="lazy"
                />
              </div>

              {/* Slider Handle Line */}
              <div
                className="absolute top-0 bottom-0 w-[2px] bg-white shadow-[0_0_10px_rgba(0,0,0,0.5)] pointer-events-none"
                style={{ left: `${sliderPosition}%` }}
              >
                {/* Center Circle Button */}
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/95 backdrop-blur-md shadow-xl border-2 border-[#BFC2C5] flex items-center justify-center text-[#202126]">
                  <ChevronsLeftRight size={20} className="text-[#202126]" />
                </div>
              </div>

              {/* Pill Labels: AVANT & APRÈS */}
              <div className="absolute top-4 left-4 pointer-events-none">
                <span className="bg-[#202126]/80 backdrop-blur-md text-[#F8F7F4] text-[11px] font-semibold tracking-widest uppercase px-3.5 py-1.5 rounded-full border border-white/20 shadow-md">
                  Avant
                </span>
              </div>
              <div className="absolute top-4 right-4 pointer-events-none">
                <span className="bg-white/90 backdrop-blur-md text-[#202126] text-[11px] font-semibold tracking-widest uppercase px-3.5 py-1.5 rounded-full border border-[#BFC2C5]/50 shadow-md">
                  Après
                </span>
              </div>

              {/* Subtle Drag Hint Overlay on First View */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 pointer-events-none bg-black/40 backdrop-blur-md text-white text-[10px] tracking-widest uppercase px-3 py-1 rounded-full border border-white/10 hidden sm:block">
                Glissez pour comparer
              </div>
            </div>

            {/* Footer Note with Mandatory Visual Disclaimer */}
            <div className="mt-4 px-2 flex flex-col sm:flex-row items-center justify-between text-xs text-[#777A67] space-y-2 sm:space-y-0">
              <span className="italic">
                * Visuels illustratifs. Les résultats peuvent varier selon la nature et l'historique du cheveu.
              </span>
              <span className="font-medium uppercase tracking-wider text-[#202126]">
                Finition Miroir &amp; Discipline
              </span>
            </div>

          </div>
        </div>

      </div>
    </section>
  )
}

