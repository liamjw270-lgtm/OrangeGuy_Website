'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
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
  delay?: number
}

function ProductCard({ title, subtitle, tagline, features, href, imageSrc, imageAlt, accent, delay = 0 }: ProductCardProps) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.65, delay }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="relative flex-1 min-w-[300px] max-w-[520px] rounded-3xl overflow-hidden border border-white/8 bg-gradient-to-b from-[#242424] to-[#1a1a1a] cursor-pointer group"
      style={{ boxShadow: hovered ? `0 0 60px ${accent}30` : '0 8px 40px rgba(0,0,0,0.4)' }}
    >
      {/* top accent bar */}
      <motion.div
        animate={{ scaleX: hovered ? 1 : 0.3, opacity: hovered ? 1 : 0.4 }}
        className="absolute top-0 left-0 right-0 h-1 origin-left"
        style={{ background: accent }}
      />

      {/* bg glow on hover */}
      <motion.div
        animate={{ opacity: hovered ? 0.1 : 0 }}
        className="absolute inset-0 pointer-events-none"
        style={{ background: `radial-gradient(circle at 50% 0%, ${accent}, transparent 70%)` }}
      />

      <div className="relative p-7 flex flex-col h-full">
        {/* Tag */}
        <div
          className="inline-block self-start px-3 py-1 rounded-full text-[11px] font-bold tracking-widest uppercase mb-4"
          style={{ background: `${accent}22`, color: accent, border: `1px solid ${accent}44` }}
        >
          {subtitle}
        </div>

        {/* Character image */}
        <div className="flex justify-center mb-3 relative h-[220px] overflow-hidden">
          <motion.div
            animate={hovered ? { scale: 1.05 } : { scale: 1 }}
            transition={{ duration: 0.4 }}
            className="relative h-full"
          >
            <Image
              src={imageSrc}
              alt={imageAlt}
              width={220}
              height={220}
              className="h-full w-auto object-contain object-bottom drop-shadow-xl"
              style={{ filter: `drop-shadow(0 10px 30px ${accent}40)` }}
            />
            {/* bottom fade */}
            <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-[#1a1a1a] to-transparent pointer-events-none" />
          </motion.div>
        </div>

        {/* Title */}
        <h3 className="font-display text-[clamp(26px,3.5vw,38px)] text-brand-cream leading-none mb-2 text-center">
          {title}
        </h3>
        <p className="text-brand-gray-light text-sm text-center mb-5 leading-relaxed">{tagline}</p>

        {/* Features */}
        <ul className="space-y-2.5 mb-7 flex-1">
          {features.map((f) => (
            <li key={f} className="flex items-start gap-3 text-sm text-brand-gray-light">
              <span className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center" style={{ background: `${accent}22` }}>
                <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                  <path d="M1 4L3.5 7L9 1" stroke={accent} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
              {f}
            </li>
          ))}
        </ul>

        {/* CTA */}
        <Link href={href} data-hover>
          <motion.div
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="text-center font-display text-xl tracking-widest py-4 rounded-xl transition-all duration-200"
            style={{
              background: hovered ? accent : `${accent}22`,
              color: hovered ? '#fff' : accent,
              border: `2px solid ${accent}66`,
            }}
          >
            CHOOSE THIS PATH →
          </motion.div>
        </Link>
      </div>
    </motion.div>
  )
}

export default function ProductSelector() {
  return (
    <section id="products" className="py-24 bg-brand-deep relative overflow-hidden">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-orange/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/4 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-brand-orange font-body text-xs tracking-[0.3em] uppercase mb-3">Two Paths. One Result.</p>
          <h2 className="font-display text-[clamp(40px,7vw,72px)] text-brand-cream leading-none mb-4">
            CHOOSE YOUR WEAPON
          </h2>
          <p className="text-brand-gray-light text-base max-w-lg mx-auto">
            Same aesthetic outcome. Different tools. Pick the path that fits your life.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="flex flex-col lg:flex-row gap-8 justify-center items-stretch">
          <ProductCard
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

          {/* VS divider */}
          <div className="flex lg:flex-col items-center justify-center gap-3 lg:gap-4 flex-shrink-0">
            <div className="flex-1 h-px lg:h-auto lg:w-px bg-brand-rule/30 lg:flex-1" />
            <motion.div
              animate={{ scale: [1, 1.15, 1], rotate: [0, 5, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="w-12 h-12 rounded-full bg-brand-orange flex items-center justify-center font-display text-white text-xl flex-shrink-0"
            >
              VS
            </motion.div>
            <div className="flex-1 h-px lg:h-auto lg:w-px bg-brand-rule/30 lg:flex-1" />
          </div>

          <ProductCard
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
          <p className="text-brand-gray-light text-sm">
            Not sure which to choose?{' '}
            <Link href="/why-buy" className="text-brand-orange underline underline-offset-2 hover:text-orange-400 transition-colors" data-hover>
              Read our comparison guide →
            </Link>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
