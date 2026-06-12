'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'

const questions = [
  {
    q: 'Where do you prefer to train?',
    options: [
      { label: 'Home or outdoors', sub: 'No gym needed, minimal equipment', icon: '🏠', value: 'bodyweight' },
      { label: 'At a gym', sub: 'Full access to weights & machines', icon: '🏋️', value: 'gym' },
    ],
  },
  {
    q: 'What physique are you going for?',
    options: [
      { label: 'Lean & athletic', sub: 'Functional, defined, calisthenics build', icon: '🏃', value: 'bodyweight' },
      { label: 'Big & aesthetic', sub: 'Size, mass, symmetry & V-taper', icon: '💪', value: 'gym' },
    ],
  },
  {
    q: 'How many days per week can you commit?',
    options: [
      { label: '2–3 days', sub: 'Busy schedule, need flexibility', icon: '📅', value: 'bodyweight' },
      { label: '4+ days', sub: 'Ready to fully commit', icon: '🔥', value: 'gym' },
    ],
  },
  {
    q: 'What best describes your situation?',
    options: [
      { label: 'No gym access / travel a lot', sub: 'Need something I can do anywhere', icon: '🤸', value: 'bodyweight' },
      { label: 'I have (or want) a gym membership', sub: 'Ready to use barbells and machines', icon: '⚙️', value: 'gym' },
    ],
  },
]

export default function QuizModal() {
  const [visible, setVisible] = useState(false)
  const [started, setStarted] = useState(false)
  const [step, setStep] = useState(0)
  const [scores, setScores] = useState({ bodyweight: 0, gym: 0 })
  const [result, setResult] = useState<'bodyweight' | 'gym' | null>(null)
  const [selected, setSelected] = useState<string | null>(null)

  useEffect(() => {
    try {
      const seen = localStorage.getItem('og-quiz-seen')
      if (!seen) {
        const t = setTimeout(() => setVisible(true), 15000)
        return () => clearTimeout(t)
      }
    } catch {}
  }, [])

  useEffect(() => {
    const handler = () => {
      setStarted(false)
      setStep(0)
      setResult(null)
      setScores({ bodyweight: 0, gym: 0 })
      setSelected(null)
      setVisible(true)
    }
    window.addEventListener('open-quiz', handler)
    return () => window.removeEventListener('open-quiz', handler)
  }, [])

  const dismiss = () => {
    try { localStorage.setItem('og-quiz-seen', '1') } catch {}
    setVisible(false)
  }

  const answer = (value: 'bodyweight' | 'gym') => {
    if (selected) return
    setSelected(value)
    const newScores = { ...scores, [value]: scores[value] + 1 }
    setTimeout(() => {
      setSelected(null)
      setScores(newScores)
      if (step + 1 >= questions.length) {
        setResult(newScores.gym >= newScores.bodyweight ? 'gym' : 'bodyweight')
      } else {
        setStep(step + 1)
      }
    }, 380)
  }

  if (!visible) return null

  return (
    <AnimatePresence>
      <motion.div
        key="quiz-bg"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[200] flex items-center justify-center p-4"
        style={{ background: 'rgba(26,26,26,0.88)', backdropFilter: 'blur(12px)' }}
        onClick={(e) => { if (e.target === e.currentTarget) dismiss() }}
      >
        <motion.div
          key="quiz-card"
          initial={{ opacity: 0, y: 60, scale: 0.9, rotate: -2 }}
          animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
          exit={{ opacity: 0, y: 30, scale: 0.96 }}
          transition={{ type: 'spring', damping: 24, stiffness: 260 }}
          className="relative w-full max-w-[440px] rounded-3xl overflow-hidden bg-brand-cream border-2 border-brand-dark"
          style={{ boxShadow: '0 0 90px rgba(240,125,43,0.35), 0 40px 80px rgba(0,0,0,0.5)' }}
        >
          {/* animated progress bar across the top */}
          <div className="h-1.5 bg-brand-rule">
            <motion.div
              className="h-full bg-brand-orange"
              animate={{
                width: result ? '100%' : started ? `${(step / questions.length) * 100}%` : '4%',
              }}
              transition={{ type: 'spring', stiffness: 120, damping: 20 }}
            />
          </div>

          {/* Close */}
          <button
            onClick={dismiss}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-brand-dark flex items-center justify-center hover:bg-brand-orange transition-colors z-10"
            aria-label="Close quiz"
          >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M1 1L11 11M11 1L1 11" stroke="#F0ECE3" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>

          <div className="p-7 pt-6">
            <AnimatePresence mode="wait">

              {/* ── WELCOME ── */}
              {!started && !result && (
                <motion.div
                  key="welcome"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="text-center"
                >
                  <div className="flex justify-center mb-5">
                    <motion.div
                      animate={{ y: [0, -8, 0] }}
                      transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                      className="relative w-28 h-40"
                    >
                      <Image
                        src="/images/og-flexing.png"
                        alt="Orange Guy"
                        fill
                        className="object-contain"
                        style={{ filter: 'drop-shadow(0 8px 24px rgba(240,125,43,0.45))' }}
                      />
                    </motion.div>
                  </div>

                  <h2 className="font-display text-[38px] text-brand-dark leading-[0.9] mb-3">
                    NOT SURE WHAT
                    <br />
                    <span className="text-gradient">PLAN IS FOR YOU?</span>
                  </h2>
                  <p className="text-brand-gray-mid text-sm mb-7 leading-relaxed">
                    Answer 4 quick questions and Orange Guy will point you to the right program.
                  </p>

                  <motion.button
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => setStarted(true)}
                    className="btn-shine w-full bg-brand-orange text-white font-display text-[24px] py-4 rounded-xl tracking-widest mb-3 orange-glow-sm"
                  >
                    TAKE THE QUIZ →
                  </motion.button>
                  <button
                    onClick={dismiss}
                    className="text-brand-gray-mid text-xs hover:text-brand-dark transition-colors"
                  >
                    Skip — I know what I want
                  </button>
                </motion.div>
              )}

              {/* ── QUESTIONS ── */}
              {started && !result && (
                <motion.div
                  key={`q-${step}`}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="flex items-center justify-between mb-5 mt-1">
                    <p className="text-brand-gray-mid text-[10px] uppercase tracking-[0.25em]">
                      Question {step + 1} of {questions.length}
                    </p>
                    <span className="font-display text-stroke-orange text-3xl leading-none select-none" aria-hidden>
                      0{step + 1}
                    </span>
                  </div>

                  <h3 className="font-display text-[30px] text-brand-dark mb-6 leading-[0.95]">
                    {questions[step].q}
                  </h3>

                  <div className="space-y-3">
                    {questions[step].options.map((opt) => (
                      <motion.button
                        key={opt.value}
                        whileHover={{ scale: 1.02, x: 4 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => answer(opt.value as 'bodyweight' | 'gym')}
                        className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 text-left transition-all duration-200 ${
                          selected === opt.value
                            ? 'border-brand-orange bg-brand-orange/15'
                            : selected
                            ? 'border-brand-rule bg-white/40 opacity-50'
                            : 'border-brand-dark bg-white hover:border-brand-orange'
                        }`}
                      >
                        <span className="text-2xl flex-shrink-0">{opt.icon}</span>
                        <div className="flex-1 min-w-0">
                          <div className="text-brand-dark font-bold text-sm">{opt.label}</div>
                          <div className="text-brand-gray-mid text-xs leading-snug">{opt.sub}</div>
                        </div>
                        <motion.div
                          animate={{ scale: selected === opt.value ? 1 : 0, opacity: selected === opt.value ? 1 : 0 }}
                          className="w-5 h-5 rounded-full bg-brand-orange flex items-center justify-center flex-shrink-0"
                        >
                          <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                            <path d="M1 4L3.5 7L9 1" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
                          </svg>
                        </motion.div>
                      </motion.button>
                    ))}
                  </div>

                  <button
                    onClick={dismiss}
                    className="mt-5 w-full text-brand-gray-mid text-xs hover:text-brand-dark transition-colors text-center"
                  >
                    Skip quiz
                  </button>
                </motion.div>
              )}

              {/* ── RESULT ── */}
              {result && (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: 'spring', damping: 18, stiffness: 240 }}
                  className="text-center"
                >
                  <div className="flex justify-center gap-1 mb-4 text-lg">
                    {['🎯', '🔥', '💪'].map((e, i) => (
                      <motion.span
                        key={i}
                        initial={{ y: -24, opacity: 0, rotate: -20 }}
                        animate={{ y: 0, opacity: 1, rotate: 0 }}
                        transition={{ delay: i * 0.1, type: 'spring', stiffness: 300 }}
                      >
                        {e}
                      </motion.span>
                    ))}
                  </div>

                  <div className="flex justify-center mb-4">
                    <motion.div
                      animate={{ y: [0, -8, 0] }}
                      transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                      className="relative w-28 h-40"
                    >
                      <Image
                        src={result === 'gym' ? '/images/og-benchpress.png' : '/images/og-pushup.png'}
                        alt="Orange Guy"
                        fill
                        className="object-contain"
                        style={{ filter: 'drop-shadow(0 8px 24px rgba(240,125,43,0.45))' }}
                      />
                    </motion.div>
                  </div>

                  <div className="inline-block bg-brand-orange/15 text-brand-orange text-[10px] font-bold tracking-[0.25em] uppercase px-3 py-1 rounded-full border border-brand-orange/40 mb-3">
                    Orange Guy recommends
                  </div>

                  <h2 className="font-display text-[36px] text-brand-dark leading-none mb-3">
                    {result === 'gym' ? 'GYM DOMINATION' : 'BODYWEIGHT MASTERY'}
                  </h2>
                  <p className="text-brand-gray-mid text-sm mb-6 leading-relaxed">
                    {result === 'gym'
                      ? "You're built for the gym. Maximum size, strength and symmetry — this is your path."
                      : 'A lean, athletic aesthetic physique with zero equipment. Anywhere, any time.'}
                  </p>

                  <Link href={result === 'gym' ? '/gym-domination' : '/bodyweight-mastery'} onClick={dismiss}>
                    <motion.div
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.96 }}
                      className="btn-shine block w-full bg-brand-orange text-white font-display text-[24px] py-4 rounded-xl tracking-widest mb-3 cursor-pointer orange-glow-sm"
                    >
                      START MY PATH →
                    </motion.div>
                  </Link>
                  <button
                    onClick={dismiss}
                    className="text-brand-gray-mid text-xs hover:text-brand-dark transition-colors"
                  >
                    View all programs instead
                  </button>
                </motion.div>
              )}

            </AnimatePresence>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
