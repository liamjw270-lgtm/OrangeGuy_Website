'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

/**
 * Mobile-first sticky bottom bar that slides up after the user scrolls
 * past the hero. Keeps the buy CTA one thumb-tap away at all times.
 */
export default function StickyBuyBar() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const fn = () => {
      const past = window.scrollY > window.innerHeight * 1.1
      const nearBottom = window.innerHeight + window.scrollY > document.body.scrollHeight - 600
      setShow(past && !nearBottom)
    }
    window.addEventListener('scroll', fn, { passive: true })
    fn()
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 90 }}
          animate={{ y: 0 }}
          exit={{ y: 90 }}
          transition={{ type: 'spring', stiffness: 260, damping: 28 }}
          className="fixed bottom-0 inset-x-0 z-[100] lg:hidden"
        >
          <div className="bg-brand-dark/95 backdrop-blur-md border-t border-brand-orange/30 px-4 py-3 flex items-center gap-3" style={{ paddingBottom: 'calc(12px + env(safe-area-inset-bottom))' }}>
            <div className="flex-1 min-w-0">
              <div className="font-display text-brand-cream text-base leading-none tracking-wide">THE AESTHETICS BLUEPRINT</div>
              <div className="text-brand-gray-light text-[11px] mt-0.5">Two paths. Pick yours.</div>
            </div>
            <a
              href="/#products"
              className="btn-shine flex-shrink-0 bg-brand-orange text-white font-display text-lg px-5 py-2.5 rounded-xl tracking-widest"
            >
              GET IT →
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
