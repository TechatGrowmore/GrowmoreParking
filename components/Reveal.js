'use client'

import { useEffect, useRef } from 'react'

/*
 * Fades content up as it scrolls into view. Server HTML stays fully visible,
 * and only elements that start below the fold are hidden first, so there is no flash.
 */
export default function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return
    el.classList.add('reveal-hidden')
    el.style.transitionDelay = `${delay}ms`
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        el.classList.remove('reveal-hidden')
        io.disconnect()
      }
    }, { rootMargin: '0px 0px -8% 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [delay])

  return (
    <Tag ref={ref} className={`reveal ${className}`} {...rest}>
      {children}
    </Tag>
  )
}
