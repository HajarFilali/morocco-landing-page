import { ProductPackage, BenefitCard, FAQItem } from '../types'

export const PRODUCT_DETAILS = {
  brand: 'A PROTEIN',
  tagline: 'PROTEIN • KERATIN & COLLAGEN',
  subtitle: 'Soin capillaire professionnel — 300 ml',
  volume: '300 ml / NET: 300ML',
  treatmentType: 'Brazilian Protein Hair Treatment',
  originClaim: 'Formule professionnelle enrichie en Kératine & Collagène',
  boxText: 'Make your hair smooth and shining',
  currency: 'DH',
  currencyFull: 'MAD',
}

export const PRODUCT_PACKAGES: ProductPackage[] = [
  {
    id: 'pack-solo',
    name: '1 Flacon A PROTEIN (300ml)',
    quantity: 1,
    bottleCount: 1,
    price: 399,
    originalPrice: 599,
    discount: '-33%',
    description: 'Idéal pour une chevelure moyenne à longue — Traitement complet',
  },
  {
    id: 'pack-duo',
    name: 'Pack Duo — 2 Flacons (600ml)',
    quantity: 2,
    bottleCount: 2,
    price: 699,
    originalPrice: 1198,
    discount: '-42%',
    badge: 'LE PLUS POPULAIRE',
    isPopular: true,
    description: 'Pour 2 applications ou à partager — Économisez 499 DH',
  },
  {
    id: 'pack-trio',
    name: 'Pack Trio Salon — 3 Flacons (900ml)',
    quantity: 3,
    bottleCount: 3,
    price: 899,
    originalPrice: 1797,
    discount: '-50%',
    badge: 'MEILLEURE OFFRE',
    description: 'Le format le plus avantageux — Économisez 898 DH',
  },
]

export const MOROCCAN_CITIES = [
  'Casablanca',
  'Rabat',
  'Marrakech',
  'Tanger',
  'Fès',
  'Agadir',
  'Meknès',
  'Oujda',
  'Kénitra',
  'Tétouan',
  'Safi',
  'Mohammédia',
  'El Jadida',
  'Béni Mellal',
  'Nador',
  'Autre ville au Maroc',
]

export const BENEFITS_STRIP = [
  { title: 'Brillance', desc: 'Éclat miroir naturel', icon: 'Sparkles' },
  { title: 'Douceur', desc: 'Toucher soyeux d\'exception', icon: 'Feather' },
  { title: 'Souplesse', desc: 'Mouvement fluide & naturel', icon: 'Waves' },
  { title: 'Discipline', desc: 'Facilité de coiffage immédiate', icon: 'Scissors' },
]

export const BENEFITS_GRID: BenefitCard[] = [
  {
    number: '01',
    title: 'KÉRATINE',
    subtitle: 'Protéine structurante',
    description: 'Présente dans la formule comme mentionné sur l\'emballage pour gainer et fortifier la fibre.',
    image: '/images/hair_fiber_gloss.jpg',
    iconName: 'ShieldCheck',
  },
  {
    number: '02',
    title: 'COLLAGÈNE',
    subtitle: 'Élasticité & Corps',
    description: 'Présent dans la formule comme mentionné sur l\'emballage pour préserver la souplesse du cheveu.',
    image: '/images/collagen_bubbles.jpg',
    iconName: 'Sparkles',
  },
  {
    number: '03',
    title: 'ASPECT LISSE',
    subtitle: 'Alignement parfait',
    description: 'Contribue à un cheveu visiblement plus lisse, soyeux et facile à discipliner au quotidien.',
    image: '/images/hair_after_sleek.jpg',
    iconName: 'Waves',
  },
  {
    number: '04',
    title: 'ÉCLAT',
    subtitle: 'Lumière & Réflexion',
    description: 'Aide à révéler la brillance naturelle des cheveux grâce à un lissage homogène de la cuticule.',
    image: '/images/hair_model_portrait.jpg',
    iconName: 'SunMedium',
  },
]

export const FAQ_ITEMS: FAQItem[] = [
  {
    question: 'À quoi sert A PROTEIN ?',
    answer:
      'A PROTEIN est un soin capillaire professionnel brésilien de 300ml formulé à base de kératine et de collagène. Il est conçu pour discipliner les mèches rebelles, réduire l\'apparence des frisottis et conférer à la chevelure un aspect lisse, brillant et soyeux.',
  },
  {
    question: 'Quels composants sont mis en avant ?',
    answer:
      'L\'emballage officiel met spécifiquement en avant la Kératine et le Collagène ("Collagen Keratin Hair Treatment — NET: 300ML"). Ces deux protéines agissent en synergie pour gainer la fibre capillaire et lui redonner douceur et éclat.',
  },
  {
    question: 'Comment utiliser ce traitement ?',
    answer:
      'Comme indiqué sur le flacon et le packaging officiel ("Professional Brazilian Protein Hair Treatment"), ce produit est conçu pour une application soignée mèche par mèche sur cheveux propres et préparés. Veuillez vous référer aux consignes détaillées inscrites sur l\'emballage d\'origine avant toute utilisation.',
  },
  {
    question: 'Où consulter la liste complète des ingrédients ?',
    answer:
      'La liste intégrale INCI est inscrite directement sur l\'emballage carton officiel du produit (flacon 300ml). Conformément aux règles cosmétiques, nous recommandons de vérifier la liste officielle présente sur votre boîte avant application.',
  },
  {
    question: 'Comment se passe la commande et la livraison au Maroc ?',
    answer:
      'La commande s\'effectue en toute simplicité via notre formulaire en ligne. Nous livrons dans toutes les villes du Maroc sous 24 à 48 heures ouvrables. Le paiement s\'effectue uniquement à la livraison (Cash on Delivery) dès réception de votre colis en mains propres.',
  },
]

