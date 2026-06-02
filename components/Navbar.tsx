'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'

const links = [
  { href: '/#products', label: 'Products' },
  { href: '/bodyweight-mastery', label: 'Bodyweight' },
  { href: '/gym-domination', label: 'Gym Domination' },
  { href: '/about', label: 'About' },
  { href: '/why-buy', label: 'Why Buy' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="relative z-50 bg-brand-cream border-b border-brand-rule">
      {/* Announcement banner */}
      <div className="bg-brand-orange py-2 px-4 flex items-center justify-center gap-3">
        <span className="text-white text-xs font-medium tracking-wide">Not sure what path to pick?</span>
        <button
          onClick={() => window.dispatchEvent(new CustomEvent('open-quiz'))}
          className="bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full hover:bg-white/30 transition-colors border border-white/30"
        >
          Take the test →
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex flex-col leading-none group">
            <span className="font-display text-[22px] text-brand-orange tracking-widest group-hover:text-orange-400 transition-colors">
              AESTHETICS BLUEPRINT
            </span>
            <span className="text-brand-gray-mid text-[10px] tracking-[0.25em] uppercase -mt-0.5">
              By Orange Guy
            </span>
          </Link>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-6">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-brand-gray-mid hover:text-brand-orange transition-colors duration-200 text-sm font-medium tracking-wide uppercase"
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/#products"
              className="ml-2 bg-brand-orange text-white px-5 py-2 rounded-full text-sm font-semibold tracking-wide hover:bg-orange-400 transition-all duration-200"
            >
              Get The Blueprint
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden flex flex-col gap-[5px] p-2"
            aria-label="Toggle menu"
          >
            <motion.span
              animate={{ rotate: open ? 45 : 0, y: open ? 7 : 0 }}
              className="block w-6 h-[2px] bg-brand-dark rounded"
            />
            <motion.span
              animate={{ opacity: open ? 0 : 1 }}
              className="block w-6 h-[2px] bg-brand-dark rounded"
            />
            <motion.span
              animate={{ rotate: open ? -45 : 0, y: open ? -7 : 0 }}
              className="block w-6 h-[2px] bg-brand-dark rounded"
            />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <motion.div
        initial={false}
        animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="lg:hidden overflow-hidden bg-brand-cream border-t border-brand-rule"
      >
        <div className="px-5 py-5 flex flex-col gap-4">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-brand-gray-mid hover:text-brand-orange transition-colors text-sm font-medium tracking-wide uppercase py-1 border-b border-brand-rule/50 last:border-0"
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/#products"
            onClick={() => setOpen(false)}
            className="mt-2 bg-brand-orange text-white text-center py-3 rounded-full font-semibold tracking-wide"
          >
            Get The Blueprint
          </Link>
        </div>
      </motion.div>
    </nav>
  )
}
