import Link from "next/link"
import { Plane, Mail, Phone, MapPin, Facebook, Instagram, Linkedin } from "lucide-react"
import { Container } from "@/components/ui/container"
import { siteConfig, footerLinks } from "@/lib/constants"

export function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-neutral-900 text-neutral-300">
      <Container>
        <div className="grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:py-16">
          {/* Company Info */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-700">
                <Plane className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-heading font-bold text-white">
                Sky<span className="text-sky-400">Route</span>
              </span>
            </Link>
            <p className="text-body-sm text-neutral-400 max-w-[280px]">
              {siteConfig.tagline}. Expert visa consultancy services for
              Pakistani clients seeking to study, visit, or reunite with family
              abroad.
            </p>
            <div className="flex gap-3">
              {siteConfig.socialLinks.facebook && (
                <a
                  href={siteConfig.socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-neutral-800 text-neutral-400 hover:bg-sky-600 hover:text-white transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook className="h-4 w-4" />
                </a>
              )}
              {siteConfig.socialLinks.instagram && (
                <a
                  href={siteConfig.socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-neutral-800 text-neutral-400 hover:bg-sky-600 hover:text-white transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="h-4 w-4" />
                </a>
              )}
              {siteConfig.socialLinks.linkedin && (
                <a
                  href={siteConfig.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-neutral-800 text-neutral-400 hover:bg-sky-600 hover:text-white transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-body font-heading font-semibold text-white mb-4">
              Services
            </h3>
            <ul className="space-y-2.5">
              {footerLinks.services.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-body-sm text-neutral-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-body font-heading font-semibold text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {[...footerLinks.company, ...footerLinks.legal].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-body-sm text-neutral-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-body font-heading font-semibold text-white mb-4">
              Contact Us
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 mt-1 text-sky-400 shrink-0" />
                <span className="text-body-sm text-neutral-400">
                  {siteConfig.address}
                </span>
              </li>
              <li>
                <a
                  href={`tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`}
                  className="flex items-center gap-3 text-body-sm text-neutral-400 hover:text-white transition-colors"
                >
                  <Phone className="h-4 w-4 text-sky-400 shrink-0" />
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-3 text-body-sm text-neutral-400 hover:text-white transition-colors"
                >
                  <Mail className="h-4 w-4 text-sky-400 shrink-0" />
                  {siteConfig.email}
                </a>
              </li>
            </ul>
            <p className="mt-4 text-body-sm text-neutral-500">
              {siteConfig.workingHours}
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-neutral-800 py-6 text-center">
          <p className="text-body-sm text-neutral-500">
            &copy; {new Date().getFullYear()} SkyRoute Visa Consultancy. All
            rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  )
}
