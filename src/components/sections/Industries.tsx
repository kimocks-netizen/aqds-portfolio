import { motion } from 'motion/react'
import { industries } from '@/data/industries'

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] as const },
})

export function Industries() {
  return (
    <section id="industries" className="py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 text-center"
        >
          <p className="text-xs font-semibold tracking-widest uppercase text-primary mb-3">Who We Work With</p>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Technology for organisations with{' '}
            <span className="text-brand-gradient">real operational needs</span>
          </h2>
          <p className="text-muted-foreground text-sm max-w-xl mx-auto">
            We work across sectors where practical, maintainable digital solutions make a measurable difference.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {industries.map((industry, i) => {
            const isLast = i === industries.length - 1
            return (
              <motion.div
                key={industry.id}
                {...reveal(i * 0.07)}
                className={isLast ? 'sm:col-span-2 lg:col-span-3' : ''}
              >
                <div className="h-full rounded-2xl border border-border bg-card p-6 shadow-card hover:shadow-glow hover:border-primary/20 transition-all duration-300">
                  <h3 className="font-semibold text-sm mb-2">{industry.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed mb-4">{industry.description}</p>
                  <ul className="space-y-2">
                    {industry.problems.map((problem, pi) => (
                      <li key={pi} className="flex items-start gap-2 text-xs text-muted-foreground">
                        <span className="mt-1.5 w-1 h-1 rounded-full bg-primary flex-shrink-0" />
                        <span className="leading-snug">{problem}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
