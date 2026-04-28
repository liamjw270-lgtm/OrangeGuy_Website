'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'

const benefits = [
  {
    icon: '📊',
    title: 'Progress Tracking Table',
    desc: 'Every session has a built-in log sheet to record your sets, reps and weights. You always know exactly what to beat next week — no guessing, no plateaus.',
  },
  {
    icon: '🔀',
    title: '3 Complete Training Splits',
    desc: 'PPL (Push/Pull/Legs), Upper/Lower, and Full Body — all three are fully programmed and included. Switch between them as your life changes.',
  },
  {
    icon: '📅',
    title: '2 to 7 Days Per Week',
    desc: 'Fully flexible scheduling. Busy week? Run the 2-day full body. Full commitment? Hit the 6-day PPL. The program adapts to your life, not the other way around.',
  },
  {
    icon: '📈',
    title: 'Built-In Auto Progression',
    desc: 'Overload is built into every single week. The tracking table shows you exactly when and how to progress — no app, no calculator needed.',
  },
  {
    icon: '🏆',
    title: 'Aesthetics-First Design',
    desc: "We train for proportion, not just size. V-taper, shoulder width, arm development, waist — every split is built around what actually looks good.",
  },
  {
    icon: '🍊',
    title: 'Simplified Nutrition',
    desc: 'No calorie-counting spreadsheets. A practical eating framework that supports muscle gain or fat loss without making food your full-time job.',
  },
]

export default function Benefits() {
  const [active, setActive] = useState<number | null>(null)

  return (
    <section className="py-24 bg-brand-cream relative overflow-hidden">
      {/* subtle grain */}
      <div className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")', backgroundSize: '200px' }} />

      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          {/* Left — heading + OG */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-[380px] flex-shrink-0 lg:sticky lg:top-24"
          >
            <p className="text-brand-orange font-body text-xs tracking-[0.3em] uppercase mb-3">Why It Works</p>
            <h2 className="font-display text-[clamp(38px,5vw,60px)] text-brand-dark leading-none mb-6">
              EVERYTHING<br />YOU NEED.<br />
              <span className="text-brand-orange">NOTHING YOU DON'T.</span>
            </h2>
            <p className="text-brand-gray-mid text-base leading-relaxed mb-8">
              Orange Guy cut through the noise so you don't have to.
              6 reasons this blueprint actually delivers.
            </p>

            {/* Orange Guy pointing */}
            <div className="flex justify-center lg:justify-start">
              <motion.div
                animate={{ x: [0, 10, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                className="relative"
              >
                <Image
                  src="/images/og-pointing.png"
                  alt="Orange Guy pointing at benefits"
                  width={320}
                  height={220}
                  className="drop-shadow-2xl"
                  style={{ filter: 'drop-shadow(0 8px 30px rgba(240,125,43,0.35))' }}
                />
                {/* bottom fade to blend with cream bg */}
                <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-brand-cream to-transparent pointer-events-none" />
              </motion.div>
            </div>
          </motion.div>

          {/* Right — benefits grid */}
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {benefits.map((b, i) => (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                onHoverStart={() => setActive(i)}
                onHoverEnd={() => setActive(null)}
                className="group relative bg-brand-card rounded-2xl p-6 border border-brand-rule cursor-pointer transition-all duration-300 hover:border-brand-orange/40 hover:shadow-xl hover:shadow-orange-900/10"
                data-hover
              >
                {/* Hover fill */}
                <motion.div
                  animate={{ opacity: active === i ? 1 : 0 }}
                  className="absolute inset-0 rounded-2xl bg-gradient-to-br from-brand-orange/5 to-transparent pointer-events-none"
                />

                <div className="relative z-10">
                  <motion.div
                    animate={active === i ? { scale: 1.2, rotate: [0, -10, 10, 0] } : { scale: 1 }}
                    transition={{ duration: 0.4 }}
                    className="text-3xl mb-4 inline-block"
                  >
                    {b.icon}
                  </motion.div>
                  <h3 className="font-body font-bold text-brand-dark text-lg mb-2 group-hover:text-brand-orange transition-colors">
                    {b.title}
                  </h3>
                  <p className="text-brand-gray-mid text-sm leading-relaxed">{b.desc}</p>
                </div>

                {/* Corner accent */}
                <motion.div
                  animate={{ opacity: active === i ? 1 : 0, scale: active === i ? 1 : 0.5 }}
                  className="absolute top-4 right-4 w-2 h-2 rounded-full bg-brand-orange"
                />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Protein shaker interactive element */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 flex flex-col items-center gap-4"
        >
          <ProteinShakerButton />
        </motion.div>
      </div>
    </section>
  )
}

function ProteinShakerButton() {
  const [shaking, setShaking] = useState(false)
  const [particles, setParticles] = useState<{ id: number; tx: string; ty: string }[]>([])

  const shake = () => {
    if (shaking) return
    setShaking(true)
    const ps = Array.from({ length: 12 }, (_, i) => ({
      id: Date.now() + i,
      tx: `${(Math.random() - 0.5) * 120}px`,
      ty: `${-(Math.random() * 80 + 20)}px`,
    }))
    setParticles(ps)
    setTimeout(() => { setShaking(false); setParticles([]) }, 900)
  }

  return (
    <div className="flex flex-col items-center gap-3">
      <p className="text-brand-gray-mid text-sm">Click the shaker. Go on.</p>
      <div className="relative" onClick={shake} data-hover style={{ cursor: 'pointer' }}>
        {/* particles */}
        {particles.map((p) => (
          <div
            key={p.id}
            className="absolute top-0 left-1/2 w-3 h-3 rounded-full bg-brand-orange particle"
            style={{ '--tx': p.tx, '--ty': p.ty } as React.CSSProperties}
          />
        ))}

        <motion.div
          animate={shaking ? { rotate: [-12, 12, -10, 10, -8, 8, 0] } : {}}
          transition={{ duration: 0.5 }}
          className="bg-brand-dark rounded-2xl p-5 border-2 border-brand-orange/40 hover:border-brand-orange transition-colors"
        >
          <ShakerSVG />
        </motion.div>
      </div>
      <p className="text-brand-gray-mid text-xs tracking-wide">Fuel = Consistency. Consistency = Results.</p>
    </div>
  )
}

function ShakerSVG() {
  return (
    <svg width="48" height="72" viewBox="0 0 48 72" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* cap */}
      <rect x="14" y="0" width="20" height="8" rx="4" fill="#F07D2B" />
      <rect x="16" y="7" width="16" height="4" rx="2" fill="#F07D2B" opacity="0.7" />
      {/* body */}
      <path d="M8 16 Q6 28 6 48 Q6 62 12 64 L36 64 Q42 62 42 48 Q42 28 40 16 Z" fill="#2A2A2A" stroke="#F07D2B" strokeWidth="1.5" />
      {/* liquid level */}
      <path d="M9 46 Q9 58 14 62 L34 62 Q39 58 39 46 Z" fill="#F07D2B" opacity="0.3" />
      {/* OG label */}
      <text x="24" y="38" textAnchor="middle" fill="#F07D2B" fontSize="7" fontFamily="sans-serif" fontWeight="bold">OG</text>
      {/* neck */}
      <rect x="13" y="12" width="22" height="6" rx="2" fill="#F07D2B" opacity="0.5" />
    </svg>
  )
}
