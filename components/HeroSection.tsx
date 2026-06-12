'use client'

import { useRef, useEffect, useState } from 'react'
import { motion, useScroll, useTransform, useMotionValue, useSpring, useInView, animate } from 'framer-motion'
import Image from 'next/image'

/* Animated counter that ticks up when scrolled into view */
function Counter({ to, suffix = '', label }: { to: number | string; suffix?: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const [val, setVal] = useState(0)
  const isNumeric = typeof to === 'number'

  useEffect(() => {
    if (!inView || !isNumeric) return
    const controls = animate(0, to as number, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setVal(Math.round(v)),
    })
    return () => controls.stop()
  }, [inView, to, isNumeric])

  return (
    <div ref={ref} className="text-center lg:text-left">
      <div className="font-display text-4xl sm:text-5xl text-brand-orange leading-none">
        {isNumeric ? val : to}
        {suffix}
      </div>
      <div className="text-brand-gray-mid text-[10px] sm:text-xs tracking-[0.2em] uppercase mt-1">{label}</div>
    </div>
  )
}

/* Word-by-word staggered headline reveal */
function StaggerLine({ text, className, delay = 0, outline = false }: { text: string; className?: string; delay?: number; outline?: boolean }) {
  return (
    <span className={`inline-block overflow-hidden ${className ?? ''}`}>
      <motion.span
        initial={{ y: '110%' }}
        animate={{ y: 0 }}
        transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
        className={`inline-block ${outline ? 'text-stroke' : ''}`}
      >
        {text}
      </motion.span>
    </span>
  )
}

const TICKER_ITEMS = ['NO FLUFF', 'NO GIMMICKS', 'PROVEN BLUEPRINT', 'TWO PATHS', 'ONE GOAL', 'BUILT DIFFERENT']

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], [0, 120])
  const textY = useTransform(scrollYProgress, [0, 1], [0, -60])
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  /* subtle parallax on pointer (desktop) */
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(useTransform(mx, [-500, 500], [-12, 12]), { stiffness: 60, damping: 20 })
  const sy = useSpring(useTransform(my, [-400, 400], [-8, 8]), { stiffness: 60, damping: 20 })

  useEffect(() => {
    const move = (e: MouseEvent) => {
      mx.set(e.clientX - window.innerWidth / 2)
      my.set(e.clientY - window.innerHeight / 2)
    }
    window.addEventListener('mousemove', move, { passive: true })
    return () => window.removeEventListener('mousemove', move)
  }, [mx, my])

  return (
    <section ref={sectionRef} className="relative bg-brand-cream overflow-hidden">
      {/* drifting blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="blob absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full bg-brand-orange/10 blur-[90px]" />
        <div className="blob-slow blob absolute top-1/2 -left-32 w-[380px] h-[380px] rounded-full bg-brand-orange/8 blur-[100px]" />
      </div>
      {/* grain */}
      <div className="absolute inset-0 grain opacity-[0.04] pointer-events-none" />

      <motion.div style={{ opacity: fade }} className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pt-10 sm:pt-16 pb-0 flex flex-col lg:flex-row items-center gap-6 lg:gap-12">

        {/* ── Copy ── */}
        <motion.div style={{ y: textY }} className="flex-1 text-center lg:text-left w-full">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="inline-flex items-center gap-2 bg-brand-dark text-brand-cream text-[10px] sm:text-xs font-bold tracking-[0.25em] uppercase px-4 py-2 rounded-full mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-brand-orange animate-pulse" />
            The Official Training System
          </motion.div>

          <h1 className="font-display leading-[0.85] mb-5 text-brand-dark" style={{ fontSize: 'clamp(64px, 15vw, 150px)' }}>
            <StaggerLine text="THE" delay={0.25} />{' '}
            <StaggerLine text="AESTHETICS" delay={0.35} className="text-gradient" />
            <br />
            <StaggerLine text="BLUEPRINT" delay={0.5} outline />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="font-display text-[clamp(18px,4vw,30px)] text-brand-gray-mid tracking-[0.3em] mb-5"
          >
            BY ORANGE GUY
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.82 }}
            className="text-brand-gray-mid text-base sm:text-lg max-w-md mx-auto lg:mx-0 mb-8 leading-relaxed"
          >
            Two proven paths. One goal — a physique that turns heads.
            Bodyweight or barbell. Either way, we have the blueprint.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.95 }}
            className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start mb-10"
          >
            <motion.a
              href="/#products"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="btn-shine inline-block bg-brand-orange text-white font-display text-xl sm:text-2xl px-8 py-4 rounded-2xl tracking-widest cursor-pointer orange-glow-sm text-center"
            >
              START YOUR TRANSFORMATION →
            </motion.a>
            <motion.a
              href="/#slider"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-block border-2 border-brand-dark text-brand-dark font-display text-xl sm:text-2xl px-8 py-4 rounded-2xl tracking-widest hover:bg-brand-dark hover:text-brand-cream transition-colors cursor-pointer text-center"
            >
              SEE RESULTS
            </motion.a>
          </motion.div>

          {/* Stats with live counters */}
          <div className="flex gap-8 sm:gap-12 justify-center lg:justify-start">
            <Counter to={5} suffix="+" label="Years Training" />
            <Counter to={2} label="Programs" />
            <Counter to="∞" label="Transformations" />
          </div>
        </motion.div>

        {/* ── OG image ── */}
        <motion.div style={{ y: imgY, x: sx }} className="flex-shrink-0 relative mt-2 lg:mt-0">
          {/* glow halo */}
          <motion.div
            animate={{ scale: [1, 1.12, 1], opacity: [0.35, 0.6, 0.35] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-8 rounded-full bg-brand-orange/20 blur-[70px] pointer-events-none"
          />
          {/* giant outline word behind */}
          <div className="absolute inset-x-0 top-6 flex justify-center pointer-events-none select-none" aria-hidden>
            <span className="font-display text-stroke-orange opacity-30 leading-none" style={{ fontSize: 'clamp(80px,18vw,160px)' }}>OG</span>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
              style={{ y: sy }}
              className="relative"
            >
              <Image
                src="/images/og-flexing.png"
                alt="Orange Guy"
                width={440}
                height={670}
                priority
                className="w-[280px] sm:w-[360px] lg:w-[440px] h-auto"
                style={{ filter: 'drop-shadow(0 24px 60px rgba(240,125,43,0.4))' }}
              />
              <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-brand-cream to-transparent pointer-events-none" />
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* ── Marquee ticker ── */}
      <div className="relative z-10 bg-brand-dark py-3.5 sm:py-4 -rotate-1 scale-[1.02] mt-2">
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex items-center flex-shrink-0" aria-hidden={copy === 1}>
              {TICKER_ITEMS.concat(TICKER_ITEMS).map((item, i) => (
                <span key={`${copy}-${i}`} className="flex items-center">
                  <span className={`font-display text-xl sm:text-2xl tracking-[0.2em] px-5 ${i % 2 === 0 ? 'text-brand-cream' : 'text-brand-orange'}`}>
                    {item}
                  </span>
                  <span className="text-brand-orange text-lg">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
