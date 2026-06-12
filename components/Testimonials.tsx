'use client'

import { motion } from 'framer-motion'

const testimonials = [
  {
    name: 'Jake M.',
    age: 23,
    program: 'Gym Domination',
    quote: "I'd been going to the gym for 2 years with nothing to show. 12 weeks on this program and people started asking me if I compete. The structure changes everything.",
    result: '14kg muscle gain',
  },
  {
    name: 'Sam R.',
    age: 19,
    program: 'Bodyweight Mastery',
    quote: "No gym, no excuses. Did this from my bedroom. First time ever having visible abs. Orange Guy keeps it fun and the progressions actually make sense.",
    result: 'First ever abs',
  },
  {
    name: 'Marcus T.',
    age: 27,
    program: 'Gym Domination',
    quote: "Finally fixed my imbalances. My left side always lagged behind — the symmetry work in this program is something I've never seen in a generic plan.",
    result: 'Fixed asymmetry',
  },
  {
    name: 'Luca V.',
    age: 21,
    program: 'Bodyweight Mastery',
    quote: "Travelling full time so the gym was never consistent. Bodyweight Mastery gave me a system that works in any hotel room. Never been in better shape.",
    result: 'Best shape of his life',
  },
  {
    name: 'Ethan K.',
    age: 25,
    program: 'Gym Domination',
    quote: "The nutrition section alone was worth it. Simple, practical, no calorie obsessing. I just follow the guidelines and the results come.",
    result: '8% body fat',
  },
  {
    name: 'Noah B.',
    age: 18,
    program: 'Bodyweight Mastery',
    quote: "Started as a complete beginner. The progressions are so well thought out — I never felt lost or overwhelmed. 6 months later I can do muscle ups.",
    result: 'Muscle-up unlocked',
  },
]

function Stars() {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="13" height="13" viewBox="0 0 14 14" fill="none">
          <path d="M7 1l1.545 3.09L12 4.635l-2.5 2.43.59 3.435L7 8.91l-3.09 1.59L4.5 7.065 2 4.635l3.455-.545Z" fill="#F07D2B" />
        </svg>
      ))}
    </div>
  )
}

function TCard({ t }: { t: (typeof testimonials)[number] }) {
  const isGym = t.program === 'Gym Domination'
  return (
    <div className="w-[300px] sm:w-[360px] flex-shrink-0 bg-brand-card rounded-2xl p-5 sm:p-6 border-2 border-brand-dark/90 mx-2.5 select-none">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-full bg-brand-orange/20 border border-brand-orange/40 flex items-center justify-center text-brand-orange font-bold text-sm">
            {t.name[0]}
          </div>
          <div>
            <div className="text-brand-dark font-bold text-sm">{t.name}</div>
            <div className="text-brand-gray-mid text-xs">Age {t.age}</div>
          </div>
        </div>
        <span
          className="text-[9px] font-bold tracking-widest uppercase px-2 py-1 rounded-full whitespace-nowrap"
          style={{
            background: isGym ? 'rgba(255,179,71,0.18)' : 'rgba(240,125,43,0.15)',
            color: isGym ? '#C77818' : '#F07D2B',
          }}
        >
          {t.program}
        </span>
      </div>
      <Stars />
      <p className="text-brand-gray-mid text-sm leading-relaxed mt-3 mb-4">"{t.quote}"</p>
      <div className="flex items-center gap-2 pt-3 border-t border-brand-rule">
        <span className="text-brand-orange">★</span>
        <span className="text-brand-orange text-xs font-bold tracking-wide uppercase">{t.result}</span>
      </div>
    </div>
  )
}

export default function Testimonials() {
  const rowA = [...testimonials, ...testimonials]
  const rowB = [...testimonials.slice(3), ...testimonials.slice(0, 3), ...testimonials.slice(3), ...testimonials.slice(0, 3)]

  return (
    <section className="py-20 sm:py-24 bg-brand-cream relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10 mb-10 sm:mb-14">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-brand-orange font-body text-xs tracking-[0.3em] uppercase mb-3">Social Proof</p>
          <h2 className="font-display text-[clamp(44px,10vw,84px)] text-brand-dark leading-[0.9] mb-4">
            REAL PEOPLE.
            <br />
            <span className="text-gradient">REAL RESULTS.</span>
          </h2>
          <p className="text-brand-gray-mid text-base max-w-md mx-auto">
            These aren't paid actors. These are people who followed the blueprint.
          </p>
        </motion.div>
      </div>

      {/* Marquee rows — opposite directions */}
      <div className="relative space-y-5">
        {/* edge fades */}
        <div className="absolute inset-y-0 left-0 w-12 sm:w-24 bg-gradient-to-r from-brand-cream to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-12 sm:w-24 bg-gradient-to-l from-brand-cream to-transparent z-10 pointer-events-none" />

        <div className="overflow-hidden">
          <div className="marquee-track">
            {rowA.map((t, i) => <TCard key={`a-${i}`} t={t} />)}
          </div>
        </div>
        <div className="overflow-hidden">
          <div className="marquee-track marquee-track-reverse">
            {rowB.map((t, i) => <TCard key={`b-${i}`} t={t} />)}
          </div>
        </div>
      </div>

      {/* TikTok CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 px-5"
      >
        <motion.a
          href="https://tiktok.com/@gymbro_orangeguy"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.96 }}
          className="flex items-center gap-3 bg-brand-dark rounded-full px-6 py-3.5"
        >
          <svg width="20" height="20" viewBox="0 0 48 48" fill="none">
            <path d="M41.2 19.6c-3.8 0-7.3-1.2-10.2-3.3v15c0 7.9-6.5 14.3-14.5 14.3S2 39.2 2 31.3 8.5 17 16.5 17c.8 0 1.5.1 2.3.2v8.1c-.7-.2-1.5-.4-2.3-.4-3.5 0-6.3 2.8-6.3 6.3s2.8 6.3 6.3 6.3 6.3-2.8 6.3-6.3V4h8.2c.9 5.2 5.2 9.2 10.2 9.6v6z" fill="#F07D2B"/>
          </svg>
          <span className="text-brand-cream font-semibold text-sm">@gymbro_orangeguy</span>
        </motion.a>
        <div className="text-brand-gray-mid text-sm text-center">
          Follow <span className="text-brand-orange font-semibold">@gymbro_orangeguy</span> for daily content
        </div>
      </motion.div>
    </section>
  )
}
