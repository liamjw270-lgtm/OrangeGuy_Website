'use client'

import { useRef, useEffect } from 'react'
import { motion, useMotionValue, useTransform } from 'framer-motion'
import Image from 'next/image'

function Particle({ delay, x, y, size }: { delay: number; x: string; y: string; size: number }) {
  return (
    <motion.div
      className="absolute rounded-full bg-brand-orange/20 pointer-events-none"
      style={{ left: x, top: y, width: size, height: size }}
      animate={{ y: [-20, 20, -20], x: [-10, 10, -10], opacity: [0.1, 0.4, 0.1] }}
      transition={{ duration: 6 + delay, repeat: Infinity, ease: 'easeInOut', delay }}
    />
  )
}

export default function HeroSection() {
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const containerRef = useRef<HTMLDivElement>(null)

  const ogX = useTransform(mouseX, [-600, 600], [-14, 14])
  const ogY = useTransform(mouseY, [-400, 400], [-8, 8])
  const bgX = useTransform(mouseX, [-600, 600], [-6, 6])
  const bgY = useTransform(mouseY, [-400, 400], [-4, 4])

  useEffect(() => {
    const move = (e: MouseEvent) => {
      const rect = containerRef.current?.getBoundingClientRect()
      if (!rect) return
      mouseX.set(e.clientX - rect.left - rect.width / 2)
      mouseY.set(e.clientY - rect.top - rect.height / 2)
    }
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [mouseX, mouseY])

  const particles = [
    { delay: 0, x: '8%', y: '22%', size: 55 },
    { delay: 1.2, x: '84%', y: '14%', size: 38 },
    { delay: 2.1, x: '76%', y: '68%', size: 70 },
    { delay: 0.7, x: '14%', y: '72%', size: 45 },
    { delay: 3, x: '50%', y: '6%', size: 28 },
    { delay: 1.8, x: '91%', y: '44%', size: 42 },
  ]

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-brand-cream"
    >
      {/* Grid bg */}
      <motion.div className="absolute inset-0 pointer-events-none" style={{ x: bgX, y: bgY }}>
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: `linear-gradient(rgba(240,125,43,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(240,125,43,0.8) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />
      </motion.div>

      {particles.map((p, i) => <Particle key={i} {...p} />)}

      {/* Central glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-brand-orange/7 blur-[130px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 flex flex-col lg:flex-row items-center gap-10 pt-24 pb-16">

        {/* Left — copy */}
        <div className="flex-1 text-center lg:text-left">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-brand-orange font-body text-sm tracking-[0.3em] uppercase mb-3"
          >
            The Official Training System
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="font-display text-[clamp(52px,10vw,110px)] leading-none text-brand-dark mb-2"
          >
            THE{' '}
            <span className="text-gradient">AESTHETICS</span>
            <br />
            BLUEPRINT
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="font-display text-[clamp(20px,3.5vw,34px)] text-brand-gray-mid tracking-[0.2em] mb-6"
          >
            BY ORANGE GUY
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65 }}
            className="text-brand-gray-mid text-lg max-w-lg mx-auto lg:mx-0 mb-10 leading-relaxed"
          >
            Two proven paths. One goal — a physique that turns heads.
            Bodyweight or barbell. Either way, we have the blueprint.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
          >
            <motion.a
              href="/#products"
              data-hover
              whileHover={{ scale: 1.06, boxShadow: '0 0 40px rgba(240,125,43,0.55)' }}
              whileTap={{ scale: 0.97 }}
              className="inline-block bg-brand-orange text-white font-display text-2xl px-10 py-4 rounded-2xl tracking-wider cursor-pointer"
            >
              START YOUR TRANSFORMATION
            </motion.a>
            <motion.a
              href="/#slider"
              data-hover
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="inline-block border-2 border-brand-orange/50 text-brand-orange font-display text-2xl px-10 py-4 rounded-2xl tracking-wider hover:border-brand-orange transition-colors cursor-pointer"
            >
              SEE RESULTS
            </motion.a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1 }}
            className="mt-12 flex gap-8 justify-center lg:justify-start"
          >
            {[['5+', 'Years Training'], ['2', 'Programs'], ['∞', 'Transformations']].map(([n, l]) => (
              <div key={l} className="text-center lg:text-left">
                <div className="font-display text-3xl text-brand-orange">{n}</div>
                <div className="text-brand-gray-mid text-xs tracking-wide uppercase">{l}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right — Orange Guy image */}
        <motion.div
          className="flex-shrink-0 relative"
          style={{ x: ogX, y: ogY }}
        >
          {/* Glow halo */}
          <motion.div
            animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute inset-0 rounded-full bg-brand-orange/15 blur-[60px] pointer-events-none"
          />

          {/* Character image with float animation */}
          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
            className="relative"
          >
            {/* Bottom fade so image blends into dark bg */}
            <div className="relative">
              <Image
                src="/images/og-flexing.png"
                alt="Orange Guy"
                width={480}
                height={730}
                priority
                className="drop-shadow-2xl"
                style={{ filter: 'drop-shadow(0 20px 60px rgba(240,125,43,0.4))' }}
              />
              {/* gradient fade at bottom for seamless blend */}
              <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-brand-cream to-transparent pointer-events-none" />
            </div>
          </motion.div>

          {/* Floating badge — Choose Your Path */}
          <motion.div
            animate={{ y: [-6, 6, -6] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            className="hidden lg:block absolute -right-8 top-1/4 bg-brand-dark border border-brand-orange/30 rounded-xl px-3 py-2 shadow-xl"
          >
            <div className="text-brand-orange font-display text-lg leading-none">CHOOSE</div>
            <div className="text-brand-cream text-xs">YOUR PATH</div>
          </motion.div>

          <motion.div
            animate={{ y: [6, -6, 6] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            className="hidden lg:block absolute -left-10 bottom-1/3 bg-brand-dark border border-brand-orange/30 rounded-xl px-3 py-2 shadow-xl"
          >
            <div className="text-brand-orange font-display text-lg leading-none">100%</div>
            <div className="text-brand-cream text-xs">Proven</div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-brand-gray-mid text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-5 h-8 border-2 border-brand-orange/40 rounded-full flex justify-center pt-1.5"
        >
          <div className="w-1 h-2 bg-brand-orange rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  )
}
