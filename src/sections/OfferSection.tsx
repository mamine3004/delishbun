import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function OfferSection() {
  const ticketRef = useRef<HTMLDivElement>(null)
  const [isHovered, setIsHovered] = useState(false)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ticketRef.current,
        { opacity: 0, scale: 0.95 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.8,
          ease: 'back.out(1.4)',
          scrollTrigger: {
            trigger: ticketRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      )
    })

    return () => ctx.revert()
  }, [])

  return (
    <section className="relative z-10 w-full bg-cream px-6 md:px-12 -mt-10 pb-4" id="click-collect">
      <div
        ref={ticketRef}
        className={`relative max-w-[640px] mx-auto opacity-0 ${isHovered ? 'animate-wiggle' : ''}`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Top checkerboard border */}
        <div
          className="h-4 w-full rounded-t-xl"
          style={{
            backgroundImage: `repeating-conic-gradient(#C23B22 0% 25%, #F5F0E8 0% 50%)`,
            backgroundSize: '20px 20px',
          }}
        />

        {/* Ticket body */}
        <div className="relative bg-cream-dark border-x-2 border-dashed border-terracotta px-8 py-10">
          {/* Halftone pattern background */}
          <div
            className="absolute inset-0 opacity-[0.06] pointer-events-none"
            style={{
              backgroundImage: `radial-gradient(circle, #C23B22 2px, transparent 2px)`,
              backgroundSize: '12px 12px',
            }}
          />

          {/* Scissors icon */}
          <svg
            className="absolute top-4 left-4 text-terracotta"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="6" cy="6" r="3" />
            <circle cx="6" cy="18" r="3" />
            <line x1="20" y1="4" x2="8.12" y2="15.88" />
            <line x1="14.47" y1="14.48" x2="20" y2="20" />
            <line x1="8.12" y1="8.12" x2="12" y2="12" />
          </svg>

          <div className="relative text-center">
            <p className="font-script font-bold italic text-[22px] text-terracotta">
              Merci pour votre fidélité !
            </p>

            <h3 className="font-display font-bold text-xl md:text-[28px] uppercase text-charcoal mt-4 leading-tight">
              Bon pour une remise de 20% sur votre prochaine commande
            </h3>

            <div className="mt-5 inline-block">
              <span className="inline-block font-display font-bold text-lg tracking-[0.15em] bg-terracotta text-white px-6 py-3 rounded-lg">
                CODE : DELISH20
              </span>
            </div>

            <p className="font-body text-[13px] text-charcoal-light mt-4">
              Valable jusqu'au 30 juin &bull; Click &amp; Collect uniquement
            </p>
          </div>
        </div>

        {/* Bottom checkerboard border */}
        <div
          className="h-4 w-full rounded-b-xl"
          style={{
            backgroundImage: `repeating-conic-gradient(#C23B22 0% 25%, #F5F0E8 0% 50%)`,
            backgroundSize: '20px 20px',
          }}
        />
      </div>
    </section>
  )
}
