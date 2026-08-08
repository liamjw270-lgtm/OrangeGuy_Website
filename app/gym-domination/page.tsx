'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Image from 'next/image'
import Link from 'next/link'

const GOLD = '#FFB347'

const included = [
  {
    icon: '🏋️',
    title: 'Full Gym Program',
    items: [
      '16-week hypertrophy system',
      'Push / Pull / Legs + Upper / Lower phases',
      'Exercise selection for max muscle activation',
      'Warm-up & mobility protocols',
    ],
  },
  {
    icon: '📊',
    title: 'Progression System',
    items: [
      'Double progression model',
      'Volume landmarks by muscle group',
      'Peaking & deload cycles',
      'Lagging muscle specialisation blocks',
    ],
  },
  {
    icon: '🥗',
    title: 'Nutrition & Supplements',
    items: [
      'Bulking & cutting protocols',
      'Protein targets for hypertrophy',
      'Evidence-based supplement stack',
      'Meal timing & recovery nutrition',
    ],
  },
  {
    icon: '🎯',
    title: 'Symmetry & Aesthetics',
    items: [
      'V-taper programming',
      'Arm & shoulder specialisation',
      'Waist & core aesthetic work',
      'Proportion tracking system',
    ],
  },
]

const splits = [
  { label: 'Push A', muscles: 'Chest (upper focus) · Front delts · Triceps', note: 'Volume emphasis on upper chest', count: 5 },
  { label: 'Pull A', muscles: 'Lats · Upper back · Rear delts · Biceps', note: 'Width emphasis — lat spread', count: 5 },
  { label: 'Legs A', muscles: 'Quads · Hamstrings · Glutes · Calves', note: 'Quad/size emphasis', count: 6 },
  { label: 'Push B', muscles: 'Chest (inner) · Side delts · Triceps', note: 'Shoulder cap emphasis', count: 5 },
  { label: 'Pull B', muscles: 'Thickness · Traps · Rear delts · Biceps', note: 'Thickness emphasis', count: 5 },
  { label: 'Legs B', muscles: 'Glutes · Hamstrings · Calves', note: 'Posterior chain emphasis', count: 6 },
]

const faqs = [
  { q: 'What equipment do I need?', a: 'A standard commercial gym with barbells, dumbbells, cables and machines. No specialty equipment required.' },
  { q: 'How many days per week?', a: '5–6 days per week. We provide a 4-day option for those with busy schedules.' },
  { q: 'Is this for bulking or cutting?', a: 'The program works for both. The nutrition guide covers both phases with specific adjustments.' },
  { q: 'How long until I see results?', a: 'Noticeable changes within 4–6 weeks. Significant transformation by week 12–16.' },
]

const TICKER = ['MAX SIZE', 'MAX STRENGTH', 'V-TAPER', 'SYMMETRY', 'DOMINATE']

function Faq({ q, a, i }: { q: string; a: string; i: number }) {
  const [open, setOpen] = useState(false)
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: i * 0.07 }}
      className="bg-brand-card rounded-2xl border-2 border-brand-dark overflow-hidden"
    >
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left">
        <span className="font-bold text-brand-dark text-sm sm:text-base">{q}</span>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          className="flex-shrink-0 w-8 h-8 rounded-full text-white flex items-center justify-center text-xl leading-none"
          style={{ background: GOLD }}
        >
          +
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <p className="px-5 sm:px-6 pb-5 text-brand-gray-mid text-sm leading-relaxed">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function GymDomination() {
  return (
    <main className="bg-brand-cream min-h-screen">
      <Navbar />

      {/* ── Hero ── */}
      <section className="relative pt-12 sm:pt-20 pb-0 overflow-hidden bg-brand-cream">
        <div className="blob absolute -top-20 left-0 w-[400px] h-[400px] rounded-full blur-[100px] pointer-events-none" style={{ background: 'rgba(255,179,71,0.14)' }} />
        <div className="absolute inset-0 grain opacity-[0.04] pointer-events-none" />

        <div className="max-w-6xl mx-auto px-5 sm:px-8 relative z-10 flex flex-col lg:flex-row-reverse items-center gap-8 lg:gap-12">
          <div className="flex-1 text-center lg:text-left">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 bg-brand-dark text-brand-cream text-[10px] sm:text-xs font-bold tracking-[0.25em] uppercase px-4 py-2 rounded-full mb-6"
            >
              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: GOLD }} />
              Full Gym Access Required
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="font-display leading-[0.85] text-brand-dark mb-4"
              style={{ fontSize: 'clamp(60px, 13vw, 120px)' }}
            >
              GYM
              <br />
              <span style={{ background: `linear-gradient(135deg, ${GOLD}, #F07D2B)`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                DOMINATION
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="text-brand-gray-mid text-base sm:text-lg leading-relaxed max-w-lg mx-auto lg:mx-0 mb-8"
            >
              The complete gym hypertrophy system for maximising size, strength, and symmetry.
              Built to dominate — not just to look good in the mirror.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <motion.a
                href="#purchase"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                className="btn-shine inline-block text-white font-display text-xl sm:text-2xl px-8 sm:px-10 py-4 rounded-2xl tracking-widest cursor-pointer"
                style={{ background: `linear-gradient(135deg, #F07D2B, ${GOLD})`, boxShadow: '0 0 24px rgba(255,179,71,0.4)' }}
              >
                GET GYM DOMINATION →
              </motion.a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="flex gap-8 justify-center lg:justify-start mt-10"
            >
              {[['16', 'Weeks'], ['5–6', 'Days/wk'], ['∞', 'Size Potential']].map(([n, l]) => (
                <div key={l} className="text-center lg:text-left">
                  <div className="font-display text-3xl sm:text-4xl" style={{ color: GOLD }}>{n}</div>
                  <div className="text-brand-gray-mid text-xs tracking-wide uppercase">{l}</div>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="flex-shrink-0 relative pb-8"
          >
            <div className="absolute inset-x-0 top-0 flex justify-center pointer-events-none select-none" aria-hidden>
              <span className="font-display text-stroke-orange opacity-25 leading-none" style={{ fontSize: 'clamp(70px,14vw,130px)' }}>LIFT</span>
            </div>
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
              className="relative"
            >
              <Image
                src="/images/og-benchpress.png"
                alt="Orange Guy bench pressing"
                width={420}
                height={400}
                priority
                className="w-[300px] sm:w-[390px] h-auto"
                style={{ filter: 'drop-shadow(0 16px 40px rgba(255,179,71,0.4))' }}
              />
              <div className="absolute bottom-0 left-0 right-0 h-14 bg-gradient-to-t from-brand-cream to-transparent pointer-events-none" />
            </motion.div>
          </motion.div>
        </div>

        {/* marquee divider */}
        <div className="bg-brand-dark py-3 rotate-1 scale-[1.02] mt-4">
          <div className="marquee-track marquee-track-fast">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex items-center flex-shrink-0" aria-hidden={copy === 1}>
                {TICKER.concat(TICKER).map((item, i) => (
                  <span key={`${copy}-${i}`} className="flex items-center">
                    <span className="font-display text-lg sm:text-xl tracking-[0.2em] px-5" style={{ color: i % 2 === 0 ? '#F0ECE3' : GOLD }}>{item}</span>
                    <span style={{ color: GOLD }}>✦</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── What's Included ── */}
      <section className="py-20 px-5 sm:px-8 bg-brand-dark relative overflow-hidden">
        <div className="absolute inset-0 grain opacity-[0.05] pointer-events-none" />
        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <p className="text-xs tracking-[0.3em] uppercase mb-3" style={{ color: GOLD }}>The Full Package</p>
            <h2 className="font-display text-[clamp(44px,9vw,72px)] text-brand-cream leading-[0.9]">
              WHAT'S{' '}
              <span style={{ background: `linear-gradient(135deg, ${GOLD}, #F07D2B)`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                INSIDE
              </span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {included.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 40, rotate: i % 2 === 0 ? -1.5 : 1.5 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: i * 0.08, type: 'spring', stiffness: 80 }}
                className="relative bg-brand-cream rounded-3xl p-7 border-2 border-brand-dark card-lift"
              >
                <span className="absolute top-4 right-5 font-display text-stroke-orange text-5xl opacity-50 leading-none select-none" aria-hidden>
                  0{i + 1}
                </span>
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="font-display text-2xl sm:text-3xl text-brand-dark tracking-wide mb-4">
                  {item.title}
                </h3>
                <ul className="space-y-2.5">
                  {item.items.map((it) => (
                    <li key={it} className="flex items-start gap-3 text-sm text-brand-gray-mid">
                      <svg className="mt-0.5 flex-shrink-0" width="14" height="11" viewBox="0 0 14 11" fill="none">
                        <path d="M1 5.5L5 9.5L13 1.5" stroke={GOLD} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      {it}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Training Split ── */}
      <section className="py-20 px-5 sm:px-8 bg-brand-cream">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-4"
          >
            <p className="text-brand-orange text-xs tracking-[0.3em] uppercase mb-3">Program Structure</p>
            <h2 className="font-display text-[clamp(44px,9vw,72px)] text-brand-dark leading-[0.9]">
              3 COMPLETE <span className="text-stroke">SPLITS</span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center text-brand-gray-mid text-sm mb-12"
          >
            Push/Pull/Legs · Upper/Lower · Full Body — customisable from 2 to 7 days per week
          </motion.p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
            {splits.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, type: 'spring', stiffness: 90 }}
                className="bg-brand-dark rounded-2xl p-5 border-2 border-brand-dark card-lift"
              >
                <span className="inline-block text-[10px] font-bold tracking-widest uppercase px-2 py-0.5 rounded-full border mb-3" style={{ color: GOLD, background: 'rgba(255,179,71,0.12)', borderColor: 'rgba(255,179,71,0.3)' }}>
                  PPL
                </span>
                <div className="font-display text-2xl mb-1" style={{ color: GOLD }}>Day {i + 1} — {s.label}</div>
                <div className="text-brand-gray-light text-xs mb-2">{s.muscles}</div>
                <div className="text-brand-orange text-xs italic mb-3">{s.note}</div>
                <div className="flex items-center gap-1.5 rounded-lg px-3 py-2 border" style={{ background: 'rgba(255,179,71,0.1)', borderColor: 'rgba(255,179,71,0.25)' }}>
                  <span className="text-sm">🔒</span>
                  <span className="text-brand-cream text-xs font-semibold">{s.count} exercises inside</span>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { split: 'Upper / Lower', days: '2–4 days/week', focus: 'Upper body · Lower body alternating', count: 5 },
              { split: 'Full Body', days: '2–3 days/week', focus: 'Full compound session each day', count: 6 },
            ].map((d, i) => (
              <motion.div
                key={d.split}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 + i * 0.1 }}
                className="bg-brand-dark rounded-2xl p-5 border-2 border-brand-dark flex items-center gap-5 card-lift"
              >
                <div className="flex-1">
                  <div className="font-display text-2xl mb-0.5" style={{ color: GOLD }}>{d.split}</div>
                  <div className="text-brand-gray-light text-xs mb-1">{d.focus}</div>
                  <div className="text-xs" style={{ color: 'rgba(255,179,71,0.7)' }}>{d.days}</div>
                </div>
                <div className="flex-shrink-0 flex items-center gap-1.5 rounded-lg px-3 py-2 border" style={{ background: 'rgba(255,179,71,0.1)', borderColor: 'rgba(255,179,71,0.25)' }}>
                  <span className="text-sm">🔒</span>
                  <span className="text-brand-cream text-xs font-semibold">{d.count} exercises</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-20 px-5 sm:px-8 bg-brand-cream">
        <div className="max-w-3xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-[clamp(40px,8vw,60px)] text-brand-dark text-center mb-12 leading-[0.9]"
          >
            COMMON{' '}
            <span style={{ background: `linear-gradient(135deg, ${GOLD}, #F07D2B)`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              QUESTIONS
            </span>
          </motion.h2>
          <div className="space-y-4">
            {faqs.map((f, i) => <Faq key={f.q} q={f.q} a={f.a} i={i} />)}
          </div>
        </div>
      </section>

      {/* ── Purchase CTA ── */}
      <section id="purchase" className="py-20 px-5 sm:px-8 bg-brand-dark text-center relative overflow-hidden">
        <div className="blob absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full blur-[110px] pointer-events-none" style={{ background: 'rgba(255,179,71,0.14)' }} />
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative z-10"
        >
          <div className="relative w-32 h-44 mx-auto mb-6">
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="relative w-full h-full"
            >
              <Image src="/images/og-flexing.png" alt="Orange Guy flexing" fill className="object-contain" style={{ filter: 'drop-shadow(0 6px 20px rgba(255,179,71,0.5))' }} />
            </motion.div>
          </div>
          <h2 className="font-display text-[clamp(44px,9vw,80px)] text-brand-cream leading-[0.9] mb-4">
            TIME TO{' '}
            <span style={{ background: `linear-gradient(135deg, ${GOLD}, #F07D2B)`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              DOMINATE.
            </span>
          </h2>
          <p className="text-brand-gray-light text-base mb-8 max-w-sm mx-auto">
            The gym is your arena. Let's build a physique that commands respect.
          </p>
          <div className="flex flex-col items-center gap-3 mb-6">
            <motion.a
              href="https://payhip.com/buy?link=vMrx0"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="btn-shine block text-white font-display text-[26px] sm:text-[30px] tracking-widest px-10 py-4 rounded-xl"
              style={{ background: 'linear-gradient(135deg, #FFB347, #F07D2B)', boxShadow: '0 0 28px rgba(255,179,71,0.4)' }}
            >
              GET GYM DOMINATION →
            </motion.a>
            <p className="text-brand-gray-light text-xs">
              Includes <span className="text-brand-cream font-semibold">The Training Toolkit</span> — 4 free printable bonuses.
            </p>
          </div>
          <div className="mt-2 flex flex-col items-center gap-2">
            <Link href="/bodyweight-mastery" className="text-brand-gray-light hover:text-brand-orange text-sm transition-colors">
              No gym access? → See Bodyweight Mastery
            </Link>
            <a href="https://payhip.com/buy?link=gyOrF" className="text-brand-orange hover:text-orange-400 text-sm font-semibold transition-colors">
              ⭐ Get both guides + all bonuses — $29.99 →
            </a>
          </div>
        </motion.div>
      </section>

      <Footer />
    </main>
  )
}
