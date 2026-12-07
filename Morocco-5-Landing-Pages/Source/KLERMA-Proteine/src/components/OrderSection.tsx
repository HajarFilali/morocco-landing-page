import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import confetti from 'canvas-confetti'
import {
  CheckCircle2,
  ShieldCheck,
  Truck,
  Sparkles,
  Phone,
  MapPin,
  User,
  ShoppingBag,
  Clock,
  ArrowRight,
  Package,
} from 'lucide-react'
import { PRODUCT_PACKAGES, MOROCCAN_CITIES } from '../data/productData'

const orderSchema = z.object({
  fullName: z
    .string()
    .min(3, 'Veuillez saisir votre nom complet (au moins 3 caractères)'),
  phone: z
    .string()
    .regex(
      /^(?:(?:\+|00)212|0)[5-7]\d{8}$/,
      'Numéro de téléphone marocain invalide (ex: 06 12 34 56 78 ou 07 ...)'
    ),
  city: z.string().min(2, 'Veuillez sélectionner ou indiquer votre ville'),
  address: z.string().min(5, 'Veuillez renseigner votre adresse de livraison complète'),
  packageId: z.string(),
  notes: z.string().optional(),
})

type OrderFormValues = z.infer<typeof orderSchema>

export const OrderSection: React.FC = () => {
  const [selectedPackId, setSelectedPackId] = useState<string>('pack-solo')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [orderConfirmed, setOrderConfirmed] = useState<OrderFormValues & { orderNumber: string } | null>(null)

  const selectedPack =
    PRODUCT_PACKAGES.find((p) => p.id === selectedPackId) || PRODUCT_PACKAGES[0]

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<OrderFormValues>({
    resolver: zodResolver(orderSchema),
    defaultValues: {
      packageId: 'pack-solo',
      city: 'Casablanca',
    },
  })

  const triggerConfetti = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#B78F9A', '#BFC2C5', '#777A67', '#202126'],
    })
  }

  const onSubmit = async (data: OrderFormValues) => {
    setIsSubmitting(true)

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1400))

    const orderNumber = `AP-${Math.floor(100000 + Math.random() * 900000)}`
    setOrderConfirmed({
      ...data,
      orderNumber,
    })
    setIsSubmitting(false)
    triggerConfetti()
  }

  return (
    <section id="commander" className="py-20 lg:py-28 bg-[#F8F7F4] relative border-t border-[#E6E5E3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-3 mb-3">
            <span className="w-6 h-[1px] bg-[#B78F9A]" />
            <span className="text-xs uppercase tracking-[0.25em] text-[#B78F9A] font-semibold">
              Commande Sécurisée
            </span>
            <span className="w-6 h-[1px] bg-[#B78F9A]" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-[#202126] tracking-tight mb-4">
            COMMANDEZ VOTRE A PROTEIN
          </h2>
          <p className="text-sm text-[#202126]/75 max-w-lg mx-auto">
            Remplissez simplement vos informations ci-dessous. Paiement en espèces uniquement à la réception de votre colis.
          </p>
        </div>

        {/* 2-Columns Conversion Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Authentic Product Presentation & Pack Selection */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Staged Product Image with Authentic Packaging */}
            <div className="rounded-3xl overflow-hidden bg-gradient-to-b from-[#EAE4DE] via-[#F8F7F4] to-[#E6E5E3] p-4 sm:p-6 border border-[#E6E5E3] shadow-luxury">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-white/50 flex items-center justify-center">
                <img
                  src="/images/order_staged_product.jpg"
                  alt="A PROTEIN Kératine et Collagène 300ml avec son packaging officiel"
                  className="w-full h-full object-cover object-center"
                  loading="lazy"
                />
                <div className="absolute top-3 left-3 bg-[#202126] text-white text-[10px] uppercase font-mono tracking-wider px-3 py-1 rounded-full shadow-sm">
                  Flacon 300ml d'origine
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between">
                <div>
                  <h3 className="font-serif text-lg font-bold text-[#202126] uppercase">
                    A PROTEIN — 300 ML
                  </h3>
                  <p className="text-xs text-[#777A67]">
                    Kératine &amp; Collagène • Brazilian Treatment
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-serif font-bold text-[#202126]">
                    {selectedPack.price} DH
                  </span>
                  <span className="text-xs text-[#777A67] line-through block">
                    {selectedPack.originalPrice} DH
                  </span>
                </div>
              </div>
            </div>

            {/* Pack Selector Cards */}
            <div className="space-y-3">
              <label className="text-xs uppercase tracking-widest font-semibold text-[#777A67] block">
                Choisissez votre formule :
              </label>

              {PRODUCT_PACKAGES.map((pkg) => {
                const isSelected = selectedPackId === pkg.id
                return (
                  <div
                    key={pkg.id}
                    onClick={() => {
                      setSelectedPackId(pkg.id)
                      setValue('packageId', pkg.id)
                    }}
                    className={`cursor-pointer rounded-2xl p-4 border transition-all duration-300 flex items-center justify-between ${
                      isSelected
                        ? 'bg-white border-[#202126] shadow-md ring-1 ring-[#202126]'
                        : 'bg-white/70 border-[#E6E5E3] hover:border-[#BFC2C5]'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <div
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                          isSelected
                            ? 'border-[#202126] bg-[#202126]'
                            : 'border-[#BFC2C5]'
                        }`}
                      >
                        {isSelected && <div className="w-2 h-2 rounded-full bg-white" />}
                      </div>

                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="font-serif text-sm font-bold text-[#202126]">
                            {pkg.name}
                          </span>
                          {pkg.badge && (
                            <span className="bg-[#B78F9A] text-white text-[9px] font-semibold tracking-wider px-2 py-0.5 rounded-full">
                              {pkg.badge}
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-[#777A67]">{pkg.description}</p>
                      </div>
                    </div>

                    <div className="text-right pl-3">
                      <span className="font-serif text-base font-bold text-[#202126]">
                        {pkg.price} DH
                      </span>
                      <span className="text-[10px] text-green-700 font-semibold block">
                        Économisez {pkg.originalPrice - pkg.price} DH
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Trust Badges */}
            <div className="bg-[#EAE4DE]/40 p-4 rounded-2xl border border-[#BFC2C5]/40 space-y-2 text-xs text-[#202126]/85">
              <div className="flex items-center space-x-2">
                <Truck size={16} className="text-[#202126]" />
                <span>Livraison offerte sous 24h à 48h partout au Maroc</span>
              </div>
              <div className="flex items-center space-x-2">
                <ShieldCheck size={16} className="text-[#202126]" />
                <span>Paiement à la livraison après inspection de votre colis</span>
              </div>
              <div className="flex items-center space-x-2">
                <Package size={16} className="text-[#202126]" />
                <span>Colis scellé et produit 100% authentique</span>
              </div>
            </div>

          </div>

          {/* Right Column: High-Converting Minimalist Order Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#E6E5E3] shadow-luxury">
              
              <div className="border-b border-[#E6E5E3] pb-6 mb-6">
                <h3 className="font-serif text-2xl font-semibold text-[#202126] mb-1">
                  Vos Coordonnées de Livraison
                </h3>
                <p className="text-xs text-[#777A67]">
                  Veuillez renseigner vos coordonnées pour l'expédition de votre commande au Maroc.
                </p>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                
                {/* Full Name */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#202126] mb-1.5">
                    Nom complet <span className="text-[#B78F9A]">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#777A67]">
                      <User size={16} />
                    </div>
                    <input
                      type="text"
                      placeholder="Ex: Fatima Benjelloun"
                      {...register('fullName')}
                      className={`w-full pl-10 pr-4 py-3 bg-[#F8F7F4] border rounded-xl text-sm text-[#202126] placeholder-[#94989E] focus:outline-none focus:ring-2 focus:ring-[#202126] transition-all ${
                        errors.fullName ? 'border-red-400 bg-red-50/20' : 'border-[#E6E5E3]'
                      }`}
                    />
                  </div>
                  {errors.fullName && (
                    <p className="text-red-500 text-xs mt-1">{errors.fullName.message}</p>
                  )}
                </div>

                {/* Moroccan Phone */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#202126] mb-1.5">
                    Numéro de Téléphone (WhatsApp) <span className="text-[#B78F9A]">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#777A67]">
                      <Phone size={16} />
                    </div>
                    <input
                      type="tel"
                      placeholder="06 12 34 56 78 ou 07..."
                      {...register('phone')}
                      className={`w-full pl-10 pr-4 py-3 bg-[#F8F7F4] border rounded-xl text-sm text-[#202126] placeholder-[#94989E] focus:outline-none focus:ring-2 focus:ring-[#202126] transition-all ${
                        errors.phone ? 'border-red-400 bg-red-50/20' : 'border-[#E6E5E3]'
                      }`}
                    />
                  </div>
                  {errors.phone && (
                    <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>
                  )}
                </div>

                {/* City Selection */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#202126] mb-1.5">
                    Ville de destination <span className="text-[#B78F9A]">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#777A67]">
                      <MapPin size={16} />
                    </div>
                    <select
                      {...register('city')}
                      className={`w-full pl-10 pr-4 py-3 bg-[#F8F7F4] border rounded-xl text-sm text-[#202126] focus:outline-none focus:ring-2 focus:ring-[#202126] transition-all ${
                        errors.city ? 'border-red-400' : 'border-[#E6E5E3]'
                      }`}
                    >
                      {MOROCCAN_CITIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  {errors.city && (
                    <p className="text-red-500 text-xs mt-1">{errors.city.message}</p>
                  )}
                </div>

                {/* Complete Address */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#202126] mb-1.5">
                    Adresse complète de livraison <span className="text-[#B78F9A]">*</span>
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Quartier, Rue, N° d'immeuble, appartement..."
                    {...register('address')}
                    className={`w-full p-3 bg-[#F8F7F4] border rounded-xl text-sm text-[#202126] placeholder-[#94989E] focus:outline-none focus:ring-2 focus:ring-[#202126] transition-all ${
                      errors.address ? 'border-red-400 bg-red-50/20' : 'border-[#E6E5E3]'
                    }`}
                  />
                  {errors.address && (
                    <p className="text-red-500 text-xs mt-1">{errors.address.message}</p>
                  )}
                </div>

                {/* Optional Delivery Notes */}
                <div>
                  <label className="block text-xs font-medium text-[#777A67] mb-1">
                    Instructions particulières pour le livreur (facultatif)
                  </label>
                  <input
                    type="text"
                    placeholder="Ex: Appeler avant de passer, livrer l'après-midi..."
                    {...register('notes')}
                    className="w-full p-3 bg-[#F8F7F4] border border-[#E6E5E3] rounded-xl text-xs text-[#202126] placeholder-[#94989E] focus:outline-none focus:ring-2 focus:ring-[#202126]"
                  />
                </div>

                {/* Order Summary Recap */}
                <div className="p-4 rounded-2xl bg-[#EAE4DE]/50 border border-[#BFC2C5]/50 space-y-2">
                  <div className="flex justify-between text-xs text-[#777A67]">
                    <span>Formule choisie :</span>
                    <span className="font-medium text-[#202126]">{selectedPack.name}</span>
                  </div>
                  <div className="flex justify-between text-xs text-[#777A67]">
                    <span>Livraison partout au Maroc :</span>
                    <span className="text-green-700 font-semibold uppercase">Gratuite</span>
                  </div>
                  <div className="flex justify-between text-sm font-bold text-[#202126] pt-2 border-t border-[#BFC2C5]/40">
                    <span>Total à régler à la livraison :</span>
                    <span className="font-serif text-lg">{selectedPack.price} DH (MAD)</span>
                  </div>
                </div>

                {/* Submit CTA */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-full bg-[#202126] text-[#F8F7F4] text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase hover:bg-[#34363F] shadow-luxury-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center space-x-3 disabled:opacity-70 disabled:cursor-not-allowed group"
                >
                  {isSubmitting ? (
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Validation de votre commande...</span>
                    </div>
                  ) : (
                    <>
                      <span>Confirmer Ma Commande</span>
                      <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>

                <p className="text-[11px] text-center text-[#777A67]">
                  En confirmant, vous acceptez d'être contacté par notre service client pour la validation de l'expédition.
                </p>

              </form>

            </div>
          </div>

        </div>

      </div>

      {/* Confirmation Modal */}
      <AnimatePresence>
        {orderConfirmed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white rounded-3xl max-w-lg w-full p-8 shadow-2xl border border-[#E6E5E3] text-center relative"
            >
              <div className="w-16 h-16 rounded-full bg-green-50 text-green-700 flex items-center justify-center mx-auto mb-4 border border-green-200">
                <CheckCircle2 size={36} />
              </div>

              <span className="text-xs font-mono uppercase tracking-widest text-[#777A67] block mb-1">
                Commande N° {orderConfirmed.orderNumber}
              </span>

              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#202126] mb-2">
                Merci, {orderConfirmed.fullName} !
              </h3>

              <p className="text-sm text-[#202126]/80 mb-6">
                Votre commande de <strong className="font-semibold">{selectedPack.name}</strong> a été enregistrée avec succès.
              </p>

              <div className="bg-[#F8F7F4] rounded-2xl p-4 text-left text-xs space-y-2 border border-[#E6E5E3] mb-6">
                <div className="flex justify-between">
                  <span className="text-[#777A67]">Téléphone :</span>
                  <span className="font-medium text-[#202126]">{orderConfirmed.phone}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#777A67]">Ville :</span>
                  <span className="font-medium text-[#202126]">{orderConfirmed.city}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#777A67]">Adresse :</span>
                  <span className="font-medium text-[#202126] truncate max-w-[220px]">
                    {orderConfirmed.address}
                  </span>
                </div>
                <div className="flex justify-between border-t border-[#E6E5E3] pt-2 font-bold">
                  <span className="text-[#202126]">Montant dû à la livraison :</span>
                  <span className="text-[#202126] font-serif text-sm">{selectedPack.price} DH</span>
                </div>
              </div>

              <div className="space-y-3">
                <button
                  onClick={() => setOrderConfirmed(null)}
                  className="w-full py-3.5 rounded-full bg-[#202126] text-white text-xs font-semibold tracking-wider uppercase hover:bg-[#34363F] transition-all"
                >
                  Fermer
                </button>

                <p className="text-[11px] text-[#777A67]">
                  Notre équipe de livraison vous contactera par téléphone ou WhatsApp avant le passage.
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

