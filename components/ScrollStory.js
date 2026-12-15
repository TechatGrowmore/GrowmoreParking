'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const TEAM_PHOTO = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-12-02%20at%2013.05.26-d8WJL5UF2ArcHJFEVOs03LTL0hZsGJ.jpeg'

const STORY_BEATS = [
  { title: 'Arrive in style.', detail: 'A considered welcome, from the very first moment.' },
  { title: "We're already waiting.", detail: 'Our uniformed team is ready before you reach the door.' },
  { title: 'Hand it over. Walk in.', detail: 'A simple, secure handover. Your evening is yours.' },
  { title: 'We take it from here.', detail: 'Every vehicle is handled with care by a trained valet.' },
  { title: 'Parked safe. Ready when you are.', detail: 'Professional valet parking, with the details taken care of.' },
]

export default function ScrollStory() {
  const sectionRef = useRef(null)
  const stageRef = useRef(null)
  const imageRef = useRef(null)
  const progressRef = useRef(null)
  const [posterSrc, setPosterSrc] = useState(TEAM_PHOTO)
  const [activeBeat, setActiveBeat] = useState(0)

  useEffect(() => {
    const section = sectionRef.current
    const stage = stageRef.current
    const image = imageRef.current
    if (!section || !stage || !image) return undefined

    let animationContext

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const setupMotion = () => {
      animationContext?.revert()
      if (motionQuery.matches) {
        section.classList.add('scroll-story--reduced')
        setActiveBeat(0)
        return
      }

      section.classList.remove('scroll-story--reduced')
      gsap.registerPlugin(ScrollTrigger)
      animationContext = gsap.context(() => {
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.5,
            onUpdate: (self) => {
              const index = Math.min(STORY_BEATS.length - 1, Math.floor(self.progress * STORY_BEATS.length))
              setActiveBeat((current) => (current === index ? current : index))
              if (progressRef.current) progressRef.current.style.transform = `scaleY(${self.progress})`
            },
          },
        })

        timeline.fromTo(image, { scale: 1.04, xPercent: 0 }, { scale: 1.2, xPercent: -1.5, ease: 'none', duration: STORY_BEATS.length }, 0)
      }, section)
    }

    setupMotion()
    motionQuery.addEventListener('change', setupMotion)

    return () => {
      motionQuery.removeEventListener('change', setupMotion)
      animationContext?.revert()
    }
  }, [])

  return (
    <section ref={sectionRef} className="scroll-story" aria-label="The Grow More Parking valet experience">
      <div ref={stageRef} className="scroll-story__stage">
        <img
          ref={imageRef}
          className="scroll-story__image"
          src={posterSrc}
          alt="Grow More Parking valet team in formal black suits and white gloves"
          onError={() => {
            if (posterSrc !== '/Valet/5.webp') setPosterSrc('/Valet/5.webp')
          }}
          fetchPriority="high"
          decoding="async"
        />
        <div className="scroll-story__shade" aria-hidden="true" />
        <div className="scroll-story__grain" aria-hidden="true" />


        <div className="scroll-story__topline" aria-hidden="true">
          <span className="scroll-story__wordmark">GROW MORE <b>PARKING</b></span>
          <span className="scroll-story__topline-note">A better arrival starts here</span>
        </div>

        <div className="scroll-story__copy" aria-live="polite" aria-atomic="true">
          {STORY_BEATS.map((beat, index) => (
            <div
              className={`scroll-story__beat${index === activeBeat ? ' is-active' : ''}`}
              key={beat.title}
              aria-hidden={activeBeat !== index}
            >
              {index === 0 ? <h1>{beat.title}</h1> : <h2>{beat.title}</h2>}
              <p>{beat.detail}</p>
              {index === STORY_BEATS.length - 1 && (
                <Link className="scroll-story__cta" href="/contact">
                  Book valet service <span aria-hidden="true">↗</span>
                </Link>
              )}
            </div>
          ))}
        </div>

        <nav className="scroll-story__progress" aria-label="Valet experience chapters">
          <div className="scroll-story__progress-line" aria-hidden="true"><span ref={progressRef} /></div>
          <ol>
            {STORY_BEATS.map((beat, index) => (
              <li key={beat.title}>
                <span
                  className={index === activeBeat ? 'is-active' : ''}
                  aria-label={`Chapter ${index + 1}: ${beat.title}`}
                  aria-current={index === activeBeat ? 'step' : undefined}
                >
                  {String(index + 1).padStart(2, '0')}
                </span>
              </li>
            ))}
          </ol>
        </nav>

        <div className="scroll-story__scroll-cue" aria-hidden="true">SCROLL TO EXPERIENCE <span>↓</span></div>
        <div className="scroll-story__edge" aria-hidden="true" />
      </div>
      <div id="valet-story-content" className="scroll-story__handoff" aria-hidden="true" />
    </section>
  )
}
