'use client'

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
  return (
    <section className="py-20 sm:py-24 bg-brand-dark relative overflow-hidden">
      {/* grain + glow */}
      <div className="absolute inset-0 grain opacity-[0.05] pointer-events-none" />
      <div className="blob absolute -top-32 right-0 w-[450px] h-[450px] bg-brand-orange/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">

          {/* Left — sticky heading + OG */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-[400px] flex-shrink-0 lg:sticky lg:top-16"
          >
            <p className="text-brand-orange font-body text-xs tracking-[0.3em] uppercase mb-3">Why It Works</p>
            <h2 className="font-display text-[clamp(44px,9vw,72px)] text-brand-cream leading-[0.9] mb-6">
              EVERYTHING
              <br />YOU NEED.
              <br />
              <span className="text-gradient">NOTHING</span>
              <br />
              <span className="text-gradient">YOU DON'T.</span>
            </h2>
            <p className="text-brand-gray-light text-base leading-relaxed mb-8 max-w-sm">
              Orange Guy cut through the noise so you don't have to.
              6 reasons this blueprint actually delivers.
            </p>

            <div className="hidden lg:flex justify-start">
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
                  style={{ filter: 'drop-shadow(0 8px 30px rgba(240,125,43,0.4))' }}
                />
                <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-brand-dark to-transparent pointer-events-none" />
              </motion.div>
            </div>
          </motion.div>

          {/* Right — sticky stacking card deck */}
          <div className="flex-1 w-full">
            {benefits.map((b, i) => (
              <div
                key={b.title}
                className="sticky"
                style={{ top: `${72 + i * 14}px`, zIndex: i + 1, paddingBottom: '18px' }}
              >
                <motion.div
                  initial={{ opacity: 0, y: 50, rotate: i % 2 === 0 ? 1.5 : -1.5 }}
                  whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.55, type: 'spring', stiffness: 80 }}
                  className="relative bg-brand-cream rounded-3xl p-6 sm:p-8 border-2 border-brand-dark shadow-[0_-10px_40px_rgba(0,0,0,0.35)]"
                >
                  {/* big index */}
                  <span className="absolute top-4 right-5 font-display text-stroke-orange text-5xl sm:text-6xl opacity-50 leading-none select-none" aria-hidden>
                    0{i + 1}
                  </span>

                  <div className="flex items-start gap-4 sm:gap-5">
                    <motion.div
                      whileInView={{ rotate: [0, -12, 12, 0] }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3, duration: 0.5 }}
                      className="text-4xl sm:text-5xl flex-shrink-0 mt-1"
                    >
                      {b.icon}
                    </motion.div>
                    <div>
                      <h3 className="font-display text-2xl sm:text-3xl text-brand-dark tracking-wide mb-2">
                        {b.title}
                      </h3>
                      <p className="text-brand-gray-mid text-sm sm:text-base leading-relaxed max-w-lg">{b.desc}</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
