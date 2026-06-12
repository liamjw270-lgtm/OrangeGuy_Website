'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import Image from 'next/image'

/**
 * Scroll-scrubbed transformation.
 * The section is tall; the visual is sticky. As you scroll, the BEFORE
 * image wipes away to reveal the AFTER — the user literally scrolls
 * the transformation into existence.
 */
export default function TransformationSlider() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: wrapRef, offset: ['start 0.7', 'end end'] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 22 })

  /* wipe completes at 55% of the runway so the AFTER state is clearly visible */
  const clip = useTransform(progress, [0, 0.55], ['inset(0 0% 0 0)', 'inset(0 100% 0 0)'], { clamp: true })
  const lineLeft = useTransform(progress, [0, 0.55], ['100%', '0%'], { clamp: true })
  const beforeOpacity = useTransform(progress, [0.35, 0.5], [1, 0])
  const afterScale = useTransform(progress, [0, 0.55], [1.06, 1], { clamp: true })
  const stampScale = useTransform(progress, [0.55, 0.7], [0, 1], { clamp: true })
  const stampRotate = useTransform(progress, [0.55, 0.7], [25, -8], { clamp: true })
  const pctText = useTransform(progress, (v) => `${Math.min(100, Math.round((v / 0.55) * 100))}%`)

  return (
    <section id="slider" className="relative bg-brand-cream overflow-hidden">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 pt-20 sm:pt-24">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <p className="text-brand-orange font-body text-xs tracking-[0.3em] uppercase mb-3">Real Results</p>
          <h2 className="font-display text-[clamp(44px,9vw,84px)] text-brand-dark leading-[0.9]">
            YOUR TRANSFORMATION
            <br />
            <span className="text-gradient">STARTS HERE</span>
          </h2>
          <p className="text-brand-gray-mid text-sm sm:text-base mt-3 flex items-center justify-center gap-2">
            <motion.span animate={{ y: [0, 5, 0] }} transition={{ duration: 1.4, repeat: Infinity }}>↓</motion.span>
            Keep scrolling to transform
            <motion.span animate={{ y: [0, 5, 0] }} transition={{ duration: 1.4, repeat: Infinity }}>↓</motion.span>
          </p>
        </motion.div>
      </div>

      {/* Tall scroll runway with sticky visual */}
      <div ref={wrapRef} className="relative h-[160vh]">
        <div className="sticky top-0 h-screen flex items-center justify-center px-5 sm:px-8">
          <div className="relative w-full max-w-3xl">

            {/* progress % readout */}
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-30">
              <div className="bg-brand-dark text-brand-cream rounded-full px-4 py-1.5 flex items-center gap-2 shadow-xl">
                <span className="text-[10px] tracking-[0.2em] uppercase text-brand-gray-light">Progress</span>
                <motion.span className="font-display text-lg text-brand-orange w-12 text-center">{pctText}</motion.span>
              </div>
            </div>

            <div className="relative rounded-3xl overflow-hidden border-2 border-brand-dark bg-white shadow-[0_30px_80px_rgba(26,26,26,0.15)]" style={{ height: 'clamp(420px, 70vh, 640px)' }}>

              {/* AFTER — underneath */}
              <motion.div style={{ scale: afterScale }} className="absolute inset-0">
                <Image
                  src="/images/og-transformationafter.png"
                  alt="After the Aesthetics Blueprint"
                  fill
                  className="object-contain object-center p-4"
                  priority
                />
              </motion.div>

              {/* BEFORE — wipes away with scroll */}
              <motion.div style={{ clipPath: clip }} className="absolute inset-0 z-10 bg-white">
                <Image
                  src="/images/og-transformationbefore.png"
                  alt="Before the Aesthetics Blueprint"
                  fill
                  className="object-contain object-center p-4"
                  priority
                />
              </motion.div>

              {/* wipe line */}
              <motion.div
                style={{ left: lineLeft }}
                className="absolute top-0 bottom-0 w-[3px] bg-brand-orange z-20 pointer-events-none orange-glow-sm"
              />

              {/* labels */}
              <motion.span
                style={{ opacity: beforeOpacity }}
                className="absolute top-4 left-4 z-20 bg-brand-dark/80 backdrop-blur-sm text-white font-bold text-[10px] tracking-[0.25em] uppercase px-3 py-1.5 rounded-full"
              >
                Before
              </motion.span>
              <span className="absolute top-4 right-4 z-20 bg-brand-orange text-white font-bold text-[10px] tracking-[0.25em] uppercase px-3 py-1.5 rounded-full">
                After
              </span>

              {/* CERTIFIED stamp slams in at the end */}
              <motion.div
                style={{ scale: stampScale, rotate: stampRotate }}
                className="absolute bottom-6 right-5 z-30 pointer-events-none"
              >
                <div className="border-[3px] border-brand-orange text-brand-orange font-display text-2xl sm:text-3xl tracking-[0.15em] px-4 py-1.5 rounded-lg rotate-[-8deg] bg-white/80 backdrop-blur-sm">
                  100% PROVEN
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="max-w-5xl mx-auto px-5 sm:px-8 pb-20 sm:pb-24 -mt-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center gap-3"
        >
          <motion.a
            href="/#products"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.96 }}
            className="btn-shine inline-block bg-brand-dark text-brand-cream font-display text-[clamp(20px,4vw,30px)] px-10 sm:px-14 py-4 sm:py-5 rounded-2xl tracking-widest cursor-pointer text-center"
          >
            I WANT THIS TO BE ME →
          </motion.a>
          <p className="text-brand-gray-mid text-sm">Join hundreds already transforming</p>
        </motion.div>
      </div>
    </section>
  )
}
