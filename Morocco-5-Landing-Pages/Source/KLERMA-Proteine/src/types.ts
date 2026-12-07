export interface ProductPackage {
  id: string
  name: string
  quantity: number
  bottleCount: number
  price: number
  originalPrice: number
  discount: string
  badge?: string
  isPopular?: boolean
  description: string
}

export interface OrderFormData {
  fullName: string
  phone: string
  city: string
  address: string
  packageId: string
  notes?: string
}

export interface BenefitCard {
  number: string
  title: string
  subtitle: string
  description: string
  image: string
  iconName: string
}

export interface FAQItem {
  question: string
  answer: string
}

