'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const primarySkill = {
  name: 'Python',
  level: 88,
  description: 'Data manipulation, backend scripting, automation, and rapid prototyping. The foundation of analytical work.',
  tags: ['Django / Flask', 'Data Analysis', 'Automation', 'APIs'],
}

const secondarySkills = [
  {
    name: 'JavaScript',
    level: 82,
    description: 'Interactive frontends, async logic, and modern ES2024+ patterns.',
    tags: ['ES2024+', 'Node.js', 'DOM APIs'],
  },
  {
    name: 'Java',
    level: 70,
    description: 'Object-oriented architecture and academic-grade algorithms.',
    tags: ['OOP', 'Data Structures', 'Spring'],
  },
  {
    name: 'HTML5',
    level: 92,
    description: 'Semantic, accessible markup that search engines and assistive tech love.',
    tags: ['Semantic', 'Accessibility', 'SEO'],
  },
  {
    name: 'CSS3',
    level: 85,
    description: 'Responsive layouts, custom properties, and expressive animations.',
    tags: ['Tailwind', 'Grid / Flex', 'Animations'],
  },
]

function SkillBar({ level, inView, delay = 0 }: { level: number; inView: boolean; delay?: number }) {
  return (
    <div className="h-0.5 w-full bg-cream/8 rounded-full overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        animate={inView ? { width: `${level}%` } : { width: 0 }}
        transition={{ duration: 1.2, delay, ease: [0.22, 1, 0.36, 1] }}
        className="h-full rounded-full"
        style={{ background: 'linear-gradient(90deg, #8A7348, #C8A86B, #E2C98A)' }}
      />
    </div>
  )
}

export default function Skills() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="stack" className="relative py-24 lg:py-32" ref={ref}>
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(200,168,107,0.12), transparent)' }} />

      {/* Subtle emerald glow top-right */}
      <div
        className="absolute top-0 right-0 w-96 h-96 pointer-events-none"
        style={{ background: 'radial-gradient(circle at top right, rgba(45,106,79,0.07), transparent 60%)' }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <p className="section-label mb-4">Technologies</p>
          <h2
            className="font-cinzel font-bold text-cream/90"
            style={{ fontSize: 'clamp(1.6rem, 3vw, 2.4rem)' }}
          >
            The{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #E2C98A, #C8A86B)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Stack
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-8">
          {/* Python — featured card */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="card-base p-10 relative group"
            style={{ borderTopColor: 'rgba(200,168,107,0.5)' }}
          >
            {/* Large background letter */}
            <div
              className="absolute top-4 right-6 font-cinzel font-black text-8xl text-gold/5 group-hover:text-gold/8 transition-colors duration-500 leading-none select-none"
              aria-hidden="true"
            >
              Py
            </div>

            <div className="relative z-10">
              <div className="flex items-center justify-between mb-2">
                <span className="section-label">Core Language</span>
                <span
                  className="font-cinzel text-xs font-bold"
                  style={{
                    background: 'linear-gradient(135deg, #E2C98A, #C8A86B)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  {primarySkill.level}%
                </span>
              </div>

              <h3 className="font-cinzel font-bold text-cream/95 mb-5" style={{ fontSize: '2rem' }}>
                {primarySkill.name}
              </h3>

              <SkillBar level={primarySkill.level} inView={inView} delay={0.3} />

              <p className="text-cream/45 text-sm leading-relaxed mt-5 mb-6 font-light">
                {primarySkill.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {primarySkill.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 font-cinzel text-xs tracking-wide border"
                    style={{ borderColor: 'rgba(200,168,107,0.25)', color: 'rgba(200,168,107,0.7)' }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Secondary skills grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {secondarySkills.map((skill, i) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.65, delay: 0.2 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="card-base p-6 group hover:-translate-y-1 transition-transform duration-300"
              >
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-cinzel font-semibold text-cream/85" style={{ fontSize: '0.95rem' }}>
                    {skill.name}
                  </h3>
                  <span className="text-xs font-cinzel text-gold/60">{skill.level}%</span>
                </div>

                <SkillBar level={skill.level} inView={inView} delay={0.3 + i * 0.1} />

                <p className="text-cream/35 text-xs leading-relaxed mt-3 mb-3 font-light line-clamp-2">
                  {skill.description}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {skill.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2 py-0.5"
                      style={{ color: 'rgba(200,168,107,0.45)', background: 'rgba(200,168,107,0.05)' }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom tools strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-10 pt-8 border-t border-gold/8"
        >
          <p className="section-label mb-5 opacity-50">Also comfortable with</p>
          <div className="flex flex-wrap gap-3">
            {['Next.js', 'React', 'Tailwind CSS', 'Framer Motion', 'Git', 'VS Code', 'Figma', 'SQL'].map(
              (tool, i) => (
                <motion.span
                  key={tool}
                  initial={{ opacity: 0 }}
                  animate={inView ? { opacity: 1 } : {}}
                  transition={{ delay: 0.8 + i * 0.05 }}
                  className="px-3 py-1.5 text-xs font-light text-cream/40 border border-cream/8 hover:border-gold/25 hover:text-cream/60 transition-all duration-200 cursor-default"
                >
                  {tool}
                </motion.span>
              )
            )}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
