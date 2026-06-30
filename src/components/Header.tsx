import { useState, useEffect, useCallback } from 'react'
import { ShoppingBag, Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'La Carte', href: '#carte' },
  { label: 'Click & Collect', href: '#click-collect' },
  { label: 'Nos Engagements', href: '#engagements' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 100)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollToSection = useCallback((href: string) => {
    setMobileOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }, [])

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 h-20 md:h-20 transition-all duration-300 ${
          scrolled
            ? 'bg-cream/95 backdrop-blur-md shadow-[0_2px_12px_rgba(0,0,0,0.06)]'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 h-full flex items-center justify-between">
          {/* Logo */}
          <a href="/" className={`transition-transform duration-300 ${scrolled ? 'scale-90' : 'scale-100'}`}>
            <div className="leading-none">
              <span className="font-script font-bold italic text-2xl md:text-[28px] text-terracotta">
                Delishbun
              </span>
              <span className="font-display font-bold text-sm md:text-base text-charcoal ml-0.5">
                .com
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollToSection(link.href)}
                className="relative font-display font-semibold text-[15px] uppercase tracking-widest text-charcoal hover:text-terracotta transition-colors duration-200 group"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-terracotta scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-200" />
              </button>
            ))}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-4">
            <button className="btn-primary hidden md:inline-flex py-3 px-6 text-sm">
              Commander
            </button>
            <button className="relative p-2 text-charcoal hover:text-terracotta transition-colors duration-200">
              <ShoppingBag size={24} strokeWidth={2} />
              <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-terracotta text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                0
              </span>
            </button>
            <button
              className="md:hidden p-2 text-charcoal"
              onClick={() => setMobileOpen(true)}
              aria-label="Ouvrir le menu"
            >
              <Menu size={24} strokeWidth={2} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[60]">
          <div
            className="absolute inset-0 bg-black/30"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute right-0 top-0 bottom-0 w-[280px] bg-cream shadow-xl flex flex-col">
            <div className="flex items-center justify-end p-6">
              <button onClick={() => setMobileOpen(false)} aria-label="Fermer le menu">
                <X size={24} strokeWidth={2} className="text-charcoal" />
              </button>
            </div>
            <nav className="flex flex-col gap-2 px-8">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollToSection(link.href)}
                  className="font-display font-semibold text-xl text-charcoal hover:text-terracotta transition-colors duration-200 py-3 text-left"
                >
                  {link.label}
                </button>
              ))}
            </nav>
            <div className="mt-auto p-8">
              <button className="btn-primary w-full text-sm py-3">
                Commander
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
