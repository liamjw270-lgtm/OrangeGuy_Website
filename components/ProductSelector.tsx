'use client'

import { useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'

interface ProductCardProps {
  title: string
  subtitle: string
  tagline: string
  features: string[]
  href: string
  imageSrc: string
  imageAlt: string
  accent: string
  num: string
  delay?: number
}

function ProductCard({ title, subtitle, tagline, features, href, imageSrc, imageAlt, accent, num, delay = 0 }: ProductCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [hovered, setHovered] = useState(false)

  /* 3D tilt (desktop pointer only) */
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const srx = useSpring(rx, { stiffness: 140, damping: 18 })
  const sry = useSpring(ry, { stiffness: 140, damping: 18 })

  const onMove = (e: React.MouseEvent) => {
    const rect = cardRef.current?.getBoundingClientRect()
    if (!rect) return
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    ry.set(px * 10)
    rx.set(-py * 8)
  }
  const onLeave = () => { rx.set(0); ry.set(0); setHovered(false) }

  return (
    <motion.div
      initial={{ opacity: 0, y: 60, rotate: delay ? 2 : -2 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay, type: 'spring', stiffness: 70 }}
      className="flex-1 min-w-0 max-w-[520px] w-full"
      style={{ perspective: 1000 }}
    >
      <motion.div
        ref={cardRef}
        onMouseMove={onMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={onLeave}
        style={{ rotateX: srx, rotateY: sry, transformStyle: 'preserve-3d' }}
        className="relative rounded-3xl overflow-hidden border-2 border-brand-dark bg-brand-card group cursor-pointer"
      >
        {/* corner number */}
        <span className="absolute top-3 right-4 font-display text-stroke-orange text-6xl sm:text-7xl opacity-40 leading-none pointer-events-none select-none" aria-hidden>
          {num}
        </span>

        {/* accent top bar */}
        <motion.div
          animate={{ scaleX: hovered ? 1 : 0.25 }}
          transition={{ duration: 0.4 }}
          className="absolute top-0 left-0 right-0 h-1.5 origin-left z-10"
          style={{ background: accent }}
        />

        <div className="relative p-6 sm:p-7 flex flex-col h-full">
          {/* Tag */}
          <div
            className="inline-block self-start px-3 py-1 rounded-full text-[11px] font-bold tracking-widest uppercase mb-4"
            style={{ background: `${accent}22`, color: accent, border: `1px solid ${accent}55` }}
          >
            {subtitle}
          </div>

          {/* Character image — pops up on reveal */}
          <div className="flex justify-center mb-3 relative h-[200px] sm:h-[230px] overflow-hidden" style={{ transform: 'translateZ(40px)' }}>
            <motion.div
              initial={{ y: 60, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: delay + 0.25, duration: 0.6, type: 'spring', stiffness: 90 }}
              className="relative h-full"
            >
              <motion.div
                animate={hovered ? { scale: 1.07, y: -4 } : { scale: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="relative h-full"
              >
                <Image
                  src={imageSrc}
                  alt={imageAlt}
                  width={230}
                  height={230}
                  className="h-full w-auto object-contain object-bottom"
                  style={{ filter: `drop-shadow(0 12px 32px ${accent}50)` }}
                />
                <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-brand-card to-transparent pointer-events-none" />
              </motion.div>
            </motion.div>
          </div>

          {/* Title */}
          <h3 className="font-display text-[clamp(28px,6vw,40px)] text-brand-dark leading-none mb-2 text-center">
            {title}
          </h3>
          <p className="text-brand-gray-mid text-sm text-center mb-5 leading-relaxed">{tagline}</p>

          {/* Features — staggered ticks */}
          <ul className="space-y-2.5 mb-7 flex-1">
            {features.map((f, i) => (
              <motion.li
                key={f}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: delay + 0.3 + i * 0.06 }}
                className="flex items-start gap-3 text-sm text-brand-gray-mid"
              >
                <span className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center" style={{ background: `${accent}22` }}>
                  <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                    <path d="M1 4L3.5 7L9 1" stroke={accent} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
                {f}
              </motion.li>
            ))}
          </ul>

          {/* CTA */}
          <Link href={href}>
            <motion.div
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="btn-shine text-center font-display text-xl tracking-widest py-4 rounded-xl transition-all duration-300"
              style={{
                background: hovered ? accent : '#1A1A1A',
                color: '#fff',
              }}
            >
              CHOOSE THIS PATH →
            </motion.div>
          </Link>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function ProductSelector() {
  return (
    <section id="products" className="py-20 sm:py-24 bg-brand-cream relative overflow-hidden">
      <div className="blob absolute top-10 left-1/4 w-96 h-96 bg-brand-orange/8 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <p className="text-brand-orange font-body text-xs tracking-[0.3em] uppercase mb-3">Two Paths. One Result.</p>
          <h2 className="font-display text-[clamp(48px,10vw,90px)] text-brand-dark leading-[0.9] mb-4">
            CHOOSE YOUR
            <br />
            <span className="text-stroke">WEAPON</span>
          </h2>
          <p className="text-brand-gray-mid text-base max-w-lg mx-auto">
            Same aesthetic outcome. Different tools. Pick the path that fits your life.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-8 justify-center items-stretch">
          <ProductCard
            num="01"
            title="BODYWEIGHT MASTERY"
            subtitle="No Equipment"
            tagline="Build a lean, aesthetic calisthenics physique anywhere. Zero gym required."
            imageSrc="/images/og-pushup.png"
            imageAlt="Orange Guy doing push-ups"
            accent="#F07D2B"
            href="/bodyweight-mastery"
            delay={0}
            features={[
              'PPL, Upper/Lower & Full Body splits',
              '2–7 day customizable schedule',
              'Session-by-session tracking table',
              'Progression from zero to advanced',
              'Skill progressions (handstand, planche)',
              'Nutrition guide for lean gains',
            ]}
          />

          {/* VS divider with pulse rings */}
          <div className="flex lg:flex-col items-center justify-center gap-3 lg:gap-4 flex-shrink-0 -my-3 lg:my-0">
            <div className="flex-1 h-px lg:h-auto lg:w-px bg-brand-dark/15 lg:flex-1" />
            <motion.div
              initial={{ scale: 0, rotate: -30 }}
              whileInView={{ scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', stiffness: 200, damping: 12 }}
              className="ring-pulse relative w-14 h-14 rounded-full bg-brand-orange flex items-center justify-center font-display text-white text-2xl flex-shrink-0 orange-glow-sm"
            >
              VS
            </motion.div>
            <div className="flex-1 h-px lg:h-auto lg:w-px bg-brand-dark/15 lg:flex-1" />
          </div>

          <ProductCard
            num="02"
            title="GYM DOMINATION"
            subtitle="Full Gym Access"
            tagline="Maximise size, symmetry and strength with a gym hypertrophy program built for aesthetics."
            imageSrc="/images/og-benchpress.png"
            imageAlt="Orange Guy bench pressing"
            accent="#FFB347"
            href="/gym-domination"
            delay={0.15}
            features={[
              'PPL, Upper/Lower & Full Body splits',
              '2–7 day customizable schedule',
              'Session-by-session tracking table',
              'Progressive overload built-in',
              'Lagging muscle & symmetry focus',
              'Nutrition & supplement guide',
            ]}
          />
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-12 text-center"
        >
          <p className="text-brand-gray-mid text-sm">
            Not sure which to choose?{' '}
            <Link href="/why-buy" className="text-brand-orange underline underline-offset-2 hover:text-orange-500 transition-colors">
              Read our comparison guide →
            </Link>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
