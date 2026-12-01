import { createRoute } from '@tanstack/react-router'
import { Route as rootRoute } from '../__root'
import { useState } from 'react'
import { motion } from 'motion/react'
import { ArrowRight, ExternalLink } from 'lucide-react'
import { useNavigate } from '@tanstack/react-router'
import { projects } from '@/data/projects'
import type { ProjectAttribution } from '@/types'

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: '/projects',
  component: ProjectsPage,
})

type Filter = 'all' | ProjectAttribution

const FILTERS: { label: string; value: Filter }[] = [
  { label: 'All',                   value: 'all' },
  { label: 'Company Delivery',      value: 'Company Delivery' },
  { label: 'Leadership Experience', value: 'Leadership Experience' },
  { label: 'Prototype',             value: 'Prototype' },
]

const ATTRIBUTION_STYLES: Record<ProjectAttribution, string> = {
  'Company Delivery':     'bg-primary/10 text-primary border-primary/20',
  'Leadership Experience':'bg-secondary/10 text-secondary border-secondary/20',
  'Prototype':            'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
  'Partner Delivery':     'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
}

function ProjectsPage() {
  const navigate = useNavigate()
  const [active, setActive] = useState<Filter>('all')

  const filtered = active === 'all' ? projects : projects.filter(p => p.attribution === active)

  return (
    <div className="min-h-screen pt-16 bg-background">

      {/* Page hero */}
      <section className="py-20 sm:py-28 bg-muted/30">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            <p className="text-xs font-semibold tracking-widest uppercase text-primary mb-3">Our Work</p>
            <h1 className="text-4xl sm:text-5xl font-bold mb-5 leading-tight">
              Selected <span className="text-brand-gradient">work & experience</span>
            </h1>
            <p className="text-muted-foreground leading-relaxed">
              Each project is clearly attributed — distinguishing company delivery, professional leadership experience contributed by our team lead, and prototypes.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Projects */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">

          {/* Filter tabs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-wrap gap-2 mb-10"
          >
            {FILTERS.map(f => (
              <button
                key={f.value}
                onClick={() => setActive(f.value)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-all duration-200 ${
                  active === f.value
                    ? 'bg-pill text-white border-transparent shadow-pill'
                    : 'bg-card border-border text-muted-foreground hover:text-foreground hover:border-primary/40'
                }`}
              >
                {f.label}
              </button>
            ))}
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => navigate({ to: '/projects/$id', params: { id: project.id } })}
                className="group rounded-2xl border border-border bg-card shadow-card hover:shadow-glow hover:border-primary/30 transition-all duration-300 cursor-pointer overflow-hidden flex flex-col"
              >
                {project.image && (
                  <div className="relative h-40 overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent" />
                  </div>
                )}

                <div className="p-5 flex flex-col flex-1 gap-3">
                  <div className="flex items-start justify-between gap-2">
                    <span className={`text-[10px] font-semibold px-2.5 py-0.5 rounded-full border ${ATTRIBUTION_STYLES[project.attribution]}`}>
                      {project.attribution}
                    </span>
                    <ExternalLink size={13} className="text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0 mt-0.5" />
                  </div>

                  <h3 className="font-semibold text-sm leading-snug">{project.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3 flex-1">{project.description}</p>

                  <div className="flex flex-wrap gap-1 pt-2 border-t border-border/50">
                    {project.tech.slice(0, 4).map(t => (
                      <span key={t} className="text-[10px] px-2 py-0.5 rounded-full bg-accent border border-border text-accent-foreground">
                        {t}
                      </span>
                    ))}
                    {project.tech.length > 4 && (
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-accent border border-border text-muted-foreground">
                        +{project.tech.length - 4} more
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-2xl font-bold mb-4">Have a project in mind?</h2>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-pill text-white text-sm font-semibold shadow-pill hover:opacity-90 transition-opacity"
            >
              Start a Conversation <ArrowRight size={15} />
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
