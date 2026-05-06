'use client'

import { motion } from 'framer-motion'

const footerLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Stack', href: '#stack' },
  { label: 'Pricing', href: '#pricing' },
]

export default function Footer() {
  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer id="contact" className="relative pt-20 pb-10">
      {/* Top separator */}
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(200,168,107,0.2), transparent)' }} />

      {/* Ambient glow */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-64 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at bottom, rgba(200,168,107,0.04), transparent 70%)' }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* CTA Block */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          {/* Large mandala monogram */}
          <div className="flex justify-center mb-8">
            <div className="relative w-24 h-24">
              <svg viewBox="0 0 96 96" fill="none" className="w-full h-full animate-spin-slower">
                <circle cx="48" cy="48" r="44" stroke="#C8A86B" strokeWidth="0.4" strokeDasharray="3 6" opacity="0.3" />
                {Array.from({ length: 8 }, (_, i) => {
                  const angle = (i * 45 * Math.PI) / 180
                  const x = 48 + 44 * Math.cos(angle)
                  const y = 48 + 44 * Math.sin(angle)
                  return <circle key={i} cx={x} cy={y} r="1.5" fill="#C8A86B" opacity="0.4" />
                })}
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span
                  className="font-cinzel font-bold text-4xl"
                  style={{
                    background: 'linear-gradient(135deg, #E2C98A, #C8A86B)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  S
                </span>
              </div>
            </div>
          </div>

          <h2
            className="font-cinzel font-bold text-cream/85 mb-4"
            style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)' }}
          >
            Let&apos;s Build Something{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #E2C98A, #C8A86B)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Exceptional
            </span>
          </h2>

          <p className="font-cormorant italic text-cream/40 mb-8 max-w-md mx-auto" style={{ fontSize: '1.1rem' }}>
            Ready to bring your business online with a website that reflects your true standard of excellence?
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="mailto:akhtar.sami@example.com"
              className="group relative font-cinzel text-xs tracking-widest px-10 py-4 overflow-hidden"
              style={{ background: 'linear-gradient(135deg, #C8A86B, #8A7348)', color: '#0C0C0E' }}
            >
              <span className="relative z-10 font-bold">Get a Quote</span>
            </a>
            <a
              href="mailto:akhtar.sami@example.com"
              className="font-cinzel text-xs tracking-widest px-10 py-4 border border-gold/35 text-cream/60 hover:text-gold hover:border-gold/60 transition-all duration-300"
            >
              akhtar.sami@example.com
            </a>
          </div>
        </motion.div>

        {/* Footer bottom bar */}
        <div
          className="flex flex-col md:flex-row items-center justify-between gap-6 pt-8"
          style={{ borderTop: '1px solid rgba(200,168,107,0.08)' }}
        >
          {/* Brand */}
          <div className="text-center md:text-left">
            <p className="font-cinzel text-sm tracking-widest text-cream/60">SAMI AKHTAR</p>
            <p className="font-cormorant italic text-cream/25 text-sm mt-0.5">Brussels · Belgium · World</p>
          </div>

          {/* Nav links */}
          <nav className="flex items-center gap-6">
            {footerLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNav(e, link.href)}
                className="font-cinzel text-xs tracking-widest text-cream/30 hover:text-gold/70 transition-colors duration-200 uppercase"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right note */}
          <p className="font-light text-xs text-cream/20">
            &copy; {new Date().getFullYear()} Sami Akhtar
          </p>
        </div>
      </div>
    </footer>
  )
}
