'use client'

import { useState, useRef, useCallback, useEffect } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'

export default function TransformationSlider() {
  // Start at 100 = full before image visible
  const [pos, setPos] = useState(100)
  const containerRef = useRef<HTMLDivElement>(null)
  const dragging = useRef(false)
  const animStarted = useRef(false)

  // Auto-animate from 100 → 55 on mount to show the comparison
  useEffect(() => {
    const t = setTimeout(() => {
      if (animStarted.current) return
      animStarted.current = true
      const startVal = 100
      const endVal = 55
      const duration = 1800
      const startTime = performance.now()

      const tick = (now: number) => {
        if (dragging.current) return // user took over, stop
        const elapsed = now - startTime
        const progress = Math.min(elapsed / duration, 1)
        const eased = 1 - Math.pow(1 - progress, 3)
        const current = startVal + (endVal - startVal) * eased
        setPos(current)
        if (progress < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    }, 900)
    return () => clearTimeout(t)
  }, [])

  const update = useCallback((clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect()
    if (!rect) return
    const newPos = Math.max(10, Math.min(90, ((clientX - rect.left) / rect.width) * 100))
    setPos(newPos)
  }, [])

  useEffect(() => {
    const up = () => { dragging.current = false }
    window.addEventListener('mouseup', up)
    window.addEventListener('touchend', up)
    return () => { window.removeEventListener('mouseup', up); window.removeEventListener('touchend', up) }
  }, [])

  return (
    <section id="slider" className="py-24 bg-[#181818] relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{ backgroundImage: 'radial-gradient(circle, #F07D2B 1px, transparent 1px)', backgroundSize: '40px 40px' }}
      />

      <div className="max-w-5xl mx-auto px-5 sm:px-8 relative z-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <p className="text-brand-orange font-body text-xs tracking-[0.3em] uppercase mb-3">Real Results</p>
          <h2 className="font-display text-[clamp(40px,7vw,72px)] text-brand-cream leading-none mb-3">
            YOUR TRANSFORMATION
            <br />
            <span className="text-gradient">STARTS HERE</span>
          </h2>
          <p className="text-brand-gray-light text-base max-w-md mx-auto">
            Drag the slider to reveal the transformation
          </p>
        </motion.div>

        {/* Slider container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
          ref={containerRef}
          className="relative rounded-2xl overflow-hidden cursor-ew-resize select-none border border-white/8"
          style={{ height: 'clamp(420px, 60vw, 620px)' }}
          onMouseMove={(e) => dragging.current && update(e.clientX)}
          onTouchMove={(e) => { dragging.current = true; update(e.touches[0].clientX) }}
        >
          {/* ── LAYER 1: AFTER (muscular) — always behind, full width ── */}
          <div className="absolute inset-0 bg-white">
            <div className="absolute inset-0 flex items-center justify-center">
              <Image
                src="/images/og-transformationafter.png"
                alt="After the Aesthetics Blueprint"
                fill
                className="object-contain object-center"
                draggable={false}
                priority
              />
            </div>
          </div>

          {/* ── LAYER 2: BEFORE (skinny) — on top, clipped to LEFT portion ── */}
          <div
            className="absolute inset-0 z-10 bg-white"
            style={{ clipPath: `polygon(0 0, ${pos}% 0, ${pos}% 100%, 0 100%)` }}
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <Image
                src="/images/og-transformationbefore.png"
                alt="Before the Aesthetics Blueprint"
                fill
                className="object-contain object-center"
                draggable={false}
                priority
              />
            </div>
          </div>

          {/* ── LABELS — always visible, fixed in container ── */}
          <div className="absolute top-5 left-5 z-20 pointer-events-none">
            <span className="inline-block bg-black/55 backdrop-blur-sm text-white font-bold text-[10px] tracking-[0.2em] uppercase px-3 py-1.5 rounded-full border border-white/20">
              BEFORE
            </span>
          </div>
          <div className="absolute top-5 right-5 z-20 pointer-events-none">
            <span className="inline-block bg-brand-orange text-white font-bold text-[10px] tracking-[0.2em] uppercase px-3 py-1.5 rounded-full">
              AFTER THE AESTHETICS BLUEPRINT
            </span>
          </div>

          {/* ── DIVIDER LINE ── */}
          <div
            className="absolute top-0 bottom-0 w-[2px] bg-brand-orange z-20 pointer-events-none"
            style={{ left: `${pos}%` }}
          />

          {/* ── ARROW HANDLE — centered on divider ── */}
          <div
            className="absolute z-30 w-12 h-12 rounded-full bg-white border-[2.5px] border-brand-orange shadow-xl flex items-center justify-center cursor-ew-resize select-none"
            style={{ left: `${pos}%`, top: '50%', transform: 'translate(-50%, -50%)' }}
            onMouseDown={() => { dragging.current = true }}
            onTouchStart={() => { dragging.current = true }}
          >
            <svg width="26" height="14" viewBox="0 0 26 14" fill="none">
              <path d="M5 4L2 7L5 10M2 7H24M21 4L24 7L21 10" stroke="#F07D2B" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>

          {/* Drag hint — fades out */}
          <motion.div
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            transition={{ delay: 3.5, duration: 1 }}
            className="absolute bottom-6 left-1/2 -translate-x-1/2 z-40 pointer-events-none"
          >
            <div className="bg-black/70 backdrop-blur-sm rounded-full px-4 py-2 flex items-center gap-2 border border-brand-orange/30">
              <svg width="20" height="14" viewBox="0 0 20 14" fill="none">
                <path d="M6 2L2 7L6 12" stroke="#F07D2B" strokeWidth="2" strokeLinecap="round" />
                <path d="M14 2L18 7L14 12" stroke="#F07D2B" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <span className="text-brand-cream text-xs font-medium tracking-widest uppercase">Drag</span>
            </div>
          </motion.div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="flex flex-col items-center mt-12 gap-3"
        >
          <motion.a
            href="/#products"
            whileHover={{ scale: 1.06, boxShadow: '0 0 55px rgba(240,125,43,0.6)' }}
            whileTap={{ scale: 0.96 }}
            className="inline-block bg-brand-orange text-white font-display text-[clamp(20px,3.5vw,30px)] px-12 py-5 rounded-2xl tracking-widest cursor-pointer"
          >
            I WANT THIS TO BE ME →
          </motion.a>
          <p className="text-brand-gray-light text-sm">Join hundreds already transforming</p>
        </motion.div>
      </div>
    </section>
  )
}
