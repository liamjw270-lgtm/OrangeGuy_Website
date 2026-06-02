'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

export default function TransformationSlider() {
  return (
    <section id="slider" className="py-24 bg-brand-cream relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 relative z-10">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <p className="text-brand-orange font-body text-xs tracking-[0.3em] uppercase mb-3">Real Results</p>
          <h2 className="font-display text-[clamp(36px,7vw,72px)] text-brand-dark leading-none mb-3">
            YOUR TRANSFORMATION<br />
            <span className="text-gradient">STARTS HERE</span>
          </h2>
          <p className="text-brand-gray-mid text-base max-w-md mx-auto">
            See what the blueprint actually does
          </p>
        </motion.div>

        {/* Before / After images */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="grid grid-cols-2 gap-3 sm:gap-6"
        >
          {/* Before */}
          <div className="relative rounded-2xl overflow-hidden border border-brand-rule bg-white aspect-[3/4]">
            <Image
              src="/images/og-transformationbefore.png"
              alt="Before the Aesthetics Blueprint"
              fill
              className="object-contain object-center p-2 sm:p-4"
              priority
            />
            <div className="absolute top-2.5 left-2.5 sm:top-4 sm:left-4">
              <span className="inline-block bg-black/60 text-white font-bold text-[9px] sm:text-[10px] tracking-[0.2em] uppercase px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full">
                BEFORE
              </span>
            </div>
          </div>

          {/* After */}
          <div className="relative rounded-2xl overflow-hidden border border-brand-rule bg-white aspect-[3/4]">
            <Image
              src="/images/og-transformationafter.png"
              alt="After the Aesthetics Blueprint"
              fill
              className="object-contain object-center p-2 sm:p-4"
              priority
            />
            <div className="absolute top-2.5 right-2.5 sm:top-4 sm:right-4">
              <span className="inline-block bg-brand-orange text-white font-bold text-[9px] sm:text-[10px] tracking-[0.2em] uppercase px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full">
                AFTER
              </span>
            </div>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="flex flex-col items-center mt-12 gap-3"
        >
          <motion.a
            href="/#products"
            whileHover={{ scale: 1.06, boxShadow: '0 0 55px rgba(240,125,43,0.6)' }}
            whileTap={{ scale: 0.96 }}
            className="inline-block bg-brand-orange text-white font-display text-[clamp(18px,3.5vw,30px)] px-10 py-4 sm:px-12 sm:py-5 rounded-2xl tracking-widest cursor-pointer"
          >
            I WANT THIS TO BE ME →
          </motion.a>
          <p className="text-brand-gray-mid text-sm">Join hundreds already transforming</p>
        </motion.div>

      </div>
    </section>
  )
}
