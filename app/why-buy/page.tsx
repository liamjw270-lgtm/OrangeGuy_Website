'use client'

import { motion } from 'framer-motion'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import OrangeGuyCharacter from '@/components/OrangeGuyCharacter'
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
  { icon: '✅', label: 'Beginners with zero experience' },
  { icon: '✅', label: 'Intermediates who have plateaued' },
  { icon: '✅', label: 'Anyone training without results' },
  { icon: '✅', label: 'People who want a plan, not guesswork' },
  { icon: '✅', label: 'Gym goers (Gym Domination)' },
  { icon: '✅', label: 'Home/travel trainers (Bodyweight Mastery)' },
  { icon: '❌', label: 'People who want overnight miracles' },
  { icon: '❌', label: 'Advanced competitive bodybuilders' },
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

function Check({ value }: { value: boolean | string }) {
  if (value === true) return <span className="text-green-400 text-lg">✓</span>
  if (value === 'partial') return <span className="text-yellow-400 text-lg">~</span>
  return <span className="text-red-400/70 text-lg">✗</span>
}

export default function WhyBuy() {
  return (
    <main className="bg-brand-deep min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-20 px-5 sm:px-8 text-center relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-brand-orange/6 blur-[120px] rounded-full" />
        </div>
        <div className="max-w-4xl mx-auto relative z-10">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-brand-orange text-xs tracking-[0.3em] uppercase mb-4"
          >
            The Case for the Blueprint
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-display text-[clamp(48px,8vw,90px)] text-brand-cream leading-none mb-6"
          >
            WHY THIS<br />
            <span className="text-gradient">ACTUALLY WORKS</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-brand-gray-light text-lg leading-relaxed max-w-xl mx-auto"
          >
            Not another "just trust me bro" program. Here's the honest breakdown
            of what makes this different — and who it's actually for.
          </motion.p>
        </div>
      </section>

      {/* ── WHAT MAKES IT DIFFERENT ── */}
      <section className="py-20 px-5 sm:px-8 bg-brand-cream">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <p className="text-brand-orange text-xs tracking-[0.3em] uppercase mb-3">What Sets It Apart</p>
            <h2 className="font-display text-[clamp(34px,5vw,58px)] text-brand-dark leading-none mb-4">
              WHAT MOST PROGRAMS<br />
              <span className="text-brand-orange">DON'T GIVE YOU</span>
            </h2>
            <p className="text-brand-gray-mid text-base max-w-xl mx-auto">
              Generic plans give you exercises. The Aesthetics Blueprint gives you a complete
              system with three things no free program includes:
            </p>
          </motion.div>

          {/* Three big differentiators */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-14">
            {/* 1 — Tracking table */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0 }}
              className="bg-brand-dark rounded-2xl p-8 border border-white/6 relative overflow-hidden group hover:border-brand-orange/30 transition-all"
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-brand-orange/60 group-hover:bg-brand-orange transition-colors" />
              <div className="text-brand-orange font-display text-5xl mb-4">01</div>
              <h3 className="font-body font-bold text-brand-cream text-xl mb-3">Built-In Progress Tracking Table</h3>
              <p className="text-brand-gray-light text-sm leading-relaxed mb-4">
                Every workout comes with a structured table you fill in. Log your sets, reps, and weight each session. The program shows you exactly when to add weight or reps — no guessing, no apps, no spreadsheet hunting.
              </p>
              <div className="bg-brand-deep rounded-xl p-4 font-mono text-xs text-brand-gray-light border border-white/5">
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

            {/* 2 — 3 splits */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-brand-dark rounded-2xl p-8 border border-white/6 relative overflow-hidden group hover:border-brand-orange/30 transition-all"
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-brand-orange/60 group-hover:bg-brand-orange transition-colors" />
              <div className="text-brand-orange font-display text-5xl mb-4">02</div>
              <h3 className="font-body font-bold text-brand-cream text-xl mb-3">3 Complete Training Splits Included</h3>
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
                    <div className="flex-shrink-0 w-16 h-8 bg-brand-orange/15 border border-brand-orange/30 rounded-lg flex items-center justify-center">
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

            {/* 3 — 2-7 day flexibility */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-brand-dark rounded-2xl p-8 border border-white/6 relative overflow-hidden group hover:border-brand-orange/30 transition-all"
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-brand-orange/60 group-hover:bg-brand-orange transition-colors" />
              <div className="text-brand-orange font-display text-5xl mb-4">03</div>
              <h3 className="font-body font-bold text-brand-cream text-xl mb-3">Customizable: 2 to 7 Days Per Week</h3>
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
                  <div key={days as string} className="flex items-start gap-3 py-1.5 border-b border-white/5 last:border-0">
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

          {/* Summary punch line */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-brand-orange/10 border border-brand-orange/30 rounded-2xl p-6 flex flex-col sm:flex-row items-center gap-5"
          >
            <div className="text-4xl flex-shrink-0">📋</div>
            <div>
              <div className="font-bold text-brand-dark text-base mb-1">Generic plans: here are your exercises. Good luck.</div>
              <div className="text-brand-gray-mid text-sm leading-relaxed">
                The Aesthetics Blueprint: here are three complete splits, a tracking table for every session, a progression system built in, and a schedule that works whether you have 2 days or 7. That's the difference.
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why it works */}
      <section className="py-20 px-5 sm:px-8 bg-brand-dark">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col lg:flex-row gap-14 items-center"
          >
            <div className="flex-shrink-0 relative w-[200px] h-[300px]">
              <Image src="/images/og-logo.png" alt="Orange Guy" fill className="object-contain" style={{ filter: 'drop-shadow(0 8px 25px rgba(240,125,43,0.3))' }} />
            </div>
            <div className="flex-1">
              <p className="text-brand-orange text-xs tracking-[0.3em] uppercase mb-3">The Science</p>
              <h2 className="font-display text-[clamp(34px,5vw,54px)] text-brand-cream leading-none mb-6">
                RESULTS ARE PREDICTABLE<br />
                WHEN YOU HAVE A SYSTEM
              </h2>
              <div className="space-y-4">
                {[
                  ['Progressive Overload', 'The single most important driver of muscle growth. Our programs build it in automatically — you never have to think about what weight to use.'],
                  ['Volume Management', 'Too little = no growth. Too much = no recovery. We\'ve dialled in the exact volume sweet spot per muscle group.'],
                  ['Proportional Training', 'Most programs ignore aesthetics — we program specifically for the V-taper, arm development, and the visual proportion that actually looks good.'],
                  ['Sustainable Nutrition', 'A diet you can\'t follow doesn\'t exist. We give you a nutrition framework flexible enough for real life.'],
                ].map(([title, desc], i) => (
                  <motion.div
                    key={title as string}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex gap-4"
                  >
                    <div className="w-6 h-6 rounded-full bg-brand-orange/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-brand-orange text-sm font-bold">{i + 1}</span>
                    </div>
                    <div>
                      <div className="text-brand-cream font-semibold text-sm mb-1">{title as string}</div>
                      <div className="text-brand-gray-light text-sm leading-relaxed">{desc as string}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Comparison table */}
      <section className="py-20 px-5 sm:px-8 bg-brand-deep">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-8"
          >
            <p className="text-brand-orange text-xs tracking-[0.3em] uppercase mb-3">The Honest Comparison</p>
            <h2 className="font-display text-[clamp(34px,5vw,54px)] text-brand-cream leading-none">
              BLUEPRINT vs GENERIC PLAN
            </h2>
          </motion.div>

          {/* Pushing image above table — two OGs facing off */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex justify-center mb-8"
          >
            <div className="relative max-w-sm w-full">
              <Image
                src="/images/og-pushing.png"
                alt="Blueprint vs Generic"
                width={460}
                height={260}
                className="w-full h-auto drop-shadow-xl"
                style={{ filter: 'drop-shadow(0 6px 24px rgba(240,125,43,0.3))' }}
              />
              {/* Labels under each character */}
              <div className="absolute bottom-2 left-0 right-0 flex justify-between px-4 pointer-events-none">
                <span className="bg-brand-orange/90 text-white font-bold text-[10px] tracking-widest uppercase px-2 py-1 rounded-full">BLUEPRINT</span>
                <span className="bg-brand-gray-mid/80 text-white font-bold text-[10px] tracking-widest uppercase px-2 py-1 rounded-full">GENERIC</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl overflow-hidden border border-white/8"
          >
            {/* header */}
            <div className="grid grid-cols-[1fr_auto_auto] bg-[#1f1f1f] border-b border-white/8 px-6 py-3 gap-4">
              <div className="text-brand-gray-light text-xs uppercase tracking-widest">Feature</div>
              <div className="text-brand-orange text-xs uppercase tracking-widest text-center w-24">Blueprint</div>
              <div className="text-brand-gray-light text-xs uppercase tracking-widest text-center w-24">Generic</div>
            </div>
            {comparisonRows.map((row, i) => (
              <motion.div
                key={row.feature}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className={`grid grid-cols-[1fr_auto_auto] px-6 py-4 gap-4 items-center border-b border-white/5 ${i % 2 === 0 ? 'bg-white/[0.02]' : ''}`}
              >
                <div>
                  <div className="text-brand-cream text-sm font-medium">{row.feature}</div>
                  <div className="text-brand-gray-light text-xs mt-0.5">{row.note}</div>
                </div>
                <div className="text-center w-24"><Check value={row.blueprint} /></div>
                <div className="text-center w-24"><Check value={row.generic} /></div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Who it's for */}
      <section className="py-20 px-5 sm:px-8 bg-brand-dark">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="text-brand-orange text-xs tracking-[0.3em] uppercase mb-3">Fit Check</p>
            <h2 className="font-display text-[clamp(34px,5vw,54px)] text-brand-cream leading-none">WHO IS THIS FOR?</h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-2xl mx-auto">
            {forWho.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="flex items-center gap-3 bg-brand-deep rounded-xl px-5 py-4 border border-white/6"
              >
                <span className="text-lg">{item.icon}</span>
                <span className="text-brand-gray-light text-sm">{item.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Objections */}
      <section className="py-20 px-5 sm:px-8 bg-brand-cream">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="text-brand-orange text-xs tracking-[0.3em] uppercase mb-3">Objections Addressed</p>
            <h2 className="font-display text-[clamp(34px,5vw,54px)] text-brand-dark leading-none">
              "BUT WHAT ABOUT..."
            </h2>
          </motion.div>

          <div className="space-y-4">
            {objections.map((o, i) => (
              <motion.div
                key={o.q}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-brand-card rounded-2xl p-7 border border-brand-rule hover:border-brand-orange/30 transition-colors group"
                data-hover
              >
                <div className="font-bold text-brand-dark text-base mb-3 group-hover:text-brand-orange transition-colors">{o.q}</div>
                <div className="text-brand-gray-mid text-sm leading-relaxed">{o.a}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-5 sm:px-8 bg-brand-deep text-center relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-b from-brand-orange/5 to-transparent" />
        </div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-xl mx-auto relative z-10"
        >
          <div className="relative w-36 h-44 mx-auto mb-6">
            <Image src="/images/og-flexing.png" alt="Orange Guy" fill className="object-contain" style={{ filter: 'drop-shadow(0 8px 25px rgba(240,125,43,0.4))' }} />
          </div>
          <h2 className="font-display text-[clamp(38px,6vw,68px)] text-brand-cream leading-none mb-4">
            STILL ON THE FENCE?
          </h2>
          <p className="text-brand-gray-light text-base mb-10 leading-relaxed">
            Stop searching for the perfect moment. Pick a path, follow the blueprint, and start building the physique you've been putting off.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/bodyweight-mastery" data-hover>
              <motion.div
                whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(240,125,43,0.5)' }}
                whileTap={{ scale: 0.97 }}
                className="bg-brand-orange text-white font-display text-xl px-8 py-4 rounded-2xl tracking-wider cursor-pointer"
              >
                BODYWEIGHT MASTERY →
              </motion.div>
            </Link>
            <Link href="/gym-domination" data-hover>
              <motion.div
                whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(255,179,71,0.4)' }}
                whileTap={{ scale: 0.97 }}
                className="border-2 border-[#FFB347]/50 text-[#FFB347] font-display text-xl px-8 py-4 rounded-2xl tracking-wider hover:border-[#FFB347] transition-colors cursor-pointer"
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
