"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { X, ChevronDown, Plane } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { navLinks } from "@/lib/constants"

interface MobileMenuProps {
  open: boolean
  onClose: () => void
}

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const pathname = usePathname()
  const [servicesOpen, setServicesOpen] = useState(false)

  // Close on route change
  useEffect(() => {
    onClose()
  }, [pathname, onClose])

  // Close on Escape key
  useEffect(() => {
    function handleEscape(e: KeyboardEvent) {
      if (e.key === "Escape" && open) onClose()
    }
    document.addEventListener("keydown", handleEscape)
    return () => document.removeEventListener("keydown", handleEscape)
  }, [open, onClose])

  // Lock body scroll when open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm lg:hidden"
            onClick={onClose}
          />

          {/* Panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 z-50 h-full w-[300px] bg-white shadow-xl lg:hidden"
          >
            <div className="flex h-full flex-col">
              {/* Header */}
              <div className="flex items-center justify-between border-b border-neutral-200 px-4 py-4">
                <Link href="/" className="flex items-center gap-2" onClick={onClose}>
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-700">
                    <Plane className="h-4 w-4 text-white" />
                  </div>
                  <span className="text-lg font-heading font-bold text-neutral-900">
                    Sky<span className="text-sky-600">Route</span>
                  </span>
                </Link>
                <button
                  onClick={onClose}
                  className="p-2 text-neutral-400 hover:text-neutral-600"
                  aria-label="Close navigation menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Links */}
              <nav className="flex-1 overflow-y-auto p-4">
                <div className="flex flex-col gap-1">
                  {navLinks.map((link) =>
                    link.children ? (
                      <div key={link.label}>
                        <button
                          onClick={() => setServicesOpen(!servicesOpen)}
                          aria-expanded={servicesOpen}
                          className={cn(
                            "flex w-full items-center justify-between rounded-xl px-3 py-3 text-body font-medium transition-colors",
                            "text-neutral-700 hover:bg-neutral-50"
                          )}
                        >
                          {link.label}
                          <ChevronDown
                            className={cn(
                              "h-4 w-4 transition-transform",
                              servicesOpen && "rotate-180"
                            )}
                            aria-hidden="true"
                          />
                        </button>
                        <AnimatePresence>
                          {servicesOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.2 }}
                              className="overflow-hidden pl-4"
                            >
                              {link.children.map((child) => (
                                <Link
                                  key={child.href}
                                  href={child.href}
                                  className={cn(
                                    "block rounded-lg px-3 py-2.5 text-body-sm transition-colors",
                                    pathname === child.href
                                      ? "text-sky-700 bg-sky-50 font-medium"
                                      : "text-neutral-600 hover:text-neutral-900 hover:bg-neutral-50"
                                  )}
                                >
                                  {child.label}
                                </Link>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ) : (
                      <Link
                        key={link.href}
                        href={link.href}
                        className={cn(
                          "rounded-xl px-3 py-3 text-body font-medium transition-colors",
                          pathname === link.href
                            ? "text-sky-700 bg-sky-50"
                            : "text-neutral-700 hover:bg-neutral-50"
                        )}
                      >
                        {link.label}
                      </Link>
                    )
                  )}
                </div>
              </nav>

              {/* CTA */}
              <div className="border-t border-neutral-200 p-4">
                <Button asChild className="w-full rounded-xl bg-sky-700 hover:bg-sky-800 transition-colors">
                  <Link href="/consultation">Book Consultation</Link>
                </Button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
