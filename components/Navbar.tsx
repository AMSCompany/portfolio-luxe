'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Stack', href: '#stack' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    setMenuOpen(false)
    const target = document.querySelector(href)
    if (target) target.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-obsidian/95 backdrop-blur-md border-b border-gold/10'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-5 flex items-center justify-between">
        {/* Logo / Monogram */}
        <a
          href="/"
          className="flex items-center gap-3 group"
        >
          <div className="relative w-9 h-9 flex items-center justify-center">
            <svg viewBox="0 0 36 36" fill="none" className="w-9 h-9">
              <polygon
                points="18,2 20,12 28,6 23,14 33,16 23,20 28,30 20,24 18,34 16,24 8,30 13,20 3,16 13,14 8,6 16,12"
                fill="none"
                stroke="#C8A86B"
                strokeWidth="0.8"
                opacity="0.6"
              />
              <circle cx="18" cy="18" r="7" fill="none" stroke="#C8A86B" strokeWidth="0.5" opacity="0.4" />
            </svg>
            <span
              className="absolute font-cinzel font-bold text-sm"
              style={{ color: '#C8A86B', lineHeight: 1 }}
            >
              S
            </span>
          </div>
          <div>
            <span className="font-cinzel text-sm tracking-widest text-cream/90 group-hover:text-gold transition-colors duration-300">
              SAMI AKHTAR
            </span>
          </div>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="font-cinzel text-xs tracking-widest text-cream/50 hover:text-gold transition-colors duration-300 uppercase"
            >
              {link.label}
            </a>
          ))}
          <a
            href="mailto:akhtar.sami@example.com"
            className="font-cinzel text-xs tracking-widest px-5 py-2.5 border border-gold/40 text-gold hover:bg-gold/10 hover:border-gold/70 transition-all duration-300"
          >
            Get a Quote
          </a>
        </nav>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col gap-1.5 p-2"
          aria-label="Toggle menu"
        >
          <motion.span
            animate={menuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
            className="block w-6 h-px bg-gold"
          />
          <motion.span
            animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
            className="block w-6 h-px bg-gold"
          />
          <motion.span
            animate={menuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
            className="block w-6 h-px bg-gold"
          />
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden bg-obsidian/98 backdrop-blur-md border-t border-gold/10 overflow-hidden"
          >
            <nav className="px-6 py-6 flex flex-col gap-5">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 }}
                  className="font-cinzel text-sm tracking-widest text-cream/60 hover:text-gold transition-colors uppercase"
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                href="mailto:akhtar.sami@example.com"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: navLinks.length * 0.07 }}
                className="font-cinzel text-sm tracking-widest px-5 py-3 border border-gold/40 text-gold text-center mt-2"
              >
                Get a Quote
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
