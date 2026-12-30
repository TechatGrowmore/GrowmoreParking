'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
// import ValetRoute3D from './ValetRoute3D' // 3D route card is hidden for now
import { useLenis } from './SmoothScrollProvider'

const CHAPTERS = [
  {
    id: '01',
    label: 'Arrival',
    title: 'Arrival at the entrance.',
    line: 'The car pulls into a marked drop-off lane at the valet desk.',
  },
  {
    id: '02',
    label: 'Welcome',
    title: 'Greeted at the car.',
    line: 'A uniformed valet opens the door and welcomes the guest.',
  },
  {
    id: '03',
    label: 'Handover',
    title: 'Keys checked in digitally.',
    line: 'The key is logged and a QR ticket is issued to the guest.',
  },
  {
    id: '04',
    label: 'Drive Down',
    title: 'Driven to the basement.',
    line: 'A trained valet drives through the barrier and down the ramp.',
  },
  {
    id: '05',
    label: 'Parked',
    title: 'Parked in Bay B2-14.',
    line: 'The bay is recorded and the car is ready on request.',
  },
]

// Sequential frames in real-world order. Each chapter owns one or more frames.
// objectPosition is used on desktop; mobilePosition keeps the action in view
// on narrow portrait screens, where only ~25-45% of the image width is visible.
const FRAMES = [
  {
    key: '01a',
    chapterIdx: 0,
    badge: 'Approach',
    image: '/valet-journey/01-arrival.webp',
    alt: 'Dark grey sedan arriving beneath an office building entrance canopy as a uniformed valet walks out to meet it',
    objectPosition: '56% 52%',
    mobilePosition: '57% 50%',
    fromScale: 1.09,
    toScale: 1.02,
    fromX: -1.4,
    toX: 0.4,
  },
  {
    key: '01b',
    chapterIdx: 0,
    badge: 'Stop at Valet Desk',
    image: '/valet-journey/01b-curb-stop.webp',
    alt: 'Sedan stopped beside the valet desk as a uniformed valet attendant reaches for the door',
    objectPosition: '60% 48%',
    mobilePosition: '68% 50%',
    fromScale: 1.06,
    toScale: 1.0,
    fromX: 0.8,
    toX: -0.4,
  },
  {
    key: '02a',
    chapterIdx: 1,
    badge: 'Door Opened',
    image: '/valet-journey/02-reception.webp',
    alt: 'Uniformed valet attendant greeting a guest who has just stepped out of the driver’s seat at the entrance',
    objectPosition: '58% 38%',
    mobilePosition: '50% 50%',
    fromScale: 1.07,
    toScale: 1.01,
    fromX: -0.8,
    toX: 0.6,
  },
  {
    key: '03a',
    chapterIdx: 2,
    badge: 'QR Key Handover',
    image: '/valet-journey/03-handover.webp',
    alt: 'Guest handing the car key to a uniformed valet attendant holding a smartphone with a QR parking ticket',
    objectPosition: '52% 35%',
    mobilePosition: '54% 50%',
    fromScale: 1.08,
    toScale: 1.01,
    fromX: -0.7,
    toX: 0.6,
  },
  {
    key: '04a',
    chapterIdx: 3,
    badge: 'Valet Takes the Wheel',
    image: '/valet-journey/03b-cockpit.webp',
    alt: 'Uniformed valet driving the right-hand-drive car from the entrance toward the basement ramp',
    objectPosition: '52% 45%',
    mobilePosition: '62% 50%',
    fromScale: 1.07,
    toScale: 1.0,
    fromX: 0.6,
    toX: -0.6,
  },
  {
    key: '04b',
    chapterIdx: 3,
    badge: 'Basement Ramp',
    image: '/valet-journey/04-navigation.webp',
    alt: 'Valet driving the sedan along the basement ramp past a raised boom barrier',
    objectPosition: '56% 45%',
    mobilePosition: '62% 50%',
    fromScale: 1.08,
    toScale: 1.01,
    fromX: 1.0,
    toX: -0.6,
  },
  {
    key: '05a',
    chapterIdx: 4,
    badge: 'Into the Bay',
    image: '/valet-journey/05a-reversing.webp',
    // Source render was left-hand drive; mirrored so the valet sits on the right, as in India.
    flip: true,
    alt: 'Valet manoeuvring the sedan into a marked bay on basement level B2',
    objectPosition: '50% 48%',
    mobilePosition: '43% 50%', // source-image coordinates (applied before the mirror)
    fromScale: 1.07,
    toScale: 1.0,
    fromX: -0.8,
    toX: 0.4,
  },
  {
    key: '05b',
    chapterIdx: 4,
    badge: 'Parked & Logged',
    image: '/valet-journey/05-parked.webp',
    alt: 'Sedan parked in a marked basement bay while the valet records the bay number on a smartphone',
    objectPosition: '48% 42%',
    mobilePosition: '48% 50%',
    fromScale: 1.05,
    toScale: 1.0,
    fromX: 0,
    toX: 0,
  },
]

// First frame index for each chapter, used by the step tabs.
const CHAPTER_START = CHAPTERS.map((_, ci) =>
  FRAMES.findIndex((f) => f.chapterIdx === ci)
)

const RING_CIRCUMFERENCE = 2 * Math.PI * 16 // r=16 SVG circle
const clamp01 = (v) => Math.max(0, Math.min(1, v))

export default function ValetScrollytelling() {
  const trackRef = useRef(null)
  const stickyRef = useRef(null)
  const slideRefs = useRef([])
  const imgRefs = useRef([])
  const progressBarRef = useRef(null)
  const ringRef = useRef(null)
  const progressRef = useRef(0)
  const activeChapterRef = useRef(0)
  const activeFrameRef = useRef(0)
  const [activeChapter, setActiveChapter] = useState(0)
  const [activeFrame, setActiveFrame] = useState(0)
  const lenis = useLenis()

  const applyProgress = useCallback((p) => {
    progressRef.current = p

    if (progressBarRef.current) {
      progressBarRef.current.style.transform = `scaleX(${p})`
    }

    if (ringRef.current) {
      ringRef.current.style.strokeDashoffset = `${RING_CIRCUMFERENCE * (1 - p)}`
    }

    const totalFrames = FRAMES.length
    const scaled = p * (totalFrames - 1) // 0 .. N-1 across all frames

    for (let i = 0; i < totalFrames; i++) {
      const slideEl = slideRefs.current[i]
      const imgEl = imgRefs.current[i]
      if (!slideEl || !imgEl) continue

      const dist = Math.abs(scaled - i)
      const opacity = clamp01(1.32 - dist * 1.42)
      slideEl.style.opacity = opacity.toFixed(3)
      slideEl.style.zIndex = dist < 0.5 ? '3' : opacity > 0 ? '2' : '1'

      const local = clamp01((scaled - (i - 0.5)) / 1.0)
      const f = FRAMES[i]
      const scale = f.fromScale + (f.toScale - f.fromScale) * local
      const tx = f.fromX + (f.toX - f.fromX) * local
      imgEl.style.transform = `scale(${scale.toFixed(4)}) translate3d(${tx.toFixed(2)}%, 0, 0)`
    }

    const nextFrameIdx = Math.min(totalFrames - 1, Math.max(0, Math.round(scaled)))
    if (nextFrameIdx !== activeFrameRef.current) {
      activeFrameRef.current = nextFrameIdx
      setActiveFrame(nextFrameIdx)
    }

    const nextChapterIdx = FRAMES[nextFrameIdx].chapterIdx
    if (nextChapterIdx !== activeChapterRef.current) {
      activeChapterRef.current = nextChapterIdx
      setActiveChapter(nextChapterIdx)
    }
  }, [])

  useEffect(() => {
    let rafId = null

    const updateFromScroll = () => {
      const track = trackRef.current
      const sticky = stickyRef.current
      if (!track || !sticky) return

      const viewportH = sticky.offsetHeight || window.innerHeight
      const scrollable = Math.max(1, track.offsetHeight - viewportH)
      const rect = track.getBoundingClientRect()
      const p = clamp01(-rect.top / scrollable)
      applyProgress(p)
    }

    const scheduleUpdate = () => {
      if (rafId !== null) return
      rafId = requestAnimationFrame(() => {
        rafId = null
        updateFromScroll()
      })
    }

    updateFromScroll()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate, { passive: true })
    window.addEventListener('orientationchange', scheduleUpdate, { passive: true })
    window.addEventListener('touchmove', scheduleUpdate, { passive: true })

    return () => {
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      window.removeEventListener('orientationchange', scheduleUpdate)
      window.removeEventListener('touchmove', scheduleUpdate)
      if (rafId !== null) cancelAnimationFrame(rafId)
    }
  }, [applyProgress])

  const jumpToChapter = (chapterIndex) => {
    const targetFrame = CHAPTER_START[chapterIndex]
    const frac = targetFrame / (FRAMES.length - 1)
    activeChapterRef.current = chapterIndex
    setActiveChapter(chapterIndex)

    activeFrameRef.current = targetFrame
    setActiveFrame(targetFrame)
    applyProgress(frac)

    const track = trackRef.current
    const sticky = stickyRef.current
    if (!track || !sticky) return

    const viewportH = sticky.offsetHeight || window.innerHeight
    const rect = track.getBoundingClientRect()
    const trackTop = window.scrollY + rect.top
    const scrollable = Math.max(0, track.offsetHeight - viewportH)
    const targetY = Math.round(trackTop + frac * scrollable)

    if (lenis) {
      lenis.scrollTo(targetY, { duration: 1.05, lock: false })
    } else {
      window.scrollTo({ top: targetY, behavior: 'smooth' })
    }
  }

  const chapter = CHAPTERS[activeChapter]
  const currentFrame = FRAMES[activeFrame]

  return (
    <section
      id="valet-journey"
      ref={trackRef}
      className="relative h-[480vh] lg:h-[560vh] bg-obsidian-950 text-white"
      aria-label="Corporate valet parking procedure"
    >
      <div
        ref={stickyRef}
        className="sticky top-0 h-screen h-[100dvh] w-full overflow-hidden"
      >
        {/* Continuous cross-dissolving frames */}
        <div className="absolute inset-0">
          {FRAMES.map((frame, idx) => (
            <div
              key={frame.key}
              ref={(el) => {
                slideRefs.current[idx] = el
              }}
              className="absolute inset-0 overflow-hidden will-change-[opacity]"
              style={{ opacity: idx === 0 ? 1 : 0, zIndex: idx === 0 ? 3 : 1 }}
            >
              <div
                ref={(el) => {
                  imgRefs.current[idx] = el
                }}
                className="absolute inset-[-3%] w-[106%] h-[106%] will-change-transform"
                style={{
                  transform: `scale(${frame.fromScale}) translate3d(${frame.fromX}%, 0, 0)`,
                }}
              >
                <Image
                  src={frame.image}
                  alt={frame.alt}
                  fill
                  sizes="100vw"
                  priority={idx < 3}
                  style={{
                    '--obj-d': frame.objectPosition,
                    '--obj-m': frame.mobilePosition || frame.objectPosition,
                  }}
                  className={`object-cover [object-position:var(--obj-m)] lg:[object-position:var(--obj-d)] ${
                    frame.flip ? '-scale-x-100' : ''
                  }`}
                />
              </div>
            </div>
          ))}

          {/* Balanced Contrast Scrims */}
          <div
            className="absolute inset-0 z-10 pointer-events-none"
            style={{
              background:
                'linear-gradient(180deg, rgba(11,15,13,0.48) 0%, rgba(11,15,13,0.02) 26%, rgba(11,15,13,0.20) 56%, rgba(11,15,13,0.92) 100%)',
            }}
          />
          <div
            className="hidden lg:block absolute inset-0 z-10 pointer-events-none"
            style={{
              background:
                'linear-gradient(90deg, rgba(11,15,13,0.72) 0%, rgba(11,15,13,0.18) 46%, rgba(11,15,13,0.0) 100%)',
            }}
          />
        </div>

        {/* Continuous Emerald Scroll Progress Line */}
        <div className="absolute top-0 left-0 right-0 h-[3px] bg-white/10 z-30">
          <div
            ref={progressBarRef}
            className="h-full bg-primary-500 origin-left will-change-transform"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>

        {/* Foreground Responsive HUD */}
        <div className="relative z-20 h-full container-custom flex flex-col justify-end pt-[98px] sm:pt-[104px] lg:pt-28 pb-[92px] lg:pb-9">
          {/* Hidden: frame badge (e.g. "INTO THE BAY") + "03 / 05" step counter ring
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-primary-400 animate-pulse" />
              <span
                key={currentFrame.key}
                className="story-text-reveal text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-white/85"
              >
                {currentFrame.badge}
              </span>
            </div>

            <div className="flex items-center gap-2.5 rounded-full bg-obsidian-950/60 border border-white/12 pl-3 pr-1.5 py-1 backdrop-blur-md">
              <span className="font-mono text-[11px] sm:text-xs font-semibold tracking-widest text-white">
                {chapter.id}
                <span className="text-white/40"> / 05</span>
              </span>
              <svg
                className="h-7 w-7 -rotate-90"
                viewBox="0 0 38 38"
                aria-hidden="true"
              >
                <circle
                  cx="19"
                  cy="19"
                  r="16"
                  fill="none"
                  stroke="rgba(255,255,255,0.14)"
                  strokeWidth="2.5"
                />
                <circle
                  ref={ringRef}
                  cx="19"
                  cy="19"
                  r="16"
                  fill="none"
                  stroke="#4ade80"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeDasharray={RING_CIRCUMFERENCE}
                  strokeDashoffset={RING_CIRCUMFERENCE}
                />
              </svg>
            </div>
          </div>
          */}

          {/* Bottom Responsive Layout */}
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-3.5 sm:gap-5 lg:gap-10">
            {/* Minimal Masked Headline + Step Tabs */}
            <div className="w-full lg:max-w-lg order-2 lg:order-1">
              <div key={chapter.id} className="story-text-reveal overflow-hidden">
                <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold tracking-[-0.025em] text-white leading-[1.08]">
                  {chapter.title}
                </h2>
                <p className="mt-1.5 sm:mt-2.5 text-sm sm:text-base xl:text-lg text-gray-200/90 leading-snug">
                  {chapter.line}
                </p>
              </div>

              {/* Hidden: clickable step tabs (01 Arrival … 05 Parked)
              <div
                className="mt-3.5 sm:mt-5 lg:mt-7 grid grid-cols-5 lg:inline-flex items-center gap-1 sm:gap-1.5 rounded-xl lg:rounded-full border border-white/15 bg-obsidian-950/70 p-1 sm:p-1.5 backdrop-blur-md"
                role="tablist"
                aria-label="Valet procedure steps"
              >
                {CHAPTERS.map((ch, idx) => {
                  const isActive = idx === activeChapter
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => jumpToChapter(idx)}
                      className={`flex flex-col lg:flex-row items-center justify-center lg:gap-1.5 rounded-lg lg:rounded-full px-1 sm:px-2 lg:px-3.5 py-1.5 sm:py-2 text-center font-semibold transition-all duration-200 cursor-pointer ${
                        isActive
                          ? 'bg-primary-600 text-white shadow-md'
                          : 'text-white/70 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      <span className="font-mono text-[10px] opacity-85 leading-none">
                        {ch.id}
                      </span>
                      <span className="mt-0.5 lg:mt-0 text-[9px] sm:text-[10px] lg:text-xs leading-tight whitespace-nowrap truncate max-w-full">
                        {ch.label}
                      </span>
                    </button>
                  )
                })}
              </div>
              */}
            </div>

            {/* Hidden: 3D route card (3D Route · L1 → B2)
            <div className="hidden sm:block order-1 lg:order-2 w-full sm:w-[290px] lg:w-[300px] xl:w-[330px] sm:self-end shrink-0 rounded-xl lg:rounded-2xl border border-white/15 bg-obsidian-950/72 p-1.5 lg:p-2 backdrop-blur-xl shadow-2xl shadow-black/50">
              <div className="flex items-center justify-between px-1.5 pb-1">
                <span className="text-[9px] lg:text-[10px] font-semibold uppercase tracking-[0.16em] text-white/75">
                  3D Route · L1 → B2
                </span>
                <span className="text-[9px] font-mono text-primary-400">
                  {activeFrame + 1}/{FRAMES.length}
                </span>
              </div>
              <ValetRoute3D
                progressRef={progressRef}
                className="w-full h-[108px] sm:h-[132px] lg:h-[168px] xl:h-[180px] rounded-lg lg:rounded-xl bg-gradient-to-b from-[#131b17] to-[#0b0f0d] border border-white/5"
              />
            </div>
            */}
          </div>
        </div>
      </div>
    </section>
  )
}
