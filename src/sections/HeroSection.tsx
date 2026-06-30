import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const taglineRef = useRef<HTMLParagraphElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const burgerImgRef = useRef<HTMLImageElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entry animations
      const tl = gsap.timeline({ defaults: { ease: 'power2.out' } })

      tl.fromTo(
        taglineRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.5, delay: 0.3 }
      )
        .fromTo(
          titleRef.current,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' },
          '-=0.1'
        )
        .fromTo(
          subtitleRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6 },
          '-=0.3'
        )
        .fromTo(
          ctaRef.current,
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.5 },
          '-=0.2'
        )

      // Image entry
      gsap.fromTo(
        imageRef.current,
        { opacity: 0, scale: 0.9 },
        { opacity: 1, scale: 1, duration: 1, delay: 0.4, ease: 'power3.out' }
      )

      // Floating burger animation (infinite loop)
      gsap.to(burgerImgRef.current, {
        y: 8,
        duration: 3,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      })

      // Parallax on scroll
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
        animation: gsap.to(imageRef.current, { y: 60, ease: 'none' }),
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const scrollToMenu = () => {
    const el = document.querySelector('#carte')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen w-full bg-cream overflow-hidden pt-20 md:pt-20"
      id="hero"
    >
      {/* Halftone dot pattern background */}
      <div
        className="absolute inset-0 opacity-[0.08] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle, #C23B22 2px, transparent 2px)`,
          backgroundSize: '16px 16px',
        }}
      />

      <div className="relative max-w-[1200px] mx-auto px-6 md:px-12 py-12 md:py-0 min-h-[calc(100vh-80px)] flex flex-col md:flex-row items-center gap-12 md:gap-16">
        {/* Left: Text Content */}
        <div className="flex-1 max-w-xl pt-8 md:pt-0 text-center md:text-left">
          <p
            ref={taglineRef}
            className="font-body font-medium text-[13px] uppercase tracking-[0.12em] text-terracotta mb-6 opacity-0"
          >
            Burgers Gourmands &bull; Fait Maison
          </p>

          <h1
            ref={titleRef}
            className="font-display font-bold text-[36px] md:text-[68px] leading-[1.05] tracking-tight uppercase text-charcoal opacity-0"
          >
            Le burger, en plus gourmand.
          </h1>

          <p
            ref={subtitleRef}
            className="font-body text-lg text-charcoal-light mt-5 max-w-[480px] mx-auto md:mx-0 leading-relaxed opacity-0"
          >
            Des ingrédients frais, des recettes signature, et une généreuse dose de
            passion. Commandez en ligne et récupérez votre commande en moins de 15 min.
          </p>

          <div
            ref={ctaRef}
            className="flex flex-col sm:flex-row items-center gap-4 mt-10 opacity-0 justify-center md:justify-start"
          >
            <button onClick={scrollToMenu} className="btn-primary">
              Découvrir la Carte
              <ArrowRight size={18} strokeWidth={2.5} />
            </button>
            <button className="btn-secondary">Click &amp; Collect</button>
          </div>
        </div>

        {/* Right: Burger Image */}
        <div ref={imageRef} className="flex-1 flex justify-center items-center opacity-0 md:-mb-16">
          <div className="relative w-full max-w-[480px] md:max-w-[560px]">
            <img
              ref={burgerImgRef}
              src="/images/hero-burger.png"
              alt="Burger gourmet Delishbun"
              className="w-full h-auto object-contain will-change-transform"
              loading="eager"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
