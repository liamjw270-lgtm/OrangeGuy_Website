'use client'

import { motion } from 'framer-motion'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import OrangeGuyCharacter from '@/components/OrangeGuyCharacter'
import Image from 'next/image'

const timeline = [
  {
    year: 'Year 1–2',
    title: 'The Clueless Phase',
    text: 'Started like everyone else — no plan, random YouTube workouts, protein shakes I didn\'t understand. Gained nothing. Got frustrated.',
  },
  {
    year: 'Year 2–3',
    title: 'The Research Phase',
    text: 'Deep-dived into exercise science, nutrition, and programming. Tested everything — different splits, rep ranges, diets. Started seeing results but had no system.',
  },
  {
    year: 'Year 3–4',
    title: 'The System Phase',
    text: 'Built a repeatable system around progressive overload, proportions, and simplified nutrition. Results became predictable. The blueprint was born.',
  },
  {
    year: 'Year 4–5',
    title: 'The Teaching Phase',
    text: 'Shared on TikTok. People resonated. Realised the biggest problem wasn\'t effort — it was a lack of direction. That\'s why this exists.',
  },
  {
    year: 'Now',
    title: 'The Blueprint',
    text: 'The Aesthetics Blueprint packages 5+ years of tested, refined experience into two programs. Everything I wish I had on day one.',
  },
]

const values = [
  { icon: '🎯', title: 'Clarity Over Complexity', desc: 'Fitness information is overwhelming. We cut through noise and give you only what works.' },
  { icon: '📈', title: 'Results Over Aesthetics', desc: 'A beautiful program that doesn\'t work is worthless. Every element is evidence-informed.' },
  { icon: '🤝', title: 'Honesty Over Hype', desc: 'No unrealistic promises. Transformation takes time and consistency. We\'ll tell you exactly what to expect.' },
]

export default function About() {
  return (
    <main className="bg-brand-deep min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 px-5 sm:px-8 text-center relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-brand-orange/6 rounded-full blur-[100px]" />
        </div>
        <div className="max-w-3xl mx-auto relative z-10">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-brand-orange text-xs tracking-[0.3em] uppercase mb-4"
          >
            The Story
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-display text-[clamp(52px,9vw,96px)] text-brand-cream leading-none mb-6"
          >
            BEHIND<br />
            <span className="text-gradient">ORANGE GUY</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-brand-gray-light text-lg leading-relaxed"
          >
            Not a supplement company. Not a celebrity trainer. Just someone who figured
            it out — and built the resource they wish existed on day one.
          </motion.p>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-10 flex justify-center"
        >
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
            className="relative"
          >
            <Image
              src="/images/og-logo.png"
              alt="Orange Guy"
              width={320}
              height={490}
              style={{ filter: 'drop-shadow(0 10px 40px rgba(240,125,43,0.35))' }}
            />
            <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-brand-deep to-transparent pointer-events-none" />
          </motion.div>
        </motion.div>
      </section>

      {/* Story section */}
      <section className="py-20 px-5 sm:px-8 bg-brand-dark">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="prose prose-invert max-w-none"
          >
            <p className="text-brand-gray-light text-lg leading-relaxed mb-6">
              Orange Guy started exactly where you probably are right now — frustrated, confused, and surrounded by
              contradictory fitness advice. Too many programs, too many "gurus", too much noise.
            </p>
            <p className="text-brand-gray-light text-lg leading-relaxed mb-6">
              After <span className="text-brand-orange font-semibold">5+ years</span> of obsessive research, testing, and rebuilding his own physique from scratch,
              the patterns became clear. The things that actually work aren't complicated — they're just rarely
              presented in a way that's simple enough to follow.
            </p>
            <p className="text-brand-gray-light text-lg leading-relaxed">
              The Aesthetics Blueprint is the result of all that work — packaged into two clear paths,
              built for people who are serious about building a physique they're genuinely proud of.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 px-5 sm:px-8 bg-brand-deep">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <p className="text-brand-orange text-xs tracking-[0.3em] uppercase mb-3">The Journey</p>
            <h2 className="font-display text-[clamp(34px,5vw,58px)] text-brand-cream leading-none">
              5 YEARS IN 5 CHAPTERS
            </h2>
          </motion.div>

          <div className="relative">
            {/* vertical line */}
            <div className="absolute left-6 sm:left-1/2 top-0 bottom-0 w-px bg-brand-rule/30 sm:-translate-x-1/2" />

            <div className="space-y-10">
              {timeline.map((item, i) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -25 : 25 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className={`relative flex flex-col sm:flex-row gap-5 ${i % 2 === 0 ? 'sm:flex-row' : 'sm:flex-row-reverse'} pl-14 sm:pl-0`}
                >
                  {/* dot */}
                  <div className="absolute left-4.5 sm:left-1/2 top-4 w-4 h-4 rounded-full bg-brand-orange border-2 border-brand-deep sm:-translate-x-1/2 z-10" />

                  <div className={`sm:w-[calc(50%-30px)] ${i % 2 === 0 ? 'sm:text-right sm:pr-8' : 'sm:pl-8'}`}>
                    <div className="text-brand-orange font-display text-xl mb-1">{item.year}</div>
                    <div className="text-brand-cream font-bold text-base mb-2">{item.title}</div>
                    <div className="text-brand-gray-light text-sm leading-relaxed">{item.text}</div>
                  </div>
                  <div className="sm:w-[calc(50%-30px)] hidden sm:block" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-5 sm:px-8 bg-brand-cream">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <p className="text-brand-orange text-xs tracking-[0.3em] uppercase mb-3">What We Stand For</p>
            <h2 className="font-display text-[clamp(34px,5vw,58px)] text-brand-dark leading-none">THE PRINCIPLES</h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-brand-card rounded-2xl p-7 border border-brand-rule text-center hover:border-brand-orange/30 transition-all group"
                data-hover
              >
                <div className="text-4xl mb-4">{v.icon}</div>
                <h3 className="font-body font-bold text-brand-dark text-base mb-3 group-hover:text-brand-orange transition-colors">{v.title}</h3>
                <p className="text-brand-gray-mid text-sm leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission statement */}
      <section className="py-20 px-5 sm:px-8 bg-brand-deep text-center">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          <div className="text-brand-orange text-6xl mb-6">"</div>
          <blockquote className="font-display text-[clamp(24px,3.5vw,38px)] text-brand-cream leading-tight mb-6">
            I'm not trying to be a guru. I just want to give you the exact plan I wish someone had given me.
          </blockquote>
          <div className="flex items-center justify-center gap-3">
            <div className="w-8 h-px bg-brand-orange/50" />
            <span className="text-brand-orange font-semibold text-sm">@OrangeGuy</span>
            <div className="w-8 h-px bg-brand-orange/50" />
          </div>
        </motion.div>
      </section>

      <Footer />
    </main>
  )
}
