'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import Image from 'next/image'

export default function Footer() {
  return (
    <footer className="bg-brand-near-black border-t border-white/5 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-brand-orange/60 to-transparent" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand col */}
          <div className="md:col-span-2">
            <div className="flex items-end gap-4 mb-5">
              <div className="relative w-24 h-36 flex-shrink-0">
                <Image
                  src="/images/og-logo.png"
                  alt="Orange Guy"
                  fill
                  className="object-contain object-bottom"
                  style={{ filter: 'drop-shadow(0 4px 12px rgba(240,125,43,0.3))' }}
                />
              </div>
              <div>
                <div className="font-display text-[26px] text-brand-orange tracking-widest leading-none">
                  AESTHETICS<br />BLUEPRINT
                </div>
                <div className="text-brand-gray-light text-xs tracking-[0.25em] uppercase">By Orange Guy</div>
              </div>
            </div>
            <p className="text-brand-gray-light text-sm leading-relaxed max-w-xs mb-6">
              Two paths. One mission — help you build a physique you're proud of.
              No fluff. No gimmicks. Just a proven blueprint.
            </p>
            <div className="flex gap-4">
              <SocialIcon platform="tiktok" href="https://tiktok.com/@gymbro_orangeguy" />
              <SocialIcon platform="instagram" href="https://instagram.com/OrangeGuy" />
              <SocialIcon platform="youtube" href="https://youtube.com/@OrangeGuy" />
            </div>
          </div>

          {/* Programs */}
          <div>
            <h4 className="font-body font-bold text-brand-cream text-sm tracking-widest uppercase mb-5">Programs</h4>
            <ul className="space-y-3">
              {[
                ['Bodyweight Mastery', '/bodyweight-mastery'],
                ['Gym Domination', '/gym-domination'],
                ['Compare Programs', '/why-buy'],
              ].map(([l, h]) => (
                <li key={l}>
                  <Link href={h} className="text-brand-gray-light hover:text-brand-orange transition-colors text-sm" data-hover>{l}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <h4 className="font-body font-bold text-brand-cream text-sm tracking-widest uppercase mb-5">Info</h4>
            <ul className="space-y-3">
              {[
                ['About', '/about'],
                ['Why Buy', '/why-buy'],
                ['@gymbro_orangeguy', 'https://tiktok.com/@gymbro_orangeguy'],
              ].map(([l, h]) => (
                <li key={l}>
                  <Link href={h} className="text-brand-gray-light hover:text-brand-orange transition-colors text-sm" data-hover>{l}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-brand-gray-light text-xs">
            © {new Date().getFullYear()} The Aesthetics Blueprint. All rights reserved.
          </p>
          <p className="text-brand-gray-light text-xs">
            Built by <span className="text-brand-orange">@OrangeGuy</span>
          </p>
        </div>
      </div>
    </footer>
  )
}

function SocialIcon({ platform, href }: { platform: string; href: string }) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-hover
      whileHover={{ scale: 1.15, y: -3 }}
      whileTap={{ scale: 0.95 }}
      className="w-10 h-10 rounded-full bg-white/5 border border-white/10 hover:border-brand-orange/50 hover:bg-brand-orange/10 flex items-center justify-center transition-all"
    >
      {platform === 'tiktok' && (
        <svg width="18" height="18" viewBox="0 0 48 48" fill="none">
          <path d="M41.2 19.6c-3.8 0-7.3-1.2-10.2-3.3v15c0 7.9-6.5 14.3-14.5 14.3S2 39.2 2 31.3 8.5 17 16.5 17c.8 0 1.5.1 2.3.2v8.1c-.7-.2-1.5-.4-2.3-.4-3.5 0-6.3 2.8-6.3 6.3s2.8 6.3 6.3 6.3 6.3-2.8 6.3-6.3V4h8.2c.9 5.2 5.2 9.2 10.2 9.6v6z" fill="#F0ECE3"/>
        </svg>
      )}
      {platform === 'instagram' && (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <rect x="2" y="2" width="20" height="20" rx="5" stroke="#F0ECE3" strokeWidth="1.8"/>
          <circle cx="12" cy="12" r="4.5" stroke="#F0ECE3" strokeWidth="1.8"/>
          <circle cx="17.5" cy="6.5" r="1.2" fill="#F0ECE3"/>
        </svg>
      )}
      {platform === 'youtube' && (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <path d="M22.5 6.5s-.3-1.8-1.1-2.6c-1-.9-2.2-.9-2.7-1C16.2 2.7 12 2.7 12 2.7s-4.2 0-6.7.2c-.5.1-1.7.1-2.7 1-.8.8-1.1 2.6-1.1 2.6S1.2 8.6 1.2 10.7v1.9c0 2.1.3 4.2.3 4.2s.3 1.8 1.1 2.6c1 .9 2.4.9 3 1 2.2.2 9.4.2 9.4.2s4.2 0 6.7-.2c.5-.1 1.7-.1 2.7-1 .8-.8 1.1-2.6 1.1-2.6s.3-2.1.3-4.2v-1.9c0-2.1-.3-4.2-.3-4.2zM9.7 15.5V8.1l7 3.7-7 3.7z" fill="#F0ECE3"/>
        </svg>
      )}
    </motion.a>
  )
}
