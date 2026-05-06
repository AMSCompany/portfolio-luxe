'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const services = [
  {
    id: 'bakeries',
    category: 'Bakeries & Patisseries',
    tagline: 'Where craft meets digital presence',
    description:
      'Online ordering, fresh-daily menus, and artisanal storytelling. A digital window for your bakery that smells as good as your product.',
    features: ['Online ordering system', 'Daily menu management', 'Brand storytelling', 'Local SEO optimised'],
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-12 h-12">
        <path d="M8 32C8 24 12 16 24 14C36 16 40 24 40 32" stroke="#C8A86B" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
        <rect x="6" y="32" width="36" height="6" rx="2" stroke="#C8A86B" strokeWidth="1.2" opacity="0.5" />
        <path d="M16 32V24M24 32V20M32 32V24" stroke="#C8A86B" strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />
        <circle cx="24" cy="12" r="3" stroke="#C8A86B" strokeWidth="1" opacity="0.8" />
      </svg>
    ),
    layout: 'tall',
  },
  {
    id: 'restaurants',
    category: 'Restaurants & Fine Dining',
    tagline: 'First impressions before the first bite',
    description:
      'Reservation systems, curated menus, ambiance photography galleries. Digital experiences worthy of your kitchen\'s artistry.',
    features: ['Table reservations', 'Interactive menu', 'Photo galleries', 'Google Maps integration'],
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-12 h-12">
        <path d="M16 8V22M20 8V16C20 18.2 18.2 20 16 20" stroke="#C8A86B" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
        <path d="M16 22V40" stroke="#C8A86B" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
        <path d="M30 8C30 8 34 12 34 18C34 21.3 32.2 24 30 24V40" stroke="#C8A86B" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
        <line x1="8" y1="44" x2="40" y2="44" stroke="#C8A86B" strokeWidth="0.8" opacity="0.3" />
      </svg>
    ),
    layout: 'wide',
  },
  {
    id: 'salons',
    category: 'Hair Salons & Beauty',
    tagline: 'Elegance before you walk in the door',
    description:
      'Online booking, service menus, team showcases, and loyalty systems. Your salon\'s luxury reflected in every pixel.',
    features: ['Online booking', 'Team profiles', 'Service catalogue', 'Client reviews'],
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-12 h-12">
        <circle cx="24" cy="16" r="9" stroke="#C8A86B" strokeWidth="1.3" opacity="0.6" />
        <path d="M15 25L10 40M33 25L38 40" stroke="#C8A86B" strokeWidth="1.3" strokeLinecap="round" opacity="0.5" />
        <path d="M17 40h14" stroke="#C8A86B" strokeWidth="1" strokeLinecap="round" opacity="0.4" />
        <circle cx="24" cy="16" r="4" stroke="#C8A86B" strokeWidth="0.8" opacity="0.8" />
        <circle cx="24" cy="16" r="1.5" fill="#C8A86B" opacity="0.6" />
      </svg>
    ),
    layout: 'tall',
  },
]

export default function Services() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="services" className="relative py-24 lg:py-32" ref={ref}>
      {/* Decorative side accent */}
      <div
        className="absolute left-0 top-1/4 w-px h-48 hidden lg:block"
        style={{ background: 'linear-gradient(to bottom, transparent, rgba(200,168,107,0.2), transparent)' }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <p className="section-label mb-4">What I Build</p>
            <h2
              className="font-cinzel font-bold text-cream/90 leading-tight"
              style={{ fontSize: 'clamp(1.6rem, 3vw, 2.4rem)' }}
            >
              Bespoke Digital{' '}
              <span
                style={{
                  background: 'linear-gradient(135deg, #E2C98A, #C8A86B)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Solutions
              </span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-cormorant italic text-cream/45 max-w-sm lg:text-right"
            style={{ fontSize: '1.05rem' }}
          >
            Each project begins with understanding your business, your clientele, and your story.
          </motion.p>
        </div>

        {/* Asymmetric service grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr_1fr] gap-5">
          {services.map((service, i) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 60 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.75, delay: 0.1 + i * 0.18, ease: [0.22, 1, 0.36, 1] }}
              className={`card-base p-8 group cursor-default transition-all duration-500 hover:-translate-y-2 ${
                i === 1 ? 'lg:-mt-6 lg:mb-6' : ''
              }`}
            >
              {/* Background geometric ornament */}
              <div className="absolute bottom-4 right-4 opacity-5 group-hover:opacity-10 transition-opacity duration-500">
                <svg viewBox="0 0 60 60" fill="none" className="w-16 h-16">
                  <polygon
                    points="30,3 33,21 47,12 39,26 57,30 39,34 47,48 33,39 30,57 27,39 13,48 21,34 3,30 21,26 13,12 27,21"
                    stroke="#C8A86B"
                    strokeWidth="0.8"
                  />
                </svg>
              </div>

              {/* Category label */}
              <p className="section-label mb-5">{service.category}</p>

              {/* Icon */}
              <div className="mb-6">{service.icon}</div>

              {/* Title */}
              <h3
                className="font-cinzel font-semibold text-cream/90 mb-3 leading-snug"
                style={{ fontSize: '1.05rem' }}
              >
                {service.tagline}
              </h3>

              {/* Description */}
              <p className="text-cream/45 text-sm leading-relaxed mb-7 font-light">{service.description}</p>

              {/* Features */}
              <ul className="space-y-2.5">
                {service.features.map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-xs text-cream/40 font-light">
                    <span
                      className="w-1 h-1 rounded-full flex-shrink-0"
                      style={{ background: '#C8A86B', opacity: 0.6 }}
                    />
                    {f}
                  </li>
                ))}
              </ul>

              {/* Bottom accent line */}
              <motion.div
                className="absolute bottom-0 left-8 h-px"
                style={{ background: 'linear-gradient(90deg, rgba(200,168,107,0.5), transparent)' }}
                initial={{ width: 0 }}
                whileHover={{ width: '60%' }}
                transition={{ duration: 0.4 }}
              />
            </motion.article>
          ))}
        </div>

        {/* CTA below services */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-12 text-center"
        >
          <p className="font-cormorant italic text-cream/35 mb-6" style={{ fontSize: '1.1rem' }}>
            Ready to elevate your business online?
          </p>
          <a
            href="mailto:akhtar.sami@example.com"
            className="inline-block font-cinzel text-xs tracking-widest px-10 py-4 border border-gold/40 text-gold hover:bg-gold/8 hover:border-gold/70 transition-all duration-300"
          >
            Start a Conversation
          </a>
        </motion.div>
      </div>
    </section>
  )
}
