"use client"

import { useState, useRef, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, ChevronDown, Plane } from "lucide-react"
import { cn } from "@/lib/utils"
import { Container } from "@/components/ui/container"
import { Button } from "@/components/ui/button"
import { navLinks } from "@/lib/constants"
import { MobileMenu } from "./mobile-menu"

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const pathname = usePathname()

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  return (
    <header className="sticky top-0 z-50 w-full border-b border-neutral-200/60 bg-white/80 backdrop-blur-lg">
      <Container>
        <nav className="flex h-16 items-center justify-between py-3 lg:h-[72px] lg:py-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-700">
              <Plane className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-heading font-bold text-neutral-900">
              Sky<span className="text-sky-600">Route</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) =>
              link.children ? (
                <div key={link.label} className="relative" ref={dropdownRef}>
                  <button
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                    onKeyDown={(e) => {
                      if (e.key === "Escape") setDropdownOpen(false)
                    }}
                    aria-expanded={dropdownOpen}
                    aria-haspopup="true"
                    className={cn(
                      "flex items-center gap-1 px-3 py-2 text-body-sm font-medium rounded-lg transition-colors",
                      link.children.some((c) => pathname === c.href)
                        ? "text-sky-700 bg-sky-50"
                        : "text-neutral-600 hover:text-neutral-900 hover:bg-neutral-50"
                    )}
                  >
                    {link.label}
                    <ChevronDown className={cn("h-4 w-4 transition-transform", dropdownOpen && "rotate-180")} aria-hidden="true" />
                  </button>
                  {dropdownOpen && (
                    <div className="absolute left-0 top-full pt-2 animate-in fade-in slide-in-from-top-1 duration-200">
                      <div className="w-48 rounded-xl border border-neutral-200 bg-white p-2 shadow-lg shadow-neutral-200/50">
                        {link.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            onClick={() => setDropdownOpen(false)}
                            className={cn(
                              "block rounded-lg px-3 py-2 text-body-sm transition-colors",
                              pathname === child.href
                                ? "text-sky-700 bg-sky-50 font-medium"
                                : "text-neutral-600 hover:text-neutral-900 hover:bg-neutral-50"
                            )}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "px-3 py-2 text-body-sm font-medium rounded-lg transition-colors",
                    pathname === link.href
                      ? "text-sky-700 bg-sky-50"
                      : "text-neutral-600 hover:text-neutral-900 hover:bg-neutral-50"
                  )}
                >
                  {link.label}
                </Link>
              )
            )}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Button asChild className="rounded-xl bg-sky-700 hover:bg-sky-800 transition-colors">
              <Link href="/consultation">Book Consultation</Link>
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden p-2 text-neutral-600 hover:text-neutral-900"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
          >
            <Menu className="h-6 w-6" />
          </button>
        </nav>
      </Container>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </header>
  )
}
