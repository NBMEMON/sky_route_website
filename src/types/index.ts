export interface ProcessStep {
  step: number
  title: string
  description: string
  icon: string
}

export interface VisaService {
  slug: "study-visa" | "visit-visa" | "family-reunion"
  title: string
  shortDescription: string
  heroSubtitle: string
  overview: string[]
  eligibility: string[]
  documents: string[]
  process: ProcessStep[]
  ctaText: string
}

export interface Country {
  name: string
  code: string
  flagUrl: string
}

export interface Testimonial {
  id: string
  clientName: string
  service: string
  text: string
  rating?: number
}

export interface FAQItem {
  question: string
  answer: string
}

export interface NavLink {
  label: string
  href: string
  children?: NavLink[]
}

export interface SiteConfig {
  name: string
  tagline: string
  address: string
  phone: string
  email: string
  workingHours: string
  socialLinks: {
    facebook?: string
    instagram?: string
    linkedin?: string
    whatsapp?: string
  }
}

export interface TrustMetric {
  value: string
  label: string
}

export interface ConsultationFormData {
  full_name: string
  email: string
  phone: string
  visa_type: "study" | "visit" | "family-reunion"
  country_interest?: string
  message: string
}
