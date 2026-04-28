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
    icon: '📋',
    title: 'Full Training Program',
    items: [
      '12-week progressive calisthenics system',
      'Push / Pull / Legs body-split',
      'Daily workout structure with warm-up + cool-down',
      'Video demo links for every exercise',
    ],
  },
  {
    icon: '📈',
    title: 'Progression System',
    items: [
      'Automatic weekly overload built in',
      'Beginner → Intermediate → Advanced progressions',
      'Plateau-busting deload protocol',
      'Skill progressions (handstand, planche intro)',
    ],
  },
  {
    icon: '🥦',
    title: 'Nutrition Guidance',
    items: [
      'Simplified eating strategy for lean gains',
      'No obsessive calorie counting',
      'Meal timing guidance',
      'Supplement recommendations (not required)',
    ],
  },
  {
    icon: '🧠',
    title: 'Mindset & Lifestyle',
    items: [
      'Consistency framework',
      'Recovery & sleep optimisation',
      'Tracking progress correctly',
      'Holiday / travel modifications',
    ],
  },
]

const faqs = [
  { q: 'Do I need any equipment?', a: 'A pull-up bar is ideal but we provide alternatives for every exercise. You can do 90% of the program with zero equipment.' },
  { q: 'How long are the workouts?', a: '45–60 minutes per session. 3–5 days per week depending on your schedule.' },
  { q: 'Is this suitable for beginners?', a: 'Absolutely. The program starts from zero and scales progressively. Every exercise has an easier regression.' },
  { q: 'Will I build muscle without weights?', a: 'Yes. Bodyweight training at sufficient intensity builds significant muscle — especially in the upper body.' },
]

export default function BodyweightMastery() {
  return (
    <main className="bg-brand-deep min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-20 px-5 sm:px-8 overflow-hidden bg-brand-deep">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-orange/8 rounded-full blur-[120px]" />
        </div>
        <div className="max-w-6xl mx-auto relative z-10 flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1 text-center lg:text-left">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-block bg-brand-orange/15 text-brand-orange text-xs font-bold tracking-[0.3em] uppercase px-4 py-2 rounded-full mb-5 border border-brand-orange/30"
            >
              No Equipment Required
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="font-display text-[clamp(48px,8vw,90px)] text-brand-cream leading-none mb-4"
            >
              BODYWEIGHT<br />
              <span className="text-gradient">MASTERY</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-brand-gray-light text-lg leading-relaxed max-w-lg mx-auto lg:mx-0 mb-8"
            >
              The complete calisthenics system for building a lean, aesthetic physique anywhere in the world.
              No gym. No excuses. Just results.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <motion.a
                href="#purchase"
                whileHover={{ scale: 1.06, boxShadow: '0 0 40px rgba(240,125,43,0.5)' }}
                whileTap={{ scale: 0.97 }}
                className="inline-block bg-brand-orange text-white font-display text-2xl px-10 py-4 rounded-2xl tracking-widest cursor-pointer"
                data-hover
              >
                GET BODYWEIGHT MASTERY →
              </motion.a>
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex gap-8 justify-center lg:justify-start mt-10"
            >
              {[['12', 'Weeks'], ['3–5', 'Days/wk'], ['0', 'Equipment*']].map(([n, l]) => (
                <div key={l} className="text-center lg:text-left">
                  <div className="font-display text-3xl text-brand-orange">{n}</div>
                  <div className="text-brand-gray-light text-xs tracking-wide uppercase">{l}</div>
                </div>
              ))}
            </motion.div>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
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
                src="/images/og-pushup.png"
                alt="Orange Guy doing push-ups"
                width={420}
                height={260}
                priority
                className="drop-shadow-2xl"
                style={{ filter: 'drop-shadow(0 12px 40px rgba(240,125,43,0.3))' }}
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
            <p className="text-brand-orange text-xs tracking-[0.3em] uppercase mb-3">The Full Package</p>
            <h2 className="font-display text-[clamp(34px,5vw,58px)] text-brand-cream leading-none">
              WHAT'S INSIDE
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {included.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-brand-deep rounded-2xl p-7 border border-white/6 hover:border-brand-orange/30 transition-all duration-300 group"
                data-hover
              >
                <div className="text-3xl mb-4">{item.icon}</div>
                <h3 className="font-body font-bold text-brand-cream text-lg mb-4 group-hover:text-brand-orange transition-colors">
                  {item.title}
                </h3>
                <ul className="space-y-2.5">
                  {item.items.map((it) => (
                    <li key={it} className="flex items-start gap-3 text-sm text-brand-gray-light">
                      <svg className="mt-0.5 flex-shrink-0" width="14" height="11" viewBox="0 0 14 11" fill="none">
                        <path d="M1 5.5L5 9.5L13 1.5" stroke="#F07D2B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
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

      {/* Training Preview */}
      <section className="py-20 px-5 sm:px-8 bg-brand-cream">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-4"
          >
            <p className="text-brand-orange text-xs tracking-[0.3em] uppercase mb-3">Program Overview</p>
            <h2 className="font-display text-[clamp(34px,5vw,58px)] text-brand-dark leading-none">
              3 COMPLETE SPLITS
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center text-brand-gray-mid text-sm mb-12"
          >
            Push/Pull/Legs · Upper/Lower · Full Body — fully customisable from 2 to 7 days per week
          </motion.p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
            {[
              { day: 'Push Day', tag: 'PPL', focus: 'Chest · Shoulders · Triceps', count: 6, note: 'Horizontal & vertical pushing' },
              { day: 'Pull Day', tag: 'PPL', focus: 'Back · Biceps · Rear Delts', count: 6, note: 'Width & thickness emphasis' },
              { day: 'Legs + Core', tag: 'PPL', focus: 'Quads · Hamstrings · Glutes · Abs', count: 7, note: 'Full lower + core work' },
            ].map((d, i) => (
              <motion.div
                key={d.day}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-brand-dark rounded-2xl p-6 border border-white/6"
              >
                <span className="inline-block text-[10px] font-bold tracking-widest uppercase text-brand-orange bg-brand-orange/10 px-2 py-0.5 rounded-full border border-brand-orange/20 mb-3">
                  {d.tag}
                </span>
                <div className="font-display text-brand-orange text-2xl mb-1">{d.day}</div>
                <div className="text-brand-gray-light text-xs mb-1 tracking-wide">{d.focus}</div>
                <div className="text-brand-gray-mid text-xs italic mb-4">{d.note}</div>
                <div className="flex items-center gap-2 bg-brand-orange/8 rounded-lg px-3 py-2 border border-brand-orange/15">
                  <span className="text-sm">🔒</span>
                  <span className="text-brand-cream text-xs font-semibold">{d.count} exercises inside</span>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {[
              { split: 'Upper / Lower', days: '2–4 days/week', focus: 'Upper body · Lower body alternating', count: 5 },
              { split: 'Full Body', days: '2–3 days/week', focus: 'Full compound session each day', count: 6 },
            ].map((d, i) => (
              <motion.div
                key={d.split}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="bg-brand-dark rounded-2xl p-6 border border-white/6 flex items-center gap-5"
              >
                <div className="flex-1">
                  <div className="font-display text-brand-orange text-xl mb-0.5">{d.split}</div>
                  <div className="text-brand-gray-light text-xs mb-1">{d.focus}</div>
                  <div className="text-brand-orange/60 text-xs">{d.days}</div>
                </div>
                <div className="flex-shrink-0 flex items-center gap-1.5 bg-brand-orange/8 rounded-lg px-3 py-2 border border-brand-orange/15">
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

      {/* Bottom CTA */}
      <section id="purchase" className="py-20 px-5 sm:px-8 bg-brand-dark text-center">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="relative w-32 h-32 mx-auto mb-6">
            <Image src="/images/og-flexing.png" alt="Orange Guy" fill className="object-contain" style={{ filter: 'drop-shadow(0 6px 20px rgba(240,125,43,0.4))' }} />
          </div>
          <h2 className="font-display text-[clamp(34px,5vw,60px)] text-brand-cream leading-none mb-4">
            READY TO START?
          </h2>
          <p className="text-brand-gray-light text-base mb-8 max-w-sm mx-auto">
            Your body is your gym. Time to build something worth showing off.
          </p>
          <div className="flex justify-center mb-6">
            <ShopifyBuyButton
              productId="9097348448408"
              componentId="product-component-1777367762859"
              buttonText="Add to cart"
            />
          </div>
          <div className="mt-2">
            <Link href="/gym-domination" className="text-brand-gray-light hover:text-brand-orange text-sm transition-colors" data-hover>
              Looking for gym training? → See Gym Domination
            </Link>
          </div>
        </motion.div>
      </section>

      <Footer />
    </main>
  )
}
