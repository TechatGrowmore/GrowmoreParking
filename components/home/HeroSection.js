'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { FiArrowRight, FiArrowDown } from 'react-icons/fi'
import { useLenis } from './SmoothScrollProvider'

export default function HeroSection() {
  const sectionRef = useRef(null)
  const imageWrapRef = useRef(null)
  const lenis = useLenis()

  useEffect(() => {
    let rafId = null

    const update = () => {
      const wrap = imageWrapRef.current
      const sec = sectionRef.current
      if (!wrap || !sec) return
      const rect = sec.getBoundingClientRect()
      const progress = Math.max(0, Math.min(1, -rect.top / Math.max(1, rect.height)))
      wrap.style.transform = `translate3d(0, ${(progress * 10).toFixed(2)}%, 0) scale(${(1 + progress * 0.05).toFixed(4)})`
    }

    const onScroll = () => {
      if (rafId !== null) return
      rafId = requestAnimationFrame(() => {
        rafId = null
        update()
      })
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (rafId !== null) cancelAnimationFrame(rafId)
    }
  }, [])

  const scrollToJourney = () => {
    const el = document.getElementById('valet-journey')
    if (!el) return
    if (lenis) {
      lenis.scrollTo(el, { duration: 1.0 })
    } else {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[max(560px,calc(100svh-88px))] flex items-end overflow-hidden bg-obsidian-950"
    >
      <div
        ref={imageWrapRef}
        className="absolute inset-0 will-change-transform"
      >
        <Image
          src="/valet-journey/hero-entrance.webp"
          alt="Sedan at a corporate office entrance with uniformed Growmore valet attendants at the valet desk"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_42%]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(100deg, rgba(11,15,13,0.88) 0%, rgba(11,15,13,0.58) 45%, rgba(11,15,13,0.14) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(11,15,13,0.22) 0%, rgba(11,15,13,0.05) 55%, rgba(11,15,13,0.90) 100%)',
          }}
        />
      </div>

      <div className="container-custom relative z-10 w-full pt-24 pb-12 md:pb-14">
        <div className="max-w-2xl">
          {/* Hidden: city pill
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-[11px] font-medium tracking-[0.14em] uppercase text-white/90 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-primary-400" />
            Mumbai · Navi Mumbai · Thane · Pune
          </span>
          */}

          <h1 className="font-display text-4xl sm:text-5xl lg:text-[62px] font-bold tracking-[-0.025em] text-white leading-[1.05]">
            Every arrival,
            <span className="block text-primary-400">handled seamlessly.</span>
          </h1>

          <p className="mt-5 max-w-md text-base sm:text-lg text-gray-200/90 leading-relaxed">
            Professional corporate valet, digital key check-in, and 24/7
            parking management.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={scrollToJourney}
              className="group inline-flex items-center gap-2 rounded-lg bg-primary-600 px-6 py-3 text-sm font-semibold text-white shadow-lg transition-all duration-200 hover:bg-primary-500"
            >
              See How It Works
              <FiArrowDown
                size={15}
                className="transition-transform group-hover:translate-y-0.5"
              />
            </button>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:bg-white/15"
            >
              Get a Quote
              <FiArrowRight size={15} />
            </Link>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/15 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { value: '50+', label: 'Active Sites' },
            { value: '10000+', label: 'Cars / Day' },
            { value: '90s', label: 'Avg. Park Time' },
            { value: '24/7', label: 'Operations' },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="font-display text-2xl sm:text-3xl font-bold text-white">
                {stat.value}
              </div>
              <div className="mt-0.5 text-[11px] uppercase tracking-[0.12em] text-gray-300/80">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
