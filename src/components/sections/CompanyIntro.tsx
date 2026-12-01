import { motion } from 'motion/react'
import { CheckCircle } from 'lucide-react'

const HOW_WE_WORK = [
  'Understand users, business context and intended outcomes before selecting technology.',
  'Design solutions that are responsive, maintainable and appropriate to the operating environment.',
  'Deliver iteratively, with review points, testing and clear acceptance criteria.',
  'Prioritise security, privacy, data integrity and operational continuity.',
  'Transfer knowledge and provide documentation so clients can manage their solutions confidently.',
]

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
})

export function CompanyIntro() {
  return (
    <section id="intro" className="py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-6">

        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-start">

          {/* Left */}
          <div>
            <motion.p {...reveal(0)} className="text-xs font-semibold tracking-widest uppercase text-primary mb-3">
              Who We Are
            </motion.p>
            <motion.h2 {...reveal(0.05)} className="text-3xl sm:text-4xl font-bold mb-6 leading-snug">
              Practical technology.{' '}
              <span className="text-brand-gradient">Thoughtful engineering.</span>
            </motion.h2>
            <motion.p {...reveal(0.1)} className="text-muted-foreground leading-relaxed mb-4">
              Adequate Strategies is a South African technology company focused on building digital platforms and software solutions that improve how organisations operate.
            </motion.p>
            <motion.p {...reveal(0.15)} className="text-muted-foreground leading-relaxed">
              We combine software engineering, cloud technologies and systems integration with a practical, collaborative approach to delivery — working closely with your team from discovery through to handover.
            </motion.p>
          </div>

          {/* Right — how we work */}
          <div>
            <motion.p {...reveal(0.1)} className="text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-5">
              How We Work
            </motion.p>
            <ul className="space-y-4">
              {HOW_WE_WORK.map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, delay: 0.1 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle size={16} className="text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-muted-foreground leading-relaxed">{item}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
