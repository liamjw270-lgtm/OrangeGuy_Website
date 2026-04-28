'use client'

import { motion } from 'framer-motion'

const testimonials = [
  {
    name: 'Jake M.',
    age: 23,
    program: 'Gym Domination',
    quote: "I'd been going to the gym for 2 years with nothing to show. 12 weeks on this program and people started asking me if I compete. The structure changes everything.",
    result: '14kg muscle gain',
    stars: 5,
  },
  {
    name: 'Sam R.',
    age: 19,
    program: 'Bodyweight Mastery',
    quote: "No gym, no excuses. Did this from my bedroom. First time ever having visible abs. Orange Guy keeps it fun and the progressions actually make sense.",
    result: 'First ever abs',
    stars: 5,
  },
  {
    name: 'Marcus T.',
    age: 27,
    program: 'Gym Domination',
    quote: "Finally fixed my imbalances. My left side always lagged behind — the symmetry work in this program is something I've never seen in a generic plan.",
    result: 'Fixed asymmetry',
    stars: 5,
  },
  {
    name: 'Luca V.',
    age: 21,
    program: 'Bodyweight Mastery',
    quote: "Travelling full time so the gym was never consistent. Bodyweight Mastery gave me a system that works in any hotel room. Never been in better shape.",
    result: 'Best shape of his life',
    stars: 5,
  },
  {
    name: 'Ethan K.',
    age: 25,
    program: 'Gym Domination',
    quote: "The nutrition section alone was worth it. Simple, practical, no calorie obsessing. I just follow the guidelines and the results come.",
    result: '8% body fat',
    stars: 5,
  },
  {
    name: 'Noah B.',
    age: 18,
    program: 'Bodyweight Mastery',
    quote: "Started as a complete beginner. The progressions are so well thought out — I never felt lost or overwhelmed. 6 months later I can do muscle ups.",
    result: 'Muscle-up unlocked',
    stars: 5,
  },
]

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M7 1l1.545 3.09L12 4.635l-2.5 2.43.59 3.435L7 8.91l-3.09 1.59L4.5 7.065 2 4.635l3.455-.545Z" fill="#F07D2B" />
        </svg>
      ))}
    </div>
  )
}

export default function Testimonials() {
  return (
    <section className="py-24 bg-brand-deep relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-px bg-gradient-to-r from-transparent via-brand-orange/30 to-transparent" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-px bg-gradient-to-r from-transparent via-brand-orange/30 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="text-brand-orange font-body text-xs tracking-[0.3em] uppercase mb-3">Social Proof</p>
          <h2 className="font-display text-[clamp(38px,6vw,68px)] text-brand-cream leading-none mb-4">
            REAL PEOPLE.<br />
            <span className="text-gradient">REAL RESULTS.</span>
          </h2>
          <p className="text-brand-gray-light text-base max-w-md mx-auto">
            These aren't paid actors. These are people who followed the blueprint.
          </p>
        </motion.div>

        {/* Testimonial grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.55 }}
              className="bg-[#1f1f1f] rounded-2xl p-6 border border-white/6 hover:border-brand-orange/25 transition-all duration-300 group"
              data-hover
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    {/* Avatar placeholder */}
                    <div className="w-10 h-10 rounded-full bg-brand-orange/20 flex items-center justify-center text-brand-orange font-bold text-sm">
                      {t.name[0]}
                    </div>
                    <div>
                      <div className="text-brand-cream font-semibold text-sm">{t.name}</div>
                      <div className="text-brand-gray-light text-xs">Age {t.age}</div>
                    </div>
                  </div>
                  <Stars count={t.stars} />
                </div>
                <span
                  className="text-[10px] font-bold tracking-widest uppercase px-2 py-1 rounded-full"
                  style={{
                    background: t.program === 'Gym Domination' ? 'rgba(255,179,71,0.15)' : 'rgba(240,125,43,0.15)',
                    color: t.program === 'Gym Domination' ? '#FFB347' : '#F07D2B',
                  }}
                >
                  {t.program}
                </span>
              </div>

              <p className="text-brand-gray-light text-sm leading-relaxed mb-4 group-hover:text-brand-cream transition-colors">
                "{t.quote}"
              </p>

              <div className="flex items-center gap-2 pt-4 border-t border-white/5">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M8 1l1.855 3.71L14 5.416l-3 2.916.708 4.126L8 10.354l-3.708 2.108L5 8.332 2 5.416l4.145-.706Z" fill="#F07D2B" opacity="0.7"/>
                </svg>
                <span className="text-brand-orange text-xs font-semibold">{t.result}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* TikTok CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <TikTokButton />
          <div className="text-brand-gray-light text-sm text-center">
            Follow <span className="text-brand-orange font-semibold">@gymbro_orangeguy</span> for daily content
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function TikTokButton() {
  return (
    <motion.a
      href="https://tiktok.com/@gymbro_orangeguy"
      target="_blank"
      rel="noopener noreferrer"
      data-hover
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.96 }}
      className="flex items-center gap-3 bg-[#1A1A1A] border-2 border-white/10 hover:border-brand-orange/40 rounded-full px-6 py-3 transition-all"
    >
      {/* TikTok icon */}
      <svg width="20" height="20" viewBox="0 0 48 48" fill="none">
        <path d="M41.2 19.6c-3.8 0-7.3-1.2-10.2-3.3v15c0 7.9-6.5 14.3-14.5 14.3S2 39.2 2 31.3 8.5 17 16.5 17c.8 0 1.5.1 2.3.2v8.1c-.7-.2-1.5-.4-2.3-.4-3.5 0-6.3 2.8-6.3 6.3s2.8 6.3 6.3 6.3 6.3-2.8 6.3-6.3V4h8.2c.9 5.2 5.2 9.2 10.2 9.6v6z" fill="#F07D2B"/>
      </svg>
      <span className="text-brand-cream font-semibold text-sm">@gymbro_orangeguy</span>
    </motion.a>
  )
}
