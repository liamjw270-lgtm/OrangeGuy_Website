'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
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

const TICKER = ['THE STORY', '5+ YEARS', 'TESTED', 'REFINED', 'PROVEN']

export default function About() {
  const lineRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: lineRef, offset: ['start 0.8', 'end 0.6'] })
  const lineScale = useSpring(scrollYProgress, { stiffness: 100, damping: 28 })

  return (
    <main className="bg-brand-cream min-h-screen">
      <Navbar />

      {/* ── Hero ── */}
      <section className="relative pt-14 sm:pt-20 pb-0 overflow-hidden bg-brand-cream text-center">
        <div className="blob absolute -top-16 left-1/4 w-[420px] h-[420px] bg-brand-orange/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute inset-0 grain opacity-[0.04] pointer-events-none" />

        <div className="max-w-3xl mx-auto px-5 sm:px-8 relative z-10">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 bg-brand-dark text-brand-cream text-[10px] sm:text-xs font-bold tracking-[0.25em] uppercase px-4 py-2 rounded-full mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-brand-orange animate-pulse" />
            The Story
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-display leading-[0.85] text-brand-dark mb-6"
            style={{ fontSize: 'clamp(60px, 14vw, 120px)' }}
          >
            BEHIND
            <br />
            <span className="text-gradient">ORANGE GUY</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="text-brand-gray-mid text-base sm:text-lg leading-relaxed max-w-xl mx-auto"
          >
            Not a supplement company. Not a celebrity trainer. Just someone who figured
            it out — and built the resource they wish existed on day one.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.35 }}
          className="mt-8 flex justify-center relative z-10"
        >
          <div className="absolute inset-x-0 top-2 flex justify-center pointer-events-none select-none" aria-hidden>
            <span className="font-display text-stroke-orange opacity-25 leading-none" style={{ fontSize: 'clamp(80px,16vw,150px)' }}>OG</span>
          </div>
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
            className="relative"
          >
            <Image
              src="/images/og-logo.png"
              alt="Orange Guy"
              width={300}
              height={460}
              priority
              className="w-[230px] sm:w-[300px] h-auto"
              style={{ filter: 'drop-shadow(0 14px 40px rgba(240,125,43,0.35))' }}
            />
            <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-brand-cream to-transparent pointer-events-none" />
          </motion.div>
        </motion.div>

        {/* marquee divider */}
        <div className="bg-brand-dark py-3 -rotate-1 scale-[1.02] mt-2">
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

      {/* ── Story ── */}
      <section className="py-20 px-5 sm:px-8 bg-brand-dark relative overflow-hidden">
        <div className="absolute inset-0 grain opacity-[0.05] pointer-events-none" />
        <div className="max-w-3xl mx-auto relative z-10">
          {[
            <>Orange Guy started exactly where you probably are right now — <span className="text-brand-orange font-semibold">frustrated, confused</span>, and surrounded by contradictory fitness advice. Too many programs, too many "gurus", too much noise.</>,
            <>After <span className="text-brand-orange font-semibold">5+ years</span> of obsessive research, testing, and rebuilding his own physique from scratch, the patterns became clear. The things that actually work aren't complicated — they're just rarely presented in a way that's simple enough to follow.</>,
            <>The Aesthetics Blueprint is the result of all that work — packaged into <span className="text-brand-orange font-semibold">two clear paths</span>, built for people who are serious about building a physique they're genuinely proud of.</>,
          ].map((para, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="text-brand-gray-light text-lg sm:text-xl leading-relaxed mb-7 last:mb-0"
            >
              {para}
            </motion.p>
          ))}
        </div>
      </section>

      {/* ── Timeline ── */}
      <section className="py-20 px-5 sm:px-8 bg-brand-cream">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <p className="text-brand-orange text-xs tracking-[0.3em] uppercase mb-3">The Journey</p>
            <h2 className="font-display text-[clamp(44px,9vw,72px)] text-brand-dark leading-[0.9]">
              5 YEARS IN
              <br />
              <span className="text-stroke">5 CHAPTERS</span>
            </h2>
          </motion.div>

          <div ref={lineRef} className="relative">
            {/* track + scroll-driven progress line */}
            <div className="absolute left-6 sm:left-1/2 top-0 bottom-0 w-[3px] bg-brand-rule sm:-translate-x-1/2 rounded-full" />
            <motion.div
              style={{ scaleY: lineScale }}
              className="absolute left-6 sm:left-1/2 top-0 bottom-0 w-[3px] bg-brand-orange sm:-translate-x-1/2 origin-top rounded-full"
            />

            <div className="space-y-10">
              {timeline.map((item, i) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ type: 'spring', stiffness: 80 }}
                  className={`relative flex flex-col sm:flex-row gap-5 ${i % 2 === 0 ? 'sm:flex-row' : 'sm:flex-row-reverse'} pl-14 sm:pl-0`}
                >
                  {/* dot */}
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: 'spring', stiffness: 300, delay: 0.2 }}
                    className="absolute left-[17px] sm:left-1/2 top-3 w-5 h-5 rounded-full bg-brand-orange border-[3px] border-brand-cream sm:-translate-x-1/2 z-10 orange-glow-sm"
                  />

                  <div className={`sm:w-[calc(50%-30px)] ${i % 2 === 0 ? 'sm:text-right sm:pr-10' : 'sm:pl-10'}`}>
                    <div className="bg-brand-card border-2 border-brand-dark rounded-2xl p-5 sm:p-6 card-lift inline-block w-full">
                      <div className="font-display text-stroke-orange text-3xl mb-1">{item.year}</div>
                      <div className="font-display text-brand-dark text-2xl tracking-wide mb-2">{item.title}</div>
                      <div className="text-brand-gray-mid text-sm leading-relaxed">{item.text}</div>
                    </div>
                  </div>
                  <div className="sm:w-[calc(50%-30px)] hidden sm:block" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Values ── */}
      <section className="py-20 px-5 sm:px-8 bg-brand-dark relative overflow-hidden">
        <div className="blob absolute -bottom-20 right-10 w-[380px] h-[380px] bg-brand-orange/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="max-w-5xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <p className="text-brand-orange text-xs tracking-[0.3em] uppercase mb-3">What We Stand For</p>
            <h2 className="font-display text-[clamp(44px,9vw,72px)] text-brand-cream leading-[0.9]">
              THE <span className="text-gradient">PRINCIPLES</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 40, rotate: i === 1 ? 0 : i === 0 ? -2 : 2 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, type: 'spring', stiffness: 80 }}
                className="bg-brand-cream rounded-3xl p-7 border-2 border-brand-dark text-center card-lift"
              >
                <motion.div
                  whileInView={{ rotate: [0, -12, 12, 0] }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + i * 0.1, duration: 0.5 }}
                  className="text-5xl mb-4 inline-block"
                >
                  {v.icon}
                </motion.div>
                <h3 className="font-display text-brand-dark text-2xl tracking-wide mb-3">{v.title}</h3>
                <p className="text-brand-gray-mid text-sm leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Mission quote ── */}
      <section className="py-20 sm:py-24 px-5 sm:px-8 bg-brand-cream text-center relative overflow-hidden">
        <div className="absolute inset-0 grain opacity-[0.04] pointer-events-none" />
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto relative z-10"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 200 }}
            className="font-display text-stroke-orange text-8xl leading-none mb-4 select-none"
            aria-hidden
          >
            "
          </motion.div>
          <blockquote className="font-display text-[clamp(28px,6vw,48px)] text-brand-dark leading-[1.05] mb-6">
            I'M NOT TRYING TO BE A GURU. I JUST WANT TO GIVE YOU THE EXACT PLAN{' '}
            <span className="text-gradient">I WISH SOMEONE HAD GIVEN ME.</span>
          </blockquote>
          <div className="flex items-center justify-center gap-3">
            <div className="w-10 h-px bg-brand-orange" />
            <span className="text-brand-orange font-bold text-sm tracking-widest">@OrangeGuy</span>
            <div className="w-10 h-px bg-brand-orange" />
          </div>
        </motion.div>
      </section>

      <Footer />
    </main>
  )
}
