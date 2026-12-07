import React, { useState, useEffect } from 'react'
import { Menu, X, ShoppingBag, Sparkles } from 'lucide-react'

interface NavbarProps {
  onOrderClick: () => void
}

export const Navbar: React.FC<NavbarProps> = ({ onOrderClick }) => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { label: 'Accueil', href: '#hero' },
    { label: 'Bienfaits', href: '#bienfaits' },
    { label: 'Formule', href: '#formule' },
    { label: 'Résultats', href: '#resultats' },
    { label: 'Application', href: '#application' },
    { label: 'FAQ', href: '#faq' },
  ]

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    setMobileMenuOpen(false)
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#F8F7F4]/90 backdrop-blur-md shadow-sm border-b border-[#E6E5E3]'
          : 'bg-[#F8F7F4] border-b border-[#E6E5E3]/60'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo with Stylized Authentic A Mark */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, '#hero')}
            className="flex items-center space-x-3 group text-left"
          >
            {/* Custom SVG of stylized letter A from original bottle */}
            <div className="w-9 h-11 relative flex items-center justify-center">
              <svg viewBox="0 0 40 50" fill="none" className="w-full h-full text-[#202126]">
                {/* Stylized sharp high-fashion A */}
                <path
                  d="M20 4L4 46H12L16 35H24L28 46H36L20 4Z"
                  fill="currentColor"
                  className="opacity-95"
                />
                <path
                  d="M20 12L17.5 30H22.5L20 12Z"
                  fill="#F8F7F4"
                />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-xl sm:text-2xl font-bold tracking-[0.18em] text-[#202126] uppercase">
                A PROTEIN
              </span>
              <span className="text-[9px] sm:text-[10px] tracking-[0.25em] text-[#777A67] uppercase font-medium">
                KERATIN &amp; COLLAGEN
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-xs tracking-[0.18em] uppercase font-medium text-[#202126]/80 hover:text-[#202126] transition-colors relative py-1 group"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#202126] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Primary CTA Button */}
          <div className="hidden sm:flex items-center space-x-4">
            <button
              onClick={onOrderClick}
              className="bg-[#202126] hover:bg-[#34363F] text-[#F8F7F4] px-6 py-2.5 rounded-full text-xs font-semibold tracking-[0.18em] uppercase transition-all duration-300 shadow-sm hover:shadow-md transform hover:-translate-y-0.5 active:translate-y-0 flex items-center space-x-2"
            >
              <span>Commander</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#B78F9A]"></span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex sm:hidden items-center space-x-2">
            <button
              onClick={onOrderClick}
              className="bg-[#202126] text-[#F8F7F4] px-3.5 py-1.5 rounded-full text-[11px] font-semibold tracking-wider uppercase"
            >
              Commander
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#202126] hover:text-[#777A67] transition-colors"
              aria-label="Toggle navigation"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="sm:hidden bg-[#F8F7F4] border-b border-[#E6E5E3] px-6 py-6 space-y-4 animate-in slide-in-from-top duration-300">
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-sm uppercase tracking-[0.15em] font-medium text-[#202126] py-2 border-b border-[#E6E5E3]/40"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="pt-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false)
                onOrderClick()
              }}
              className="w-full bg-[#202126] text-[#F8F7F4] py-3.5 rounded-full text-xs font-semibold tracking-[0.18em] uppercase flex items-center justify-center space-x-2 shadow-md"
            >
              <ShoppingBag size={16} />
              <span>Commander Maintenant (399 DH)</span>
            </button>
            <p className="text-[11px] text-center text-[#777A67] mt-2 tracking-wide">
              Paiement à la livraison partout au Maroc
            </p>
          </div>
        </div>
      )}
    </header>
  )
}

