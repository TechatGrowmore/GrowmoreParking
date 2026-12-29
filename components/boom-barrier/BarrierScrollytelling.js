'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import SafeImage from '@/components/SafeImage'
import { FRAMES, PLATE } from './journeyFrames'

// Gate-log rows; each appears once the journey reaches its frame.
const LOG = [
  { frame: 'approach', time: '09:41:52', text: 'Vehicle detected · Entry Gate 1' },
  { frame: 'scan', time: '09:41:53', text: `ANPR read · ${PLATE} · 99.2%` },
  { frame: 'verified', time: '09:41:53', text: 'Verified · Registered (Employee)', ok: true },
  { frame: 'open', time: '09:41:54', text: 'Barrier opened · Entry logged', ok: true },
  { frame: 'parked', time: '—', text: 'Parked · Basement B1 · on site' },
  { frame: 'exit-scan', time: '16:00:07', text: `Exit Gate 2 · ${PLATE} matched`, ok: true },
  { frame: 'exit', time: '16:00:09', text: 'Exit logged · Duration 6 h 18 m', ok: true },
]

const clamp01 = (v) => Math.max(0, Math.min(1, v))

// `available` lists the frame keys whose photos exist; steps without a photo are skipped.
export default function BarrierScrollytelling({ available }) {
  const frames = useMemo(
    () => (available ? FRAMES.filter((f) => available.includes(f.key)) : FRAMES),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [available?.join(',')]
  )
  const trackRef = useRef(null)
  const stickyRef = useRef(null)
  const slideRefs = useRef([])
  const imgRefs = useRef([])
  const progressBarRef = useRef(null)
  const activeRef = useRef(0)
  const [active, setActive] = useState(0)

  const applyProgress = useCallback((p) => {
    if (progressBarRef.current) progressBarRef.current.style.transform = `scaleX(${p})`

    const total = frames.length
    const scaled = p * (total - 1)
    for (let i = 0; i < total; i++) {
      const slide = slideRefs.current[i]
      const img = imgRefs.current[i]
      if (!slide || !img) continue
      const dist = Math.abs(scaled - i)
      const opacity = clamp01(1.32 - dist * 1.42)
      slide.style.opacity = opacity.toFixed(3)
      slide.style.zIndex = dist < 0.5 ? '3' : opacity > 0 ? '2' : '1'
      const local = clamp01(scaled - (i - 0.5))
      const scale = 1.08 - 0.07 * local
      const tx = (i % 2 ? 0.8 : -0.8) * (1 - 2 * local)
      img.style.transform = `scale(${scale.toFixed(4)}) translate3d(${tx.toFixed(2)}%, 0, 0)`
    }

    const next = Math.min(total - 1, Math.max(0, Math.round(scaled)))
    if (next !== activeRef.current) {
      activeRef.current = next
      setActive(next)
    }
  }, [frames])

  useEffect(() => {
    let raf = null
    const update = () => {
      const track = trackRef.current
      const sticky = stickyRef.current
      if (!track || !sticky) return
      const vh = sticky.offsetHeight || window.innerHeight
      const scrollable = Math.max(1, track.offsetHeight - vh)
      applyProgress(clamp01(-track.getBoundingClientRect().top / scrollable))
    }
    const schedule = () => {
      if (raf !== null) return
      raf = requestAnimationFrame(() => {
        raf = null
        update()
      })
    }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule, { passive: true })
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      if (raf !== null) cancelAnimationFrame(raf)
    }
  }, [applyProgress])

  const frame = frames[active]
  const visibleLog = LOG.filter((r) => {
    const idx = frames.findIndex((f) => f.key === r.frame)
    return idx !== -1 && idx <= active
  })

  return (
    <section
      id="barrier-journey"
      ref={trackRef}
      className="relative bg-obsidian-950 text-white"
      style={{ height: `${Math.max(3, frames.length) * 70}vh` }}
      aria-label="How a vehicle passes through a Growmore boom barrier, from entry to exit"
    >
      <div ref={stickyRef} className="sticky top-0 h-screen h-[100dvh] w-full overflow-hidden">
        {/* Cross-dissolving frames */}
        <div className="absolute inset-0">
          {frames.map((f, idx) => (
            <div
              key={f.key}
              ref={(el) => {
                slideRefs.current[idx] = el
              }}
              className="absolute inset-0 overflow-hidden will-change-[opacity] bg-[radial-gradient(ellipse_at_60%_40%,#0f3a22_0%,#04210f_55%,#0b0f0d_100%)]"
              style={{ opacity: idx === 0 ? 1 : 0, zIndex: idx === 0 ? 3 : 1 }}
            >
              <div
                ref={(el) => {
                  imgRefs.current[idx] = el
                }}
                className="absolute inset-[-3%] w-[106%] h-[106%] will-change-transform"
                style={{ transform: 'scale(1.08)' }}
              >
                <SafeImage
                  src={f.image}
                  alt={f.alt}
                  fill
                  sizes="100vw"
                  priority={idx < 2}
                  style={{ '--obj-d': f.objectPosition, '--obj-m': f.mobilePosition }}
                  className="object-cover [object-position:var(--obj-m)] lg:[object-position:var(--obj-d)]"
                />
              </div>
            </div>
          ))}

          {/* Contrast scrims */}
          <div
            className="absolute inset-0 z-10 pointer-events-none"
            style={{
              background:
                'linear-gradient(180deg, rgba(11,15,13,0.45) 0%, rgba(11,15,13,0.02) 26%, rgba(11,15,13,0.18) 56%, rgba(11,15,13,0.92) 100%)',
            }}
          />
          <div
            className="hidden lg:block absolute inset-0 z-10 pointer-events-none"
            style={{
              background:
                'linear-gradient(90deg, rgba(11,15,13,0.72) 0%, rgba(11,15,13,0.18) 46%, rgba(11,15,13,0) 100%)',
            }}
          />
        </div>

        {/* Scroll progress line */}
        <div className="absolute top-0 left-0 right-0 h-[3px] bg-white/10 z-30">
          <div
            ref={progressBarRef}
            className="h-full bg-primary-500 origin-left will-change-transform"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>

        {/* Foreground */}
        <div className="relative z-20 h-full container-custom flex flex-col justify-end pt-[98px] sm:pt-[104px] lg:pt-28 pb-[92px] lg:pb-10">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 lg:gap-10">
            {/* Headline */}
            <div className="w-full lg:max-w-lg order-2 lg:order-1">
              <div key={frame.key} className="story-text-reveal">
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary-400">
                  {frame.step}
                </span>
                <h2 className="mt-1.5 font-display text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold tracking-[-0.025em] text-white leading-[1.08]">
                  {frame.title}
                </h2>
                <p className="mt-1.5 sm:mt-2.5 text-sm sm:text-base xl:text-lg text-gray-200/90 leading-snug">
                  {frame.line}
                </p>
              </div>
            </div>

            {/* Live gate log */}
            <div
              className="order-1 lg:order-2 w-full sm:w-[340px] lg:w-[360px] sm:self-end shrink-0 rounded-2xl border border-white/15 bg-obsidian-950/75 p-3 sm:p-4 backdrop-blur-xl shadow-2xl shadow-black/50"
              aria-live="polite"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] text-white/80">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-primary-400" />
                  </span>
                  Gate log · Live
                </span>
                <span className="rounded-md bg-white/10 px-2 py-0.5 font-mono text-[10px] sm:text-[11px] font-semibold tracking-wider text-white">
                  {PLATE}
                </span>
              </div>
              <ul className="mt-2.5 space-y-1.5">
                {visibleLog.map((row, i) => (
                  <li
                    key={row.text}
                    className={`story-text-reveal items-start gap-2.5 font-mono text-[11px] sm:text-xs leading-snug ${
                      // On phones show only the two most recent rows to keep the photo visible.
                      i < visibleLog.length - 2 ? 'hidden sm:flex' : 'flex'
                    } ${i === visibleLog.length - 1 ? 'text-white' : 'text-white/55'}`}
                  >
                    <span className="shrink-0 text-white/45">{row.time}</span>
                    <span className={row.ok && i === visibleLog.length - 1 ? 'text-primary-300' : ''}>
                      {row.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
