'use client'

import { createContext, useContext, useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'

const SmoothScrollContext = createContext(null)

export function useLenis() {
  return useContext(SmoothScrollContext)
}

export default function SmoothScrollProvider({ children }) {
  const [lenis, setLenis] = useState(null)
  const rafRef = useRef(null)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    const isTouchDevice = window.matchMedia('(pointer: coarse)').matches

    // Keep native momentum scrolling on touch/mobile devices so sticky scrollytelling tracks fingers 1:1
    if (prefersReducedMotion || isTouchDevice) {
      return
    }

    const instance = new Lenis({
      lerp: 0.11,
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.15,
    })

    const raf = (time) => {
      instance.raf(time)
      rafRef.current = requestAnimationFrame(raf)
    }
    rafRef.current = requestAnimationFrame(raf)

    setLenis(instance)

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      instance.destroy()
      setLenis(null)
    }
  }, [])

  return (
    <SmoothScrollContext.Provider value={lenis}>
      {children}
    </SmoothScrollContext.Provider>
  )
}
