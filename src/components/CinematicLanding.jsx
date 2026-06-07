import { useRef, useLayoutEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { initSmoothScroll } from '../lib/smoothScroll'
import FrameSequence from './FrameSequence'
import Chapter from './Chapter'
import ChapterIndicator from './ChapterIndicator'

// `at` = scroll progress (0–1) where the chapter sits at full opacity, tuned to
// the 240-frame product clip — `at ≈ (targetFrame / 239) * SCRUB_END(0.92)`.
// The narrative tracks the ring as it rotates: sensor-side reveal → thin
// titanium edge → orbiting health metrics → the full wellness-hub hero.
const CHAPTERS = [
  {
    id: 0,
    align: 'left',
    kicker: '01 — Meet Aura',
    title: 'It reads what your body already knows',
    body: 'Slip it on and forget it is there. Aura turns every heartbeat, breath, and hour of sleep into something you can finally see.',
    at: 0.05,
  },
  {
    id: 1,
    align: 'right',
    kicker: '02 — The Form',
    title: 'Titanium, and almost nothing else',
    body: 'A seamless band a few grams light and millimetres thin — engineered to disappear on your hand and last for years on it.',
    at: 0.16,
  },
  {
    id: 2,
    align: 'left',
    kicker: '03 — Inside the Band',
    title: 'A lab wrapped around your finger',
    body: 'Infrared sensors, a skin-temperature probe, and a precision accelerometer sit flush against the artery — the cleanest signal in wearable health.',
    at: 0.28,
  },
  {
    id: 3,
    align: 'right',
    kicker: '04 — Always Measuring',
    title: 'Awake or asleep, it never looks away',
    body: 'Heart rate, HRV, SpO₂, temperature — sampled around the clock and woven into a single, living picture of your day.',
    at: 0.4,
  },
  {
    id: 4,
    align: 'left',
    kicker: '05 — Readiness',
    title: 'Wake up knowing what you have got',
    body: 'Every morning Aura scores how recovered you are — so you can push hard when you are ready and rest before your body forces it.',
    at: 0.52,
  },
  {
    id: 5,
    align: 'right',
    kicker: '06 — Sleep',
    title: 'The most honest sleep tracker you will wear',
    body: 'Stage by stage — light, deep, REM — Aura maps the night and shows you exactly where your rest is won or lost.',
    at: 0.64,
  },
  {
    id: 6,
    align: 'left',
    kicker: '07 — Endurance',
    title: 'Days between charges, not hours',
    body: 'Up to a week on a single charge and minutes to top up. The tracking never stops, so neither do you.',
    at: 0.76,
  },
  {
    id: 7,
    align: 'right',
    kicker: '08 — Your Wellness Hub',
    title: 'Everything, in one calm place',
    body: 'Readiness, sleep, activity, and an assistant that actually listens — gathered into a hub that speaks plainly. Your body speaks; we listen.',
    at: 0.88,
  },
]

export default function CinematicLanding() {
  const rootRef = useRef(null)
  const pinRef = useRef(null)
  const frameRef = useRef(null)
  const progressRef = useRef(0)
  const barRef = useRef(null)

  useLayoutEffect(() => {
    initSmoothScroll()

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: pinRef.current,
        start: 'top top',
        end: '+=12000',
        pin: true,
        scrub: 1,
        onUpdate: (self) => {
          progressRef.current = self.progress
          if (frameRef.current) frameRef.current(self.progress)
          if (barRef.current)
            barRef.current.style.transform = `scaleX(${self.progress})`
        },
      })
    }, rootRef)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={rootRef}>
      {/* Intro */}
      <section className="relative min-h-[100dvh] flex flex-col items-center justify-center overflow-hidden">
        {/* faint poster of the ring hero */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{ backgroundImage: 'url(/frames/f001.jpg)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#08090d]/70 via-[#08090d]/45 to-[#08090d]" />
        <div className="relative flex flex-col items-center">
          <p className="text-[11px] tracking-[0.55em] uppercase text-[#ff9d82]/70 mb-7">
            Aura Ring
          </p>
          <h1 className="font-[Space_Grotesk] text-5xl md:text-8xl font-light tracking-[-0.02em] text-center text-balance max-w-4xl px-6 leading-[1.04]">
            The whole of you, on one finger
          </h1>
          <p className="mt-8 max-w-md text-center text-neutral-300/80 text-sm md:text-base leading-relaxed px-6">
            A titanium smart ring that reads your body around the clock — sleep,
            recovery, heart, and more.
          </p>
          <p className="mt-14 text-[11px] tracking-[0.35em] uppercase text-neutral-400 animate-pulse">
            Scroll to explore
          </p>
        </div>
      </section>

      {/* Pinned cinematic section */}
      <section ref={pinRef} className="h-screen w-full relative overflow-hidden">
        <FrameSequence ref={frameRef} progressRef={progressRef} />

        {/* cinematic vignette for depth + text legibility */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(120% 90% at 50% 45%, transparent 38%, rgba(6,7,11,0.6) 100%)',
          }}
        />

        {/* scroll progress bar */}
        <div className="absolute top-0 left-0 w-full h-[2px] bg-white/5">
          <div
            ref={barRef}
            className="h-full w-full origin-left bg-gradient-to-r from-[#ff6a45]/80 to-[#ffd9c9]/90"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>

        {CHAPTERS.map((c) => (
          <Chapter key={c.id} chapter={c} progressRef={progressRef} />
        ))}
        <ChapterIndicator chapters={CHAPTERS} progressRef={progressRef} />
      </section>

      {/* Outro */}
      <section className="relative min-h-[100dvh] flex flex-col items-center justify-center gap-8 py-32 overflow-hidden">
        <p className="text-[11px] tracking-[0.55em] uppercase text-[#ff9d82]/60">
          Aura Ring
        </p>
        <h2 className="font-[Space_Grotesk] text-4xl md:text-7xl font-light tracking-[-0.02em] text-center text-balance max-w-3xl px-6 leading-[1.08]">
          Wellness you wear, not one you chase
        </h2>
        <p className="text-neutral-300/80 max-w-xl text-center px-6 leading-relaxed">
          No screen to check, no charging every night, no noise — just a quiet
          ring that knows you, and tells you the truth each morning.
        </p>
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
          className="mt-6 inline-flex items-center gap-3 text-[11px] tracking-[0.35em] uppercase text-[#ffb6a1]/90 border border-[#ff6a45]/25 rounded-full px-7 py-3 transition-all duration-300 hover:border-[#ff6a45]/60 hover:text-[#ffd9c9] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff6a45]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#08090d]"
        >
          Watch it again
        </a>
        <p className="mt-10 text-[11px] tracking-[0.3em] uppercase text-neutral-500">
          Aura · Ring Technology
        </p>
      </section>
    </div>
  )
}
