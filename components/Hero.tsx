'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

function MughalMandala() {
  return (
    <svg
      viewBox="0 0 300 300"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      aria-hidden="true"
    >
      {/* Outermost ring segments — 16 triangular petals */}
      {Array.from({ length: 16 }, (_, i) => {
        const angle = (i * 22.5 * Math.PI) / 180
        const nextAngle = ((i + 0.5) * 22.5 * Math.PI) / 180
        const cx = 150, cy = 150, rOuter = 142, rInner = 120
        const x1 = cx + rInner * Math.cos(angle)
        const y1 = cy + rInner * Math.sin(angle)
        const x2 = cx + rOuter * Math.cos(nextAngle)
        const y2 = cy + rOuter * Math.sin(nextAngle)
        const x3 = cx + rInner * Math.cos(nextAngle * 2 - angle)
        const y3 = cy + rInner * Math.sin(nextAngle * 2 - angle)
        return (
          <polygon
            key={i}
            points={`${x1},${y1} ${x2},${y2} ${x3},${y3}`}
            fill="none"
            stroke="#C8A86B"
            strokeWidth="0.4"
            opacity="0.15"
          />
        )
      })}

      {/* Concentric circles */}
      {[140, 118, 94, 70, 48, 26].map((r, i) => (
        <circle
          key={r}
          cx="150"
          cy="150"
          r={r}
          stroke="#C8A86B"
          strokeWidth={i < 2 ? '0.4' : '0.5'}
          opacity={0.12 + i * 0.08}
        />
      ))}

      {/* 16 radial spokes (thin) */}
      {Array.from({ length: 16 }, (_, i) => {
        const angle = (i * 22.5 * Math.PI) / 180
        return (
          <line
            key={i}
            x1={150 + 26 * Math.cos(angle)}
            y1={150 + 26 * Math.sin(angle)}
            x2={150 + 140 * Math.cos(angle)}
            y2={150 + 140 * Math.sin(angle)}
            stroke="#C8A86B"
            strokeWidth="0.3"
            opacity="0.18"
          />
        )
      })}

      {/* Outer octagon */}
      <polygon
        points="150,56 214,82 238,150 214,218 150,244 86,218 62,150 86,82"
        stroke="#C8A86B"
        strokeWidth="0.5"
        opacity="0.2"
      />

      {/* Large 8-pointed star */}
      <polygon
        points="150,60 164,116 214,86 184,136 240,150 184,164 214,214 164,184 150,240 136,184 86,214 116,164 60,150 116,136 86,86 136,116"
        stroke="#C8A86B"
        strokeWidth="0.8"
        opacity="0.35"
      />

      {/* Middle octagon */}
      <polygon
        points="150,82 190,100 210,140 192,180 150,198 108,180 90,140 110,100"
        stroke="#C8A86B"
        strokeWidth="0.4"
        opacity="0.25"
      />

      {/* Inner 8-pointed star */}
      <polygon
        points="150,105 157,133 182,118 167,143 195,150 167,157 182,182 157,167 150,195 143,167 118,182 133,157 105,150 133,143 118,118 143,133"
        stroke="#C8A86B"
        strokeWidth="0.7"
        opacity="0.5"
      />

      {/* Inner square rotated */}
      <rect
        x="118"
        y="118"
        width="64"
        height="64"
        stroke="#C8A86B"
        strokeWidth="0.4"
        opacity="0.3"
        transform="rotate(45 150 150)"
      />

      {/* Center jewel */}
      <circle cx="150" cy="150" r="10" stroke="#C8A86B" strokeWidth="1" opacity="0.7" />
      <circle cx="150" cy="150" r="5" fill="#C8A86B" opacity="0.5" />
      <circle cx="150" cy="150" r="2.5" fill="#E2C98A" opacity="0.9" />
    </svg>
  )
}

const sentence = 'Digital Excellence'.split(' ')
const subWords = 'with a Creative Soul'.split(' ')

export default function Hero() {
  const scrollToServices = (e: React.MouseEvent) => {
    e.preventDefault()
    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden">
      {/* Ambient radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 70% 50%, rgba(45,106,79,0.06) 0%, transparent 60%), radial-gradient(ellipse 50% 80% at 20% 30%, rgba(200,168,107,0.05) 0%, transparent 50%)',
        }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-12 lg:gap-6 items-center">

          {/* LEFT — Text content */}
          <div className="max-w-2xl">
            {/* Location badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-2.5 mb-8"
            >
              <span className="w-8 h-px bg-gold/60" />
              <span className="section-label">Brussels · Belgium</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-light animate-pulse" />
              <span className="section-label text-emerald-light/70">Available for projects</span>
            </motion.div>

            {/* Headline — word by word reveal */}
            <h1 className="font-cinzel font-bold leading-[1.1] mb-2" style={{ fontSize: 'clamp(2.4rem, 5.5vw, 4.2rem)' }}>
              {sentence.map((word, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.4 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-block mr-[0.25em] text-gold-gradient"
                  style={{
                    background: 'linear-gradient(135deg, #E2C98A 0%, #C8A86B 45%, #8A7348 75%, #C8A86B 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  {word}
                </motion.span>
              ))}
            </h1>

            <h1 className="font-cinzel font-bold leading-[1.1] mb-8" style={{ fontSize: 'clamp(2.4rem, 5.5vw, 4.2rem)' }}>
              {subWords.map((word, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.7 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-block mr-[0.25em] text-cream/90"
                >
                  {word}
                </motion.span>
              ))}
            </h1>

            {/* Gold line accent */}
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.1 }}
              className="origin-left mb-8"
              style={{ height: '1px', background: 'linear-gradient(90deg, #C8A86B, rgba(200,168,107,0.2), transparent)', width: '180px' }}
            />

            {/* Sub-headline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.2 }}
              className="font-cormorant text-cream/65 leading-relaxed mb-12"
              style={{ fontSize: 'clamp(1rem, 1.8vw, 1.2rem)', fontStyle: 'italic' }}
            >
              I build high-performance websites for businesses —{' '}
              <span className="text-gold/80 not-italic">Restaurants, Luxury Services, Retail</span>.
              Bespoke digital solutions crafted with precision. From Brussels to the world.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.4 }}
              className="flex flex-wrap gap-4"
            >
              <a
                href="mailto:akhtar.sami@example.com"
                className="group relative font-cinzel text-xs tracking-widest px-8 py-4 overflow-hidden"
                style={{ background: 'linear-gradient(135deg, #C8A86B, #8A7348)', color: '#0C0C0E' }}
              >
                <span className="relative z-10 font-bold">Get a Quote</span>
                <span
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: 'linear-gradient(135deg, #E2C98A, #C8A86B)' }}
                />
              </a>

              <button
                onClick={scrollToServices}
                className="group font-cinzel text-xs tracking-widest px-8 py-4 border border-gold/35 text-cream/70 hover:text-gold hover:border-gold/60 transition-all duration-300 relative overflow-hidden"
              >
                <span className="relative z-10">View Services</span>
                <span className="absolute inset-0 bg-gold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </button>
            </motion.div>
          </div>

          {/* RIGHT — Mandala decoration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:flex items-center justify-center"
            style={{ width: '380px', height: '380px' }}
          >
            <div className="relative w-full h-full">
              {/* Outer slow-rotating ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0"
                style={{ opacity: 0.5 }}
              >
                <svg viewBox="0 0 300 300" fill="none" className="w-full h-full">
                  {Array.from({ length: 8 }, (_, i) => {
                    const angle = (i * 45 * Math.PI) / 180
                    const r = 140
                    const x = 150 + r * Math.cos(angle)
                    const y = 150 + r * Math.sin(angle)
                    return (
                      <circle key={i} cx={x} cy={y} r="4" stroke="#C8A86B" strokeWidth="0.8" opacity="0.5" />
                    )
                  })}
                  <circle cx="150" cy="150" r="137" stroke="#C8A86B" strokeWidth="0.3" strokeDasharray="4 8" opacity="0.25" />
                </svg>
              </motion.div>

              {/* Main mandala — counter-rotation */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 120, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0"
              >
                <MughalMandala />
              </motion.div>

              {/* Inner jewel — static */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 flex items-center justify-center">
                  <svg viewBox="0 0 64 64" fill="none">
                    <circle cx="32" cy="32" r="28" stroke="#C8A86B" strokeWidth="0.6" opacity="0.5" />
                    <text
                      x="32"
                      y="38"
                      textAnchor="middle"
                      fontFamily="var(--font-cinzel)"
                      fontSize="22"
                      fontWeight="700"
                      fill="#C8A86B"
                      opacity="0.9"
                    >
                      S
                    </text>
                  </svg>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 0.6 }}
          className="flex items-center gap-3 mt-16 lg:mt-24"
        >
          <span className="section-label opacity-40">Scroll to explore</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="w-px h-8 bg-gradient-to-b from-transparent via-gold/40 to-transparent"
          />
        </motion.div>
      </div>
    </section>
  )
}
