'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Image from 'next/image'

const TICKER = ['START TODAY', 'NO EXCUSES', 'CHOOSE YOUR PATH', 'BUILT DIFFERENT']

export default function FinalCTA() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], ['-10%', '10%'])

  return (
    <section ref={ref} className="relative bg-brand-dark overflow-hidden">
      {/* top ticker */}
      <div className="bg-brand-orange py-3 rotate-1 scale-[1.02] -mt-2 relative z-10">
        <div className="marquee-track marquee-track-fast">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex items-center flex-shrink-0" aria-hidden={copy === 1}>
              {TICKER.concat(TICKER).map((item, i) => (
                <span key={`${copy}-${i}`} className="flex items-center">
                  <span className="font-display text-lg sm:text-xl tracking-[0.2em] px-5 text-white">{item}</span>
                  <span className="text-brand-dark">●</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* glow + grain */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-brand-orange/12 rounded-full blur-[130px]" />
      </motion.div>
      <div className="absolute inset-0 grain opacity-[0.05] pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 py-20 sm:py-28 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', stiffness: 80 }}
          className="flex justify-center mb-6"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="relative w-36 h-52 sm:w-44 sm:h-64"
          >
            <Image
              src="/images/og-flexing.png"
              alt="Orange Guy"
              fill
              className="object-contain"
              style={{ filter: 'drop-shadow(0 16px 40px rgba(240,125,43,0.5))' }}
            />
            <div className="absolute bottom-0 left-0 right-0 h-14 bg-gradient-to-t from-brand-dark to-transparent pointer-events-none" />
          </motion.div>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display leading-[0.88] text-brand-cream mb-5"
          style={{ fontSize: 'clamp(52px, 12vw, 120px)' }}
        >
          YOUR BODY.
          <br />
          <span className="text-gradient">YOUR BLUEPRINT.</span>
          <br />
          <span className="text-stroke-orange">YOUR MOVE.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="text-brand-gray-light text-base sm:text-lg max-w-md mx-auto mb-9 leading-relaxed"
        >
          Every week you wait is a week of results you don't get back.
          Pick your path and start today.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <motion.a
            href="/#products"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.95 }}
            className="btn-shine inline-block bg-brand-orange text-white font-display px-10 sm:px-16 py-5 rounded-2xl tracking-widest cursor-pointer orange-glow"
            style={{ fontSize: 'clamp(22px, 5vw, 34px)' }}
          >
            GET THE BLUEPRINT →
          </motion.a>
          <p className="text-brand-gray-light text-xs mt-4 tracking-wide uppercase">Instant access · Lifetime updates</p>
        </motion.div>
      </div>
    </section>
  )
}
