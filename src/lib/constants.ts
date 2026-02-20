import { NavLink, SiteConfig } from "@/types"

export const siteConfig: SiteConfig = {
  name: "SkyRoute",
  tagline: "Your Trusted Visa Consultancy Partner",
  address: "Suite 401, Business Avenue, Shahrah-e-Faisal, Karachi, Pakistan",
  phone: "+92-21-3456-7890",
  email: "info@skyroute.pk",
  workingHours: "Mon – Fri: 9:00 AM – 6:00 PM | Sat: 10:00 AM – 2:00 PM",
  socialLinks: {
    facebook: "https://facebook.com/skyroute",
    instagram: "https://instagram.com/skyroute",
    linkedin: "https://linkedin.com/company/skyroute",
    whatsapp: "https://wa.me/92213456789",
  },
}

export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  {
    label: "Services",
    href: "#",
    children: [
      { label: "Study Visa", href: "/study-visa" },
      { label: "Visit Visa", href: "/visit-visa" },
      { label: "Family Reunion", href: "/family-reunion" },
    ],
  },
  { label: "About", href: "/about" },
  { label: "Consultation", href: "/consultation" },
  { label: "Contact", href: "/contact" },
  { label: "FAQ", href: "/faq" },
]

export const footerLinks = {
  services: [
    { label: "Study Visa", href: "/study-visa" },
    { label: "Visit Visa", href: "/visit-visa" },
    { label: "Family Reunion", href: "/family-reunion" },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Consultation", href: "/consultation" },
    { label: "Contact", href: "/contact" },
    { label: "FAQ", href: "/faq" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms" },
  ],
}

export const ANIMATION_DURATION = 0.5
export const ANIMATION_EASING = "easeOut" as const
export const STAGGER_DELAY = 0.1
