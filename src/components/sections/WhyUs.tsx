import { motion } from 'motion/react'
import { Code2, Settings, Shield, Puzzle, Users, BookOpen } from 'lucide-react'

const DIFFERENTIATORS = [
  {
    icon: Code2,
    title: 'Technical leadership close to delivery',
    description: 'The same person who leads architecture decisions is involved in the build — no handoff gap between strategy and execution.',
  },
  {
    icon: Settings,
    title: 'Solutions shaped around your requirements',
    description: 'We start with your operational context, users and constraints — not a preferred technology stack.',
  },
  {
    icon: Puzzle,
    title: 'Full-stack and cloud engineering capability',
    description: 'From frontend interfaces to backend services, cloud infrastructure and integrations — delivered as a coherent whole.',
  },
  {
    icon: Shield,
    title: 'Security and maintainability by default',
    description: 'Access control, secure API patterns, audit logging and POPIA-aware design are built in, not added later.',
  },
  {
    icon: Users,
    title: 'Specialist support when scope requires it',
    description: 'We engage specialist resources — UX, GIS, QA, content — based on project needs, confirmed with you before engagement.',
  },
  {
    icon: BookOpen,
    title: 'Knowledge transfer and documentation',
    description: 'We hand over systems your team can manage. Training, operating procedures and documentation are part of every delivery.',
  },
]

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] as const },
})

export function WhyUs() {
  return (
    <section id="why-us" className="py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 text-center"
        >
          <p className="text-xs font-semibold tracking-widest uppercase text-primary mb-3">Why Adequate Strategies</p>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            A practical partner for{' '}
            <span className="text-brand-gradient">technology delivery</span>
          </h2>
          <p className="text-muted-foreground text-sm max-w-xl mx-auto">
            We focus on what matters: understanding your problem, building the right solution and making sure your team can run it.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {DIFFERENTIATORS.map((item, i) => {
            const Icon = item.icon
            const isLast = i === DIFFERENTIATORS.length - 1
            return (
              <motion.div
                key={item.title}
                {...reveal(i * 0.07)}
                className={isLast ? 'sm:col-span-2 lg:col-span-3' : ''}
              >
                <div className="h-full rounded-2xl border border-border bg-card p-6 shadow-card hover:shadow-glow hover:border-primary/20 transition-all duration-300">
                  <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                    <Icon size={16} className="text-primary" />
                  </div>
                  <h3 className="font-semibold text-sm mb-2 leading-snug">{item.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
