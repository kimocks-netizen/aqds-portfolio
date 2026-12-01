import { motion } from 'motion/react'
import { methodology } from '@/data/methodology'

const STEP_COLORS = [
  'bg-primary/10 text-primary border-primary/20',
  'bg-secondary/10 text-secondary border-secondary/20',
  'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
  'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
  'bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-500/20',
  'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/20',
]

export function Approach() {
  return (
    <section id="approach" className="py-24 sm:py-32 bg-muted/30">
      <div className="max-w-6xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 text-center"
        >
          <p className="text-xs font-semibold tracking-widest uppercase text-primary mb-3">Our Approach</p>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            From challenge to{' '}
            <span className="text-brand-gradient">working solution</span>
          </h2>
          <p className="text-muted-foreground text-sm max-w-xl mx-auto">
            A structured, iterative process with clear review points and client approval gates at every stage.
          </p>
        </motion.div>

        {/* Desktop — horizontal steps */}
        <div className="hidden lg:grid grid-cols-6 gap-4 relative">
          {/* Connector line */}
          <div className="absolute top-8 left-[calc(100%/12)] right-[calc(100%/12)] h-px bg-border" />

          {methodology.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center text-center gap-3"
            >
              <div className={`relative z-10 w-16 h-16 rounded-2xl border flex flex-col items-center justify-center ${STEP_COLORS[i]}`}>
                <span className="text-[10px] font-semibold opacity-60">0{step.step}</span>
                <span className="text-xs font-bold">{step.title}</span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Mobile — vertical timeline */}
        <div className="lg:hidden relative">
          <div className="absolute left-6 top-0 bottom-0 w-px bg-border" />
          <div className="space-y-6">
            {methodology.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                className="relative pl-16"
              >
                <div className={`absolute left-0 w-12 h-12 rounded-xl border flex flex-col items-center justify-center ${STEP_COLORS[i]}`}>
                  <span className="text-[9px] font-semibold opacity-60">0{step.step}</span>
                  <span className="text-[10px] font-bold leading-none">{step.title}</span>
                </div>
                <div className="rounded-2xl border border-border bg-card p-4 shadow-card">
                  <h3 className="font-semibold text-sm mb-1">{step.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
