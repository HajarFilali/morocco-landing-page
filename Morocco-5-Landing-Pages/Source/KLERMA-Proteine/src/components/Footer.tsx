import React from 'react'
import { Instagram, Facebook, Mail, Phone, ShieldCheck, MapPin } from 'lucide-react'

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#202126] text-[#F8F7F4] pt-16 pb-12 border-t border-[#34363F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#34363F]/80">
          
          {/* Col 1: Brand & Identity */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-10 relative flex items-center justify-center">
                <svg viewBox="0 0 40 50" fill="none" className="w-full h-full text-[#F8F7F4]">
                  <path
                    d="M20 4L4 46H12L16 35H24L28 46H36L20 4Z"
                    fill="currentColor"
                  />
                  <path
                    d="M20 12L17.5 30H22.5L20 12Z"
                    fill="#202126"
                  />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-2xl font-bold tracking-[0.2em] uppercase text-white">
                  A PROTEIN
                </span>
                <span className="text-[10px] tracking-[0.25em] text-[#BFC2C5] uppercase font-medium">
                  KERATIN &amp; COLLAGEN
                </span>
              </div>
            </div>

            <p className="text-xs text-[#BFC2C5] leading-relaxed max-w-sm">
              Soin capillaire brésilien professionnel enrichi en kératine et collagène (300 ml). Conçu pour sublimer la fibre et apporter brillance, douceur et discipline.
            </p>

            <div className="pt-2 flex items-center space-x-4 text-xs text-[#E6E5E3]">
              <span className="inline-flex items-center space-x-1.5">
                <ShieldCheck size={14} className="text-[#B78F9A]" />
                <span>Formule Authentique 300ml</span>
              </span>
              <span>•</span>
              <span>Maroc</span>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#BFC2C5]">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs text-[#E6E5E3]/80">
              <li>
                <a href="#hero" className="hover:text-white transition-colors">
                  Accueil
                </a>
              </li>
              <li>
                <a href="#bienfaits" className="hover:text-white transition-colors">
                  Bienfaits du Traitement
                </a>
              </li>
              <li>
                <a href="#formule" className="hover:text-white transition-colors">
                  Au Cœur de la Formule
                </a>
              </li>
              <li>
                <a href="#resultats" className="hover:text-white transition-colors">
                  Avant / Après
                </a>
              </li>
              <li>
                <a href="#application" className="hover:text-white transition-colors">
                  Protocole d'Application
                </a>
              </li>
              <li>
                <a href="#commander" className="hover:text-white transition-colors">
                  Commander en Ligne
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Moroccan Customer Care */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#BFC2C5]">
              Service Client &amp; Livraison Maroc
            </h4>
            <div className="space-y-2 text-xs text-[#E6E5E3]/80">
              <div className="flex items-center space-x-2">
                <MapPin size={14} className="text-[#B78F9A]" />
                <span>Expédition partout au Maroc (Casablanca, Rabat, Marrakech...)</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone size={14} className="text-[#B78F9A]" />
                <span>Support Téléphonique &amp; WhatsApp 7j/7</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail size={14} className="text-[#B78F9A]" />
                <span>contact@aprotein.ma</span>
              </div>
            </div>

            <div className="pt-2">
              <div className="inline-block bg-[#2E3038] px-3.5 py-2 rounded-xl border border-[#3E414D] text-[11px] text-[#BFC2C5]">
                Paiement à la livraison en espèces (Cash on Delivery)
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Disclaimer & Copyright */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-[11px] text-[#777A67] space-y-4 md:space-y-0">
          <div>
            © {new Date().getFullYear()} A PROTEIN Keratin &amp; Collagen. Tous droits réservés.
          </div>
          <div className="flex items-center space-x-6">
            <span className="hover:text-white cursor-pointer transition-colors">
              Mentions Légales
            </span>
            <span className="hover:text-white cursor-pointer transition-colors">
              Politique de Confidentialité
            </span>
            <span className="hover:text-white cursor-pointer transition-colors">
              Conditions de Vente
            </span>
          </div>
        </div>

      </div>
    </footer>
  )
}

