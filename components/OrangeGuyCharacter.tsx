'use client'

import { motion } from 'framer-motion'

export type OGPose = 'idle' | 'pointing-right' | 'pointing-left' | 'pushing' | 'flexing' | 'squat' | 'arms-up'

interface Props {
  pose?: OGPose
  size?: number
  className?: string
  animate?: boolean
}

export default function OrangeGuyCharacter({ pose = 'idle', size = 200, className = '', animate = true }: Props) {
  const W = 200
  const H = 300

  /* ── shared face elements ── */
  const Face = () => (
    <>
      {/* head */}
      <circle cx="100" cy="88" r="54" fill="#F07D2B" />
      {/* ear left */}
      <circle cx="48" cy="88" r="13" fill="#F07D2B" />
      {/* ear right */}
      <circle cx="152" cy="88" r="13" fill="#F07D2B" />
      {/* head highlight */}
      <ellipse cx="83" cy="68" rx="20" ry="14" fill="rgba(255,255,255,0.13)" />

      {/* eye whites */}
      <ellipse cx="82" cy="82" rx="13" ry="13" fill="white" />
      <ellipse cx="118" cy="82" rx="13" ry="13" fill="white" />
      {/* pupils */}
      <circle cx="85" cy="84" r="7.5" fill="#1A1A1A" />
      <circle cx="121" cy="84" r="7.5" fill="#1A1A1A" />
      {/* eye shine */}
      <circle cx="88.5" cy="80.5" r="3" fill="white" />
      <circle cx="124.5" cy="80.5" r="3" fill="white" />

      {/* nose */}
      <ellipse cx="100" cy="95" rx="5" ry="4" fill="rgba(0,0,0,0.18)" />

      {/* smile */}
      <path d="M 77 104 Q 100 124 123 104" stroke="#1A1A1A" strokeWidth="3.5" fill="none" strokeLinecap="round" />

      {/* cheeks */}
      <ellipse cx="67" cy="99" rx="9" ry="6" fill="rgba(220,80,30,0.35)" />
      <ellipse cx="133" cy="99" rx="9" ry="6" fill="rgba(220,80,30,0.35)" />
    </>
  )

  /* ── body ── */
  const Body = () => (
    <>
      <rect x="63" y="132" width="74" height="93" rx="17" fill="#F07D2B" />
      <rect x="74" y="143" width="30" height="46" rx="10" fill="rgba(255,255,255,0.11)" />
    </>
  )

  /* ── legs (default) ── */
  const Legs = ({ wide = false }: { wide?: boolean }) => (
    <>
      <rect x={wide ? 58 : 65} y="220" width="30" height="62" rx="13" fill="#F07D2B" />
      <rect x={wide ? 112 : 105} y="220" width="30" height="62" rx="13" fill="#F07D2B" />
      {/* shoes */}
      <rect x={wide ? 48 : 55} y="270" width="44" height="20" rx="10" fill="#2A2A2A" />
      <rect x={wide ? 97 : 97} y="270" width="44" height="20" rx="10" fill="#2A2A2A" />
    </>
  )

  /* ── arm geometries per pose ── */
  const Arms = () => {
    if (pose === 'pointing-right') {
      return (
        <>
          {/* left arm down */}
          <rect x="24" y="150" width="42" height="20" rx="10" fill="#F07D2B" transform="rotate(30,62,160)" />
          {/* right arm extended pointing right */}
          <rect x="135" y="134" width="62" height="20" rx="10" fill="#F07D2B" />
          <ellipse cx="198" cy="144" rx="10" ry="10" fill="#F07D2B" />
        </>
      )
    }
    if (pose === 'pointing-left') {
      return (
        <>
          {/* left arm extended pointing left */}
          <rect x="4" y="134" width="62" height="20" rx="10" fill="#F07D2B" />
          <ellipse cx="4" cy="144" rx="10" ry="10" fill="#F07D2B" />
          {/* right arm down */}
          <rect x="138" y="150" width="42" height="20" rx="10" fill="#F07D2B" transform="rotate(-30,138,160)" />
        </>
      )
    }
    if (pose === 'pushing') {
      return (
        <>
          {/* both arms forward (angled outward slightly) */}
          <rect x="8" y="126" width="60" height="22" rx="11" fill="#F07D2B" transform="rotate(-12,62,137)" />
          <rect x="132" y="126" width="60" height="22" rx="11" fill="#F07D2B" transform="rotate(12,138,137)" />
        </>
      )
    }
    if (pose === 'flexing') {
      return (
        <>
          {/* left arm raised flex */}
          <g transform="rotate(-70,62,142)">
            <rect x="24" y="132" width="42" height="22" rx="11" fill="#F07D2B" />
            <ellipse cx="24" cy="143" rx="15" ry="15" fill="#F07D2B" />
          </g>
          {/* right arm down natural */}
          <rect x="136" y="140" width="42" height="22" rx="11" fill="#F07D2B" />
          <ellipse cx="178" cy="151" rx="11" ry="11" fill="#F07D2B" />
        </>
      )
    }
    if (pose === 'arms-up') {
      return (
        <>
          {/* both arms raised in victory */}
          <g transform="rotate(-130,62,142)">
            <rect x="24" y="132" width="42" height="22" rx="11" fill="#F07D2B" />
            <ellipse cx="24" cy="143" rx="11" ry="11" fill="#F07D2B" />
          </g>
          <g transform="rotate(130,138,142)">
            <rect x="136" y="132" width="42" height="22" rx="11" fill="#F07D2B" />
            <ellipse cx="178" cy="143" rx="11" ry="11" fill="#F07D2B" />
          </g>
        </>
      )
    }
    if (pose === 'squat') {
      return (
        <>
          <rect x="14" y="148" width="52" height="20" rx="10" fill="#F07D2B" transform="rotate(15,62,158)" />
          <rect x="134" y="148" width="52" height="20" rx="10" fill="#F07D2B" transform="rotate(-15,138,158)" />
        </>
      )
    }
    /* idle / default — gentle swing */
    return (
      <>
        <motion.g
          animate={animate ? { rotate: [-4, 4, -4] } : undefined}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '62px 142px' }}
        >
          <rect x="22" y="132" width="42" height="22" rx="11" fill="#F07D2B" />
          <ellipse cx="22" cy="143" rx="11" ry="11" fill="#F07D2B" />
        </motion.g>
        <motion.g
          animate={animate ? { rotate: [4, -4, 4] } : undefined}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '138px 142px' }}
        >
          <rect x="136" y="132" width="42" height="22" rx="11" fill="#F07D2B" />
          <ellipse cx="178" cy="143" rx="11" ry="11" fill="#F07D2B" />
        </motion.g>
      </>
    )
  }

  const BodyGroup = (
    <svg width={size} height={size * (H / W)} viewBox={`0 0 ${W} ${H}`} fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* drop shadow */}
      <ellipse cx="100" cy="295" rx="52" ry="9" fill="rgba(0,0,0,0.25)" />
      <Body />
      <Arms />
      {pose === 'squat'
        ? <Legs wide />
        : <Legs />
      }
      <Face />
    </svg>
  )

  if (!animate) return BodyGroup

  return (
    <motion.div
      className={`inline-block ${className}`}
      animate={pose === 'idle' ? { y: [0, -12, 0] } : undefined}
      transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
    >
      <svg width={size} height={size * (H / W)} viewBox={`0 0 ${W} ${H}`} fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="100" cy="295" rx="52" ry="9" fill="rgba(0,0,0,0.25)" />
        <Body />
        <Arms />
        {pose === 'squat' ? <Legs wide /> : <Legs />}
        <Face />
      </svg>
    </motion.div>
  )
}
