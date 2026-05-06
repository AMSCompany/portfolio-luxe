'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const stats = [
  {
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-10 h-10">
        <rect x="4" y="8" width="32" height="24" rx="2" stroke="#C8A86B" strokeWidth="1.2" opacity="0.6" />
        <path d="M14 18l4 4 8-8" stroke="#C8A86B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.9" />
        <circle cx="20" cy="32" r="1.5" fill="#C8A86B" opacity="0.5" />
        <line x1="16" y1="36" x2="24" y2="36" stroke="#C8A86B" strokeWidth="1" opacity="0.4" />
      </svg>
    ),
    title: 'Proficient in Python & JS',
    subtitle: 'Core Languages',
    description:
      'From data pipelines to dynamic interfaces — full-stack fluency across the modern web stack.',
    accent: 'gold',
  },
  {
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-10 h-10">
        <path d="M20 4L36 12V28L20 36L4 28V12L20 4Z" stroke="#C8A86B" strokeWidth="1.2" opacity="0.6" />
        <path d="M20 4V36M4 12l16 8 16-8" stroke="#C8A86B" strokeWidth="0.6" opacity="0.3" />
        <circle cx="20" cy="20" r="5" stroke="#C8A86B" strokeWidth="1" opacity="0.8" />
        <circle cx="20" cy="20" r="2" fill="#C8A86B" opacity="0.7" />
      </svg>
    ),
    title: 'Bespoke Design Expert',
    subtitle: 'Craft & Aesthetics',
    description:
      'Every pixel considered, every interaction intentional. Designs that reflect the soul of your brand.',
    accent: 'emerald',
  },
  {
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-10 h-10">
        <circle cx="20" cy="16" r="7" stroke="#C8A86B" strokeWidth="1.2" opacity="0.6" />
        <path d="M8 36c0-6.627 5.373-12 12-12s12 5.373 12 12" stroke="#C8A86B" strokeWidth="1.2" strokeLinecap="round" opacity="0.5" />
        <path d="M27 14l4-4M27 14h4v-4" stroke="#C8A86B" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" opacity="0.8" />
      </svg>
    ),
    title: 'Student at HE2B',
    subtitle: 'Brussels · Belgium',
    description:
      'Merging academic rigour with real-world execution. Enrolled at Haute École Bruxelles-Brabant.',
    accent: 'gold',
  },
]

export default function Stats() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="expertise" className="relative py-24 lg:py-32" ref={ref}>
      {/* Section separator */}
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(200,168,107,0.15), transparent)' }} />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <p className="section-label mb-4">Who I Am</p>
          <h2
            className="font-cinzel font-bold text-cream/90"
            style={{ fontSize: 'clamp(1.6rem, 3vw, 2.4rem)' }}
          >
            Expertise &amp;{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #E2C98A, #C8A86B)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Background
            </span>
          </h2>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="card-base p-8 transition-all duration-300 group hover:-translate-y-1"
              style={{
                borderTopColor:
                  stat.accent === 'emerald' ? 'rgba(64,145,108,0.5)' : 'rgba(200,168,107,0.35)',
              }}
            >
              {/* Corner Mughal star decoration */}
              <div className="absolute top-3 right-3 opacity-10 group-hover:opacity-20 transition-opacity">
                <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5">
                  <polygon
                    points="10,1 11.5,7 16,4 13,8.5 19,10 13,11.5 16,16 11.5,13 10,19 8.5,13 4,16 7,11.5 1,10 7,8.5 4,4 8.5,7"
                    stroke="#C8A86B"
                    strokeWidth="0.8"
                  />
                </svg>
              </div>

              <div className="mb-6">{stat.icon}</div>

              <p className="section-label mb-2" style={{ color: stat.accent === 'emerald' ? '#40916C' : '#C8A86B' }}>
                {stat.subtitle}
              </p>

              <h3 className="font-cinzel font-semibold text-cream/90 mb-3 leading-snug" style={{ fontSize: '1rem' }}>
                {stat.title}
              </h3>

              <p className="text-cream/45 text-sm leading-relaxed font-light">{stat.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
