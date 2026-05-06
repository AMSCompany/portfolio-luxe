'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const features = [
  'Professional Showcase Website (3 to 5 pages)',
  'Custom Premium Design (Mughal-modern aesthetic)',
  'Mobile & Tablet Responsive',
  'Basic SEO Optimization',
  'Included: Hosting & Domain setup for 1 year',
  'Contact Form & Google Maps integration',
]

export default function Pricing() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="pricing" className="relative py-24 lg:py-32" ref={ref}>
      {/* Top separator */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(200,168,107,0.18), transparent)' }}
      />

      {/* Ambient glow */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[400px] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at center, rgba(200,168,107,0.06), transparent 70%)' }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="section-label mb-4">Pricing</p>
          <h2
            className="font-cinzel font-bold text-cream/90"
            style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)' }}
          >
            Ready to launch your{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #E2C98A, #C8A86B)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              business?
            </span>
          </h2>
          <p className="font-cormorant italic text-cream/40 mt-5 max-w-xl mx-auto" style={{ fontSize: '1.1rem' }}>
            One offer. Crafted with care. Designed to put you online with the elegance your work deserves.
          </p>
        </motion.div>

        {/* Pricing card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-xl mx-auto"
        >
          <div
            className="relative card-base p-10 lg:p-12 group"
            style={{
              borderTopColor: 'rgba(200,168,107,0.7)',
              borderTopWidth: '2px',
              boxShadow: '0 30px 80px -30px rgba(200,168,107,0.18)',
            }}
          >
            {/* Featured ribbon */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2">
              <span
                className="font-cinzel text-[0.6rem] tracking-[0.3em] font-bold px-4 py-1.5 uppercase"
                style={{ background: 'linear-gradient(135deg, #E2C98A, #C8A86B)', color: '#0C0C0E' }}
              >
                Featured Offer
              </span>
            </div>

            {/* Decorative corner glyphs */}
            <svg
              className="absolute top-4 right-4 w-8 h-8 opacity-40"
              viewBox="0 0 36 36"
              fill="none"
              aria-hidden="true"
            >
              <polygon
                points="18,2 20,12 28,6 23,14 33,16 23,20 28,30 20,24 18,34 16,24 8,30 13,20 3,16 13,14 8,6 16,12"
                fill="none"
                stroke="#C8A86B"
                strokeWidth="0.6"
              />
            </svg>

            {/* Title */}
            <div className="text-center mb-8 relative z-10">
              <p className="section-label mb-3">Pack Starter</p>
              <div className="flex items-baseline justify-center gap-1">
                <span
                  className="font-cinzel font-bold leading-none"
                  style={{
                    fontSize: 'clamp(3rem, 6vw, 4.5rem)',
                    background: 'linear-gradient(135deg, #E2C98A, #C8A86B, #8A7348)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  600
                </span>
                <span
                  className="font-cinzel font-bold"
                  style={{
                    fontSize: 'clamp(1.5rem, 3vw, 2rem)',
                    background: 'linear-gradient(135deg, #E2C98A, #C8A86B)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  €
                </span>
              </div>
              <p className="font-cormorant italic text-cream/40 text-sm mt-3">
                Delivery within 7 working days
              </p>
            </div>

            {/* Divider */}
            <div className="gold-divider mx-auto mb-8" />

            {/* Features */}
            <ul className="space-y-4 mb-10 relative z-10">
              {features.map((feature, i) => (
                <motion.li
                  key={feature}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.07 }}
                  className="flex items-start gap-3 text-cream/75 text-sm leading-relaxed"
                >
                  <svg
                    className="flex-shrink-0 w-4 h-4 mt-0.5"
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                  >
                    <circle cx="8" cy="8" r="7" stroke="#C8A86B" strokeWidth="0.6" opacity="0.4" />
                    <path
                      d="M4.5 8.2 L7 10.5 L11.5 5.8"
                      stroke="#C8A86B"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>{feature}</span>
                </motion.li>
              ))}
            </ul>

            {/* CTA */}
            <a
              href="mailto:akhtar.sami@example.com?subject=Pack%20Starter%20%E2%80%94%20Start%20my%20project"
              className="group/btn relative block w-full text-center font-cinzel text-xs tracking-[0.25em] font-bold py-4 overflow-hidden uppercase transition-transform duration-300 hover:-translate-y-0.5"
              style={{ background: 'linear-gradient(135deg, #E2C98A, #C8A86B, #8A7348)', color: '#0C0C0E' }}
            >
              <span className="relative z-10">Start my project</span>
              <span
                className="absolute inset-0 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"
                style={{ background: 'linear-gradient(135deg, #C8A86B, #E2C98A)' }}
                aria-hidden="true"
              />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
