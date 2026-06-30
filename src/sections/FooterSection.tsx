import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MapPin, Phone, Clock, Instagram, Facebook, Twitter } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const exploreLinks = [
  { label: 'La Carte', href: '#carte' },
  { label: 'Click & Collect', href: '#click-collect' },
  { label: 'Nos Engagements', href: '#engagements' },
  { label: 'Recrutement', href: '#' },
]

const infoLinks = [
  { label: 'Mentions légales', href: '#' },
  { label: 'CGV', href: '#' },
  { label: 'Politique de confidentialité', href: '#' },
  { label: 'Allergènes', href: '#' },
]

export default function FooterSection() {
  const footerRef = useRef<HTMLElement>(null)
  const colsRef = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      colsRef.current.forEach((col, i) => {
        if (!col) return
        gsap.fromTo(
          col,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            delay: i * 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: footerRef.current,
              start: 'top 90%',
              toggleActions: 'play none none none',
            },
          }
        )
      })
    }, footerRef)

    return () => ctx.revert()
  }, [])

  const handleLinkClick = (href: string) => {
    if (href.startsWith('#')) {
      const el = document.querySelector(href)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer ref={footerRef} className="w-full bg-charcoal" id="engagements">
      {/* Checkerboard top border */}
      <div
        className="h-5 w-full"
        style={{
          backgroundImage: `repeating-conic-gradient(#C23B22 0% 25%, #FDFBF7 0% 50%)`,
          backgroundSize: '24px 24px',
        }}
      />

      <div className="max-w-[1200px] mx-auto px-6 md:px-12 py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div ref={(el) => { colsRef.current[0] = el }} className="opacity-0">
            <div className="leading-none">
              <span className="font-script font-bold italic text-2xl text-terracotta">
                Delishbun
              </span>
              <span className="font-display font-bold text-sm text-white ml-0.5">
                .com
              </span>
            </div>
            <p className="font-body text-sm text-[#A0A0A0] mt-3">
              Le burger, en plus gourmand.
            </p>
            <div className="flex items-center gap-4 mt-6">
              <a
                href="#"
                className="text-[#A0A0A0] hover:text-terracotta transition-colors duration-200"
                aria-label="Instagram"
              >
                <Instagram size={22} strokeWidth={1.5} />
              </a>
              <a
                href="#"
                className="text-[#A0A0A0] hover:text-terracotta transition-colors duration-200"
                aria-label="Facebook"
              >
                <Facebook size={22} strokeWidth={1.5} />
              </a>
              <a
                href="#"
                className="text-[#A0A0A0] hover:text-terracotta transition-colors duration-200"
                aria-label="Twitter"
              >
                <Twitter size={22} strokeWidth={1.5} />
              </a>
            </div>
          </div>

          {/* Explore Column */}
          <div ref={(el) => { colsRef.current[1] = el }} className="opacity-0">
            <h4 className="font-display font-bold text-sm uppercase tracking-wider text-white mb-5">
              Explorer
            </h4>
            <ul className="flex flex-col gap-3">
              {exploreLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => handleLinkClick(link.href)}
                    className="font-body text-sm text-[#A0A0A0] hover:text-white transition-colors duration-200 text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Information Column */}
          <div ref={(el) => { colsRef.current[2] = el }} className="opacity-0">
            <h4 className="font-display font-bold text-sm uppercase tracking-wider text-white mb-5">
              Informations
            </h4>
            <ul className="flex flex-col gap-3">
              {infoLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="font-body text-sm text-[#A0A0A0] hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div ref={(el) => { colsRef.current[3] = el }} className="opacity-0">
            <h4 className="font-display font-bold text-sm uppercase tracking-wider text-white mb-5">
              Nous trouver
            </h4>
            <ul className="flex flex-col gap-3">
              <li className="flex items-start gap-2.5">
                <MapPin size={16} strokeWidth={2} className="text-terracotta mt-0.5 shrink-0" />
                <span className="font-body text-sm text-[#A0A0A0]">
                  12 Rue du Burger, 75011 Paris
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={16} strokeWidth={2} className="text-terracotta shrink-0" />
                <span className="font-body text-sm text-[#A0A0A0]">01 23 45 67 89</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock size={16} strokeWidth={2} className="text-terracotta mt-0.5 shrink-0" />
                <span className="font-body text-sm text-[#A0A0A0]">
                  Lun&ndash;Sam : 11h30&ndash;23h &bull; Dim : 11h30&ndash;22h
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[#333333] mt-12 pt-6 text-center">
          <p className="font-body text-xs text-[#666666]">
            &copy; 2025 Delishbun.com &mdash; Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  )
}
