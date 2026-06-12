'use client'

import { motion } from 'framer-motion'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Image from 'next/image'
import Link from 'next/link'

const comparisonRows = [
  { feature: 'Structured progression', blueprint: true, generic: false, note: 'Auto-advancing overload every week' },
  { feature: 'Aesthetics-focused', blueprint: true, generic: false, note: 'Proportion & V-taper programming' },
  { feature: 'Nutrition integration', blueprint: true, generic: 'partial', note: 'Simple, actionable eating guide' },
  { feature: 'Beginner-friendly', blueprint: true, generic: true, note: 'Regressions for every exercise' },
  { feature: 'Deload protocols', blueprint: true, generic: false, note: 'Recovery built into the schedule' },
  { feature: 'Plateau solutions', blueprint: true, generic: false, note: 'Specialisation blocks included' },
  { feature: 'Exercise demonstrations', blueprint: true, generic: 'partial', note: 'Video link for every movement' },
  { feature: 'Lifestyle integration', blueprint: true, generic: false, note: 'Travel, holiday & life modifications' },
]

const forWho = [
  { icon: '✅', label: 'Beginners with zero experience', yes: true },
  { icon: '✅', label: 'Intermediates who have plateaued', yes: true },
  { icon: '✅', label: 'Anyone training without results', yes: true },
  { icon: '✅', label: 'People who want a plan, not guesswork', yes: true },
  { icon: '✅', label: 'Gym goers (Gym Domination)', yes: true },
  { icon: '✅', label: 'Home/travel trainers (Bodyweight Mastery)', yes: true },
  { icon: '❌', label: 'People who want overnight miracles', yes: false },
  { icon: '❌', label: 'Advanced competitive bodybuilders', yes: false },
]

const objections = [
  {
    q: '"I can find free workouts online"',
    a: 'Free workouts give you exercises. This program gives you a system — progression, periodisation, deloads, nutrition, and symmetry work all working together. The difference is results vs. random movement.',
  },
  {
    q: '"Will this work for my body type?"',
    a: 'The program is built around universal principles of muscle growth. Whether you\'re an ectomorph, mesomorph or endomorph — progressive overload, sufficient volume and nutrition work for everyone.',
  },
  {
    q: '"I tried programs before and they didn\'t work"',
    a: 'Most programs fail because they lack progression logic — they give you workouts but not a system. Our programs have automatic overload built in so you\'re always pushing forward.',
  },
  {
    q: '"What if I don\'t have time?"',
    a: 'Workouts are 45–60 minutes. 3 days per week is enough to see significant results. We have schedule modifications for even the busiest people.',
  },
]

const TICKER = ['THE HONEST BREAKDOWN', 'NO HYPE', 'NO BS', 'JUST FACTS']

function Check({ value }: { value: boolean | string }) {
  if (value === true) return <span className="text-green-600 text-xl font-bold">✓</span>
  if (value === 'partial') return <span className="text-yellow-600 text-xl font-bold">~</span>
  return <span className="text-red-500/80 text-xl font-bold">✗</span>
}

export default function WhyBuy() {
  return (
    <main className="bg-brand-cream min-h-screen">
      <Navbar />

      {/* ── Hero ── */}
      <section className="relative pt-14 sm:pt-20 pb-0 text-center overflow-hidden bg-brand-cream">
        <div className="blob absolute -top-16 right-1/4 w-[420px] h-[420px] bg-brand-orange/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute inset-0 grain opacity-[0.04] pointer-events-none" />

        <div className="max-w-4xl mx-auto px-5 sm:px-8 relative z-10 pb-10">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 bg-brand-dark text-brand-cream text-[10px] sm:text-xs font-bold tracking-[0.25em] uppercase px-4 py-2 rounded-full mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-brand-orange animate-pulse" />
            The Case for the Blueprint
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-display leading-[0.85] text-brand-dark mb-6"
            style={{ fontSize: 'clamp(56px, 12vw, 110px)' }}
          >
            WHY THIS
            <br />
            <span className="text-gradient">ACTUALLY WORKS</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="text-brand-gray-mid text-base sm:text-lg leading-relaxed max-w-xl mx-auto"
          >
            Not another "just trust me bro" program. Here's the honest breakdown
            of what makes this different — and who it's actually for.
          </motion.p>
        </div>

        {/* marquee divider */}
        <div className="bg-brand-dark py-3 rotate-1 scale-[1.02]">
          <div className="marquee-track marquee-track-fast">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex items-center flex-shrink-0" aria-hidden={copy === 1}>
                {TICKER.concat(TICKER).map((item, i) => (
                  <span key={`${copy}-${i}`} className="flex items-center">
                    <span className={`font-display text-lg sm:text-xl tracking-[0.2em] px-5 ${i % 2 === 0 ? 'text-brand-cream' : 'text-brand-orange'}`}>{item}</span>
                    <span className="text-brand-orange">✦</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── What most programs don't give you ── */}
      <section className="py-20 px-5 sm:px-8 bg-brand-cream">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <p className="text-brand-orange text-xs tracking-[0.3em] uppercase mb-3">What Sets It Apart</p>
            <h2 className="font-display text-[clamp(40px,8vw,68px)] text-brand-dark leading-[0.9] mb-4">
              WHAT MOST PROGRAMS
              <br />
              <span className="text-stroke">DON'T GIVE YOU</span>
            </h2>
            <p className="text-brand-gray-mid text-base max-w-xl mx-auto">
              Generic plans give you exercises. The Aesthetics Blueprint gives you a complete
              system with three things no free program includes:
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-14">
            {/* 01 — Tracking table */}
            <motion.div
              initial={{ opacity: 0, y: 40, rotate: -1.5 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ type: 'spring', stiffness: 80 }}
              className="bg-brand-dark rounded-3xl p-7 sm:p-8 border-2 border-brand-dark relative overflow-hidden card-lift"
            >
              <span className="absolute top-4 right-5 font-display text-stroke-orange text-6xl opacity-40 leading-none select-none" aria-hidden>01</span>
              <h3 className="font-display text-brand-cream text-2xl sm:text-3xl tracking-wide mb-3 pr-12">Built-In Progress Tracking Table</h3>
              <p className="text-brand-gray-light text-sm leading-relaxed mb-4">
                Every workout comes with a structured table you fill in. Log your sets, reps, and weight each session. The program shows you exactly when to add weight or reps — no guessing, no apps, no spreadsheet hunting.
              </p>
              <div className="bg-brand-deep rounded-xl p-4 font-mono text-xs text-brand-gray-light border border-white/10">
                <div className="text-brand-orange mb-2 font-bold">Session 1 — Push A</div>
                <div className="grid grid-cols-4 gap-1 text-center text-[10px] mb-1 text-brand-gray-mid uppercase tracking-widest">
                  <span>Exercise</span><span>Set 1</span><span>Set 2</span><span>Set 3</span>
                </div>
                <div className="grid grid-cols-4 gap-1 text-center text-[10px]">
                  <span className="text-left">Bench Press</span><span>8×80kg</span><span>8×80kg</span><span>7×80kg</span>
                </div>
                <div className="grid grid-cols-4 gap-1 text-center text-[10px]">
                  <span className="text-left">OHP</span><span>10×50kg</span><span>9×50kg</span><span>9×50kg</span>
                </div>
                <div className="mt-2 text-brand-orange text-[10px]">→ Next week: try 82.5kg on bench</div>
              </div>
            </motion.div>

            {/* 02 — 3 splits */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: 0.1, type: 'spring', stiffness: 80 }}
              className="bg-brand-dark rounded-3xl p-7 sm:p-8 border-2 border-brand-dark relative overflow-hidden card-lift"
            >
              <span className="absolute top-4 right-5 font-display text-stroke-orange text-6xl opacity-40 leading-none select-none" aria-hidden>02</span>
              <h3 className="font-display text-brand-cream text-2xl sm:text-3xl tracking-wide mb-3 pr-12">3 Complete Training Splits Included</h3>
              <p className="text-brand-gray-light text-sm leading-relaxed mb-5">
                Most programs give you one rigid plan. The Blueprint includes three fully programmed splits so you always have the right option no matter your schedule or goal.
              </p>
              <div className="space-y-3">
                {[
                  { name: 'PPL', days: '6-Day', desc: 'Push / Pull / Legs — the classic aesthetic split. Max frequency, max volume.' },
                  { name: 'Upper / Lower', days: '4-Day', desc: 'Strength + hypertrophy balance. Great for building size and strength together.' },
                  { name: 'Full Body', days: '3-Day', desc: 'Hit everything, three times per week. Surprisingly effective and time-efficient.' },
                ].map((s) => (
                  <div key={s.name} className="flex gap-3">
                    <div className="flex-shrink-0 w-16 h-8 bg-brand-orange/15 border border-brand-orange/40 rounded-lg flex items-center justify-center">
                      <span className="text-brand-orange text-[10px] font-bold">{s.days}</span>
                    </div>
                    <div>
                      <div className="text-brand-cream text-sm font-semibold">{s.name}</div>
                      <div className="text-brand-gray-light text-xs leading-snug">{s.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* 03 — flexibility */}
            <motion.div
              initial={{ opacity: 0, y: 40, rotate: 1.5 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 80 }}
              className="bg-brand-dark rounded-3xl p-7 sm:p-8 border-2 border-brand-dark relative overflow-hidden card-lift"
            >
              <span className="absolute top-4 right-5 font-display text-stroke-orange text-6xl opacity-40 leading-none select-none" aria-hidden>03</span>
              <h3 className="font-display text-brand-cream text-2xl sm:text-3xl tracking-wide mb-3 pr-12">Customizable: 2 to 7 Days Per Week</h3>
              <p className="text-brand-gray-light text-sm leading-relaxed mb-5">
                Your schedule shouldn't stop your progress. The Blueprint adapts — pick the split that matches your life right now. No excuses, no falling off.
              </p>
              <div className="space-y-2">
                {[
                  ['2–3 days', 'Full Body split', 'Perfect for busy weeks or travel'],
                  ['4 days', 'Upper / Lower', 'Balanced strength & size focus'],
                  ['5–6 days', 'PPL', 'Maximum gains, full commitment'],
                  ['7 days', 'PPL + active recovery', 'For the obsessed'],
                ].map(([days, split, note]) => (
                  <div key={days as string} className="flex items-start gap-3 py-1.5 border-b border-white/10 last:border-0">
                    <span className="text-brand-orange font-bold text-xs w-14 flex-shrink-0 mt-0.5">{days}</span>
                    <div>
                      <span className="text-brand-cream text-xs font-semibold">{split}</span>
                      <span className="text-brand-gray-light text-xs ml-2">— {note}</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* punch line */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-brand-orange rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-5 border-2 border-brand-dark"
          >
            <div className="text-5xl flex-shrink-0">📋</div>
            <div>
              <div className="font-display text-white text-xl sm:text-2xl tracking-wide mb-1">GENERIC PLANS: "HERE ARE YOUR EXERCISES. GOOD LUCK."</div>
              <div className="text-white/90 text-sm leading-relaxed">
                The Aesthetics Blueprint: three complete splits, a tracking table for every session, a progression system built in, and a schedule that works whether you have 2 days or 7. That's the difference.
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── The Science ── */}
      <section className="py-20 px-5 sm:px-8 bg-brand-dark relative overflow-hidden">
        <div className="absolute inset-0 grain opacity-[0.05] pointer-events-none" />
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="flex flex-col lg:flex-row gap-14 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="flex-shrink-0 relative"
            >
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                className="relative w-[200px] h-[300px]"
              >
                <Image src="/images/og-logo.png" alt="Orange Guy" fill className="object-contain" style={{ filter: 'drop-shadow(0 8px 25px rgba(240,125,43,0.4))' }} />
              </motion.div>
            </motion.div>
            <div className="flex-1">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <p className="text-brand-orange text-xs tracking-[0.3em] uppercase mb-3">The Science</p>
                <h2 className="font-display text-[clamp(38px,7vw,60px)] text-brand-cream leading-[0.9] mb-8">
                  RESULTS ARE PREDICTABLE
                  <br />
                  <span className="text-gradient">WHEN YOU HAVE A SYSTEM</span>
                </h2>
              </motion.div>
              <div className="space-y-5">
                {[
                  ['Progressive Overload', 'The single most important driver of muscle growth. Our programs build it in automatically — you never have to think about what weight to use.'],
                  ['Volume Management', 'Too little = no growth. Too much = no recovery. We\'ve dialled in the exact volume sweet spot per muscle group.'],
                  ['Proportional Training', 'Most programs ignore aesthetics — we program specifically for the V-taper, arm development, and the visual proportion that actually looks good.'],
                  ['Sustainable Nutrition', 'A diet you can\'t follow doesn\'t exist. We give you a nutrition framework flexible enough for real life.'],
                ].map(([title, desc], i) => (
                  <motion.div
                    key={title as string}
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, type: 'spring', stiffness: 90 }}
                    className="flex gap-4"
                  >
                    <span className="font-display text-stroke-orange text-4xl leading-none flex-shrink-0 w-12" aria-hidden>0{i + 1}</span>
                    <div>
                      <div className="text-brand-cream font-bold text-base mb-1">{title as string}</div>
                      <div className="text-brand-gray-light text-sm leading-relaxed">{desc as string}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Comparison table ── */}
      <section className="py-20 px-5 sm:px-8 bg-brand-cream">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="text-brand-orange text-xs tracking-[0.3em] uppercase mb-3">The Honest Comparison</p>
            <h2 className="font-display text-[clamp(38px,8vw,64px)] text-brand-dark leading-[0.9]">
              BLUEPRINT <span className="text-stroke">vs</span> GENERIC
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl overflow-hidden border-2 border-brand-dark bg-brand-card"
          >
            <div className="grid grid-cols-[1fr_auto_auto] bg-brand-dark px-5 sm:px-6 py-4 gap-3">
              <div className="text-brand-gray-light text-xs uppercase tracking-widest">Feature</div>
              <div className="text-brand-orange text-xs uppercase tracking-widest text-center w-20 sm:w-24 font-bold">Blueprint</div>
              <div className="text-brand-gray-light text-xs uppercase tracking-widest text-center w-20 sm:w-24">Generic</div>
            </div>
            {comparisonRows.map((row, i) => (
              <motion.div
                key={row.feature}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className={`grid grid-cols-[1fr_auto_auto] px-5 sm:px-6 py-4 gap-3 items-center border-b border-brand-rule last:border-0 ${i % 2 === 0 ? 'bg-white/50' : ''}`}
              >
                <div>
                  <div className="text-brand-dark text-sm font-semibold">{row.feature}</div>
                  <div className="text-brand-gray-mid text-xs mt-0.5">{row.note}</div>
                </div>
                <div className="text-center w-20 sm:w-24"><Check value={row.blueprint} /></div>
                <div className="text-center w-20 sm:w-24"><Check value={row.generic} /></div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Who it's for ── */}
      <section className="py-20 px-5 sm:px-8 bg-brand-dark relative overflow-hidden">
        <div className="blob absolute -top-20 left-10 w-[350px] h-[350px] bg-brand-orange/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="max-w-4xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="text-brand-orange text-xs tracking-[0.3em] uppercase mb-3">Fit Check</p>
            <h2 className="font-display text-[clamp(40px,8vw,64px)] text-brand-cream leading-[0.9]">
              WHO IS THIS <span className="text-gradient">FOR?</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-2xl mx-auto">
            {forWho.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, type: 'spring', stiffness: 120 }}
                className={`flex items-center gap-3 rounded-2xl px-5 py-4 border-2 ${
                  item.yes
                    ? 'bg-brand-cream border-brand-dark'
                    : 'bg-transparent border-brand-gray-mid/40 opacity-70'
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                <span className={`text-sm font-medium ${item.yes ? 'text-brand-dark' : 'text-brand-gray-light line-through'}`}>{item.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Objections ── */}
      <section className="py-20 px-5 sm:px-8 bg-brand-cream">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="text-brand-orange text-xs tracking-[0.3em] uppercase mb-3">Objections Addressed</p>
            <h2 className="font-display text-[clamp(40px,8vw,64px)] text-brand-dark leading-[0.9]">
              "BUT WHAT <span className="text-stroke">ABOUT..."</span>
            </h2>
          </motion.div>

          <div className="space-y-4">
            {objections.map((o, i) => (
              <motion.div
                key={o.q}
                initial={{ opacity: 0, y: 20, rotate: i % 2 === 0 ? -0.5 : 0.5 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, type: 'spring', stiffness: 90 }}
                className="bg-brand-card rounded-2xl p-6 sm:p-7 border-2 border-brand-dark card-lift"
              >
                <div className="font-display text-brand-dark text-xl sm:text-2xl tracking-wide mb-3">{o.q}</div>
                <div className="text-brand-gray-mid text-sm leading-relaxed">{o.a}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className="py-20 sm:py-24 px-5 sm:px-8 bg-brand-dark text-center relative overflow-hidden">
        <div className="blob absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-brand-orange/12 rounded-full blur-[120px] pointer-events-none" />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-xl mx-auto relative z-10"
        >
          <div className="relative w-36 h-48 mx-auto mb-6">
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="relative w-full h-full"
            >
              <Image src="/images/og-flexing.png" alt="Orange Guy" fill className="object-contain" style={{ filter: 'drop-shadow(0 8px 25px rgba(240,125,43,0.45))' }} />
            </motion.div>
          </div>
          <h2 className="font-display text-[clamp(44px,9vw,76px)] text-brand-cream leading-[0.9] mb-4">
            STILL ON <span className="text-gradient">THE FENCE?</span>
          </h2>
          <p className="text-brand-gray-light text-base mb-10 leading-relaxed">
            Stop searching for the perfect moment. Pick a path, follow the blueprint, and start building the physique you've been putting off.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/bodyweight-mastery">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                className="btn-shine bg-brand-orange text-white font-display text-xl px-8 py-4 rounded-2xl tracking-wider cursor-pointer orange-glow-sm"
              >
                BODYWEIGHT MASTERY →
              </motion.div>
            </Link>
            <Link href="/gym-domination">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                className="border-2 border-[#FFB347] text-[#FFB347] font-display text-xl px-8 py-4 rounded-2xl tracking-wider hover:bg-[#FFB347] hover:text-brand-dark transition-colors cursor-pointer"
              >
                GYM DOMINATION →
              </motion.div>
            </Link>
          </div>
        </motion.div>
      </section>

      <Footer />
    </main>
  )
}
