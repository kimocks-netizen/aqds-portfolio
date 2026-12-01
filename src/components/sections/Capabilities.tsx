import { motion } from 'motion/react'
import { TECH_ICONS } from '@/lib/tech-icons'
import { capabilities } from '@/data/capabilities'

const GROUP_COLORS: Record<string, string> = {
  'Web & Application Development': 'bg-primary/10 text-primary border-primary/20',
  'Backend & API Engineering':     'bg-secondary/10 text-secondary border-secondary/20',
  'Cloud & Infrastructure':        'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
  'DevOps & Delivery':             'bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-500/20',
  'Data & Storage':                'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
  'AI & Intelligent Automation':   'bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-500/20',
  'Security & Access Management':  'bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20',
}

export function Capabilities() {
  return (
    <section id="solutions" className="py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 text-center"
        >
          <p className="text-xs font-semibold tracking-widest uppercase text-primary mb-3">Capabilities</p>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Engineering capabilities for{' '}
            <span className="text-brand-gradient">real-world challenges</span>
          </h2>
          <p className="text-muted-foreground text-sm max-w-xl mx-auto">
            Technologies are selected to suit project requirements, client capacity, security needs and long-term operating costs.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {capabilities.map((group, gi) => {
            const isLast = gi === capabilities.length - 1
            return (
              <motion.div
                key={group.group}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: gi * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className={isLast ? 'sm:col-span-2 lg:col-span-3' : ''}
              >
                <div className="h-full rounded-2xl border border-border bg-card p-5 shadow-card hover:shadow-glow transition-shadow duration-300">
                  <h3 className="text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-1">
                    {group.group}
                  </h3>
                  <p className="text-[10px] text-muted-foreground/70 mb-3 leading-relaxed">{group.examples}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((item: string) => {
                      const icon = TECH_ICONS[item]
                      const colorClass = GROUP_COLORS[group.group] ?? 'bg-accent text-accent-foreground border-border'
                      return (
                        <span
                          key={item}
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${colorClass}`}
                        >
                          {icon && (
                            <img
                              src={icon}
                              alt={item}
                              className="w-3.5 h-3.5 object-contain flex-shrink-0"
                              onError={e => { (e.target as HTMLImageElement).style.display = 'none' }}
                            />
                          )}
                          {item}
                        </span>
                      )
                    })}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
