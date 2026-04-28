'use client'

import { motion } from 'framer-motion'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import OrangeGuyCharacter from '@/components/OrangeGuyCharacter'
import Image from 'next/image'
import Link from 'next/link'
import ShopifyBuyButton from '@/components/ShopifyBuyButton'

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

export default function GymDomination() {
  return (
    <main className="bg-brand-deep min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-20 px-5 sm:px-8 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 right-1/3 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-yellow-500/6 rounded-full blur-[130px]" />
        </div>
        <div className="max-w-6xl mx-auto relative z-10 flex flex-col lg:flex-row-reverse items-center gap-12">
          <div className="flex-1 text-center lg:text-left">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-block bg-[#FFB347]/15 text-[#FFB347] text-xs font-bold tracking-[0.3em] uppercase px-4 py-2 rounded-full mb-5 border border-[#FFB347]/30"
            >
              Full Gym Access Required
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="font-display text-[clamp(48px,8vw,90px)] text-brand-cream leading-none mb-4"
            >
              GYM<br />
              <span style={{ background: 'linear-gradient(135deg,#FFB347,#F07D2B)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                DOMINATION
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-brand-gray-light text-lg leading-relaxed max-w-lg mx-auto lg:mx-0 mb-8"
            >
              The complete gym hypertrophy system for maximising size, strength, and symmetry.
              Built to dominate — not just to look good in the mirror.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <motion.a
                href="#purchase"
                whileHover={{ scale: 1.06, boxShadow: '0 0 40px rgba(255,179,71,0.5)' }}
                whileTap={{ scale: 0.97 }}
                className="inline-block text-white font-display text-2xl px-10 py-4 rounded-2xl tracking-widest cursor-pointer"
                style={{ background: 'linear-gradient(135deg,#F07D2B,#FFB347)' }}
                data-hover
              >
                GET GYM DOMINATION →
              </motion.a>
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex gap-8 justify-center lg:justify-start mt-10"
            >
              {[['16', 'Weeks'], ['5–6', 'Days/wk'], ['∞', 'Size Potential']].map(([n, l]) => (
                <div key={l} className="text-center lg:text-left">
                  <div className="font-display text-3xl" style={{ color: '#FFB347' }}>{n}</div>
                  <div className="text-brand-gray-light text-xs tracking-wide uppercase">{l}</div>
                </div>
              ))}
            </motion.div>
          </div>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="flex-shrink-0 relative"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
              className="relative"
            >
              <Image
                src="/images/og-benchpress.png"
                alt="Orange Guy bench pressing"
                width={380}
                height={360}
                priority
                className="drop-shadow-2xl"
                style={{ filter: 'drop-shadow(0 12px 40px rgba(255,179,71,0.35))' }}
              />
              <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-brand-deep to-transparent pointer-events-none" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* What's Included */}
      <section className="py-20 px-5 sm:px-8 bg-brand-dark">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <p className="text-[#FFB347] text-xs tracking-[0.3em] uppercase mb-3">The Full Package</p>
            <h2 className="font-display text-[clamp(34px,5vw,58px)] text-brand-cream leading-none">WHAT'S INSIDE</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {included.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-brand-deep rounded-2xl p-7 border border-white/6 hover:border-[#FFB347]/30 transition-all duration-300 group"
                data-hover
              >
                <div className="text-3xl mb-4">{item.icon}</div>
                <h3 className="font-body font-bold text-brand-cream text-lg mb-4 group-hover:text-[#FFB347] transition-colors">{item.title}</h3>
                <ul className="space-y-2.5">
                  {item.items.map((it) => (
                    <li key={it} className="flex items-start gap-3 text-sm text-brand-gray-light">
                      <svg className="mt-0.5 flex-shrink-0" width="14" height="11" viewBox="0 0 14 11" fill="none">
                        <path d="M1 5.5L5 9.5L13 1.5" stroke="#FFB347" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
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

      {/* Training Split */}
      <section className="py-20 px-5 sm:px-8 bg-brand-cream">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-4"
          >
            <p className="text-brand-orange text-xs tracking-[0.3em] uppercase mb-3">Program Structure</p>
            <h2 className="font-display text-[clamp(34px,5vw,58px)] text-brand-dark leading-none">3 COMPLETE SPLITS</h2>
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
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="bg-brand-dark rounded-xl p-5 border border-white/6"
              >
                <span className="inline-block text-[10px] font-bold tracking-widest uppercase text-[#FFB347] bg-[#FFB347]/10 px-2 py-0.5 rounded-full border border-[#FFB347]/20 mb-3">
                  PPL
                </span>
                <div className="font-display text-[#FFB347] text-xl mb-1">Day {i + 1} — {s.label}</div>
                <div className="text-brand-gray-light text-xs mb-2">{s.muscles}</div>
                <div className="text-brand-orange text-xs italic mb-3">{s.note}</div>
                <div className="flex items-center gap-1.5 bg-[#FFB347]/8 rounded-lg px-3 py-2 border border-[#FFB347]/15">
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
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.45 + i * 0.1 }}
                className="bg-brand-dark rounded-xl p-5 border border-white/6 flex items-center gap-5"
              >
                <div className="flex-1">
                  <div className="font-display text-[#FFB347] text-xl mb-0.5">{d.split}</div>
                  <div className="text-brand-gray-light text-xs mb-1">{d.focus}</div>
                  <div className="text-[#FFB347]/60 text-xs">{d.days}</div>
                </div>
                <div className="flex-shrink-0 flex items-center gap-1.5 bg-[#FFB347]/8 rounded-lg px-3 py-2 border border-[#FFB347]/15">
                  <span className="text-sm">🔒</span>
                  <span className="text-brand-cream text-xs font-semibold">{d.count} exercises</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-5 sm:px-8 bg-brand-deep">
        <div className="max-w-3xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-[clamp(34px,5vw,52px)] text-brand-cream text-center mb-12 leading-none"
          >
            COMMON QUESTIONS
          </motion.h2>
          <div className="space-y-4">
            {faqs.map((f, i) => (
              <motion.div
                key={f.q}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-brand-dark rounded-xl p-6 border border-white/6"
              >
                <div className="font-semibold text-brand-cream mb-2">{f.q}</div>
                <div className="text-brand-gray-light text-sm leading-relaxed">{f.a}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="purchase" className="py-20 px-5 sm:px-8 bg-brand-dark text-center">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="relative w-32 h-40 mx-auto mb-6">
            <Image src="/images/og-flexing.png" alt="Orange Guy flexing" fill className="object-contain" style={{ filter: 'drop-shadow(0 6px 20px rgba(255,179,71,0.45))' }} />
          </div>
          <h2 className="font-display text-[clamp(34px,5vw,60px)] text-brand-cream leading-none mb-4">
            TIME TO DOMINATE.
          </h2>
          <p className="text-brand-gray-light text-base mb-8 max-w-sm mx-auto">
            The gym is your arena. Let's build a physique that commands respect.
          </p>
          <div className="flex justify-center mb-6">
            <ShopifyBuyButton
              productId="9097346515096"
              componentId="product-component-1777368310642"
              buttonText="Add to cart"
            />
          </div>
          <div className="mt-2">
            <Link href="/bodyweight-mastery" className="text-brand-gray-light hover:text-brand-orange text-sm transition-colors" data-hover>
              No gym access? → See Bodyweight Mastery
            </Link>
          </div>
        </motion.div>
      </section>

      <Footer />
    </main>
  )
}
