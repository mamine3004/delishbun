import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Plus } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const burgers = [
  {
    id: 1,
    name: 'Le Classic',
    description:
      'Steak pur bœuf 150g, cheddar fondant, salade iceberg, tomate, oignon, pickles, sauce Delish maison.',
    price: '9,90 €',
    image: '/images/burger-classic.png',
    badge: null,
  },
  {
    id: 2,
    name: 'Le Smash BBQ',
    description:
      'Double steak smashé croustillant, bacon fumé, cheddar x2, oignons caramélisés, sauce BBQ fumée.',
    price: '12,50 €',
    image: '/images/burger-smash.png',
    badge: 'POPULAIRE',
  },
  {
    id: 3,
    name: 'Le Spicy Chick',
    description:
      'Filet de poulet pané croustillant, sauce spicy mayo, cheddar, salade, tomate, pickles. Un kick de saveur !',
    price: '10,90 €',
    image: '/images/burger-chicken.png',
    badge: null,
  },
]

export default function MenuSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(
        headerRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: headerRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      )

      // Cards staggered animation
      cardsRef.current.forEach((card, i) => {
        if (!card) return
        gsap.fromTo(
          card,
          { opacity: 0, y: 40, scale: 0.97 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.7,
            delay: i * 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          }
        )
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="w-full bg-cream py-16 md:py-24" id="carte">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div ref={headerRef} className="text-center mb-12 md:mb-14 opacity-0">
          <p className="font-body font-medium text-[13px] uppercase tracking-[0.12em] text-terracotta">
            Notre S&eacute;lection
          </p>
          <h2 className="font-display font-bold text-[28px] md:text-[44px] uppercase text-charcoal mt-3 leading-tight">
            Les Incontournables
          </h2>
          <p className="font-body text-base text-charcoal-light mt-3 max-w-[480px] mx-auto">
            Trois signatures qui ont fait notre renommée. Frais, gourmands, irr&eacute;sistibles.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {burgers.map((burger, i) => (
            <div
              key={burger.id}
              ref={(el) => { cardsRef.current[i] = el }}
              className="group relative bg-white rounded-2xl shadow-card overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] hover:-translate-y-1 hover:shadow-card-hover opacity-0"
            >
              {/* Badge */}
              {burger.badge && (
                <span className="absolute top-4 right-4 z-10 bg-terracotta text-white font-body font-semibold text-[11px] uppercase tracking-wider px-3 py-1.5 rounded-pill">
                  {burger.badge}
                </span>
              )}

              {/* Image */}
              <div className="relative aspect-square bg-cream overflow-hidden">
                <img
                  src={burger.image}
                  alt={burger.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-display font-bold text-2xl text-charcoal">
                  {burger.name}
                </h3>
                <p className="font-body text-sm text-charcoal-light mt-2 leading-relaxed line-clamp-3">
                  {burger.description}
                </p>
                <div className="flex items-center justify-between mt-5">
                  <span className="font-display font-bold text-[22px] text-terracotta">
                    {burger.price}
                  </span>
                  <button className="inline-flex items-center gap-2 bg-terracotta text-white font-display font-bold text-sm uppercase tracking-wider px-5 py-2.5 rounded-pill shadow-cta transition-all duration-200 hover:bg-terracotta-dark hover:-translate-y-0.5">
                    Ajouter
                    <Plus size={16} strokeWidth={2.5} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
