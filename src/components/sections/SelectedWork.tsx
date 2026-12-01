import { motion } from 'motion/react'
import { ArrowRight, ExternalLink } from 'lucide-react'
import { Link, useNavigate } from '@tanstack/react-router'
import { projects } from '@/data/projects'
import type { ProjectAttribution, ProjectItem } from '@/types'

const ATTRIBUTION_STYLES: Record<ProjectAttribution, string> = {
  'Company Delivery':      'bg-primary/10 text-primary border-primary/20',
  'Leadership Experience': 'bg-secondary/10 text-secondary border-secondary/20',
  'Prototype':             'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
  'Partner Delivery':      'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
}

const featured = projects.filter(p => p.featured).slice(0, 4)

function FeaturedProjectCard({ project }: { project: ProjectItem }) {
  const navigate = useNavigate()
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      onClick={() => navigate({ to: '/projects/$id', params: { id: project.id } })}
      className="group grid md:grid-cols-2 rounded-2xl overflow-hidden border border-border bg-card shadow-card hover:shadow-glow hover:border-primary/30 transition-all duration-300 cursor-pointer mb-5"
    >
      {project.image && (
        <div className="relative h-56 md:h-auto overflow-hidden">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-card/30" />
        </div>
      )}
      <div className="p-7 flex flex-col justify-center gap-4">
        <div className="flex flex-wrap gap-2">
          <span className={`text-[10px] font-semibold px-2.5 py-0.5 rounded-full border ${ATTRIBUTION_STYLES[project.attribution]}`}>
            {project.attribution}
          </span>
          {project.category.slice(0, 2).map(c => (
            <span key={c} className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-accent border border-border text-muted-foreground capitalize">
              {c === 'ai' ? 'AI / ML' : c === 'data' ? 'Data Eng.' : c}
            </span>
          ))}
        </div>
        <h3 className="text-xl sm:text-2xl font-bold leading-snug group-hover:text-primary transition-colors">
          {project.title}
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">{project.description}</p>
        {project.metrics.length > 0 && (
          <ul className="space-y-1">
            {project.metrics.slice(0, 3).map(m => (
              <li key={m} className="flex items-center gap-2 text-xs text-muted-foreground">
                <span className="w-1 h-1 rounded-full bg-primary flex-shrink-0" />
                {m}
              </li>
            ))}
          </ul>
        )}
        <div className="flex flex-wrap gap-1.5">
          {project.tech.slice(0, 5).map(t => (
            <span key={t} className="text-[10px] px-2 py-0.5 rounded-full bg-accent border border-border text-accent-foreground">{t}</span>
          ))}
          {project.tech.length > 5 && (
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-accent border border-border text-muted-foreground">+{project.tech.length - 5} more</span>
          )}
        </div>
        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary group-hover:gap-3 transition-all duration-200">
          View Project <ArrowRight size={14} />
        </span>
      </div>
    </motion.div>
  )
}

function ProjectCard({ project, index }: { project: ProjectItem; index: number }) {
  const navigate = useNavigate()
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      onClick={() => navigate({ to: '/projects/$id', params: { id: project.id } })}
      className="group rounded-2xl border border-border bg-card shadow-card hover:shadow-glow hover:border-primary/30 transition-all duration-300 cursor-pointer overflow-hidden flex flex-col"
    >
      {project.image && (
        <div className="relative h-40 overflow-hidden">
          <img src={project.image} alt={project.title} className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500" />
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
        <h3 className="font-semibold text-sm sm:text-base leading-snug">{project.title}</h3>
        <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2 flex-1">{project.description}</p>
        <div className="flex flex-wrap gap-1 pt-2 border-t border-border/50">
          {project.tech.slice(0, 4).map(t => (
            <span key={t} className="text-[10px] px-2 py-0.5 rounded-full bg-accent border border-border text-accent-foreground">{t}</span>
          ))}
          {project.tech.length > 4 && (
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-accent border border-border text-muted-foreground">+{project.tech.length - 4} more</span>
          )}
        </div>
      </div>
    </motion.div>
  )
}

export function SelectedWork() {
  const [hero, ...rest] = featured

  return (
    <section id="work" className="py-24 sm:py-32 bg-muted/30">
      <div className="max-w-6xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 text-center"
        >
          <p className="text-xs font-semibold tracking-widest uppercase text-primary mb-3">Selected Work</p>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Projects that demonstrate{' '}
            <span className="text-brand-gradient">what we can deliver</span>
          </h2>
          <p className="text-muted-foreground text-sm max-w-xl mx-auto">
            Each project is clearly attributed — distinguishing company delivery, professional leadership experience and prototypes.
          </p>
        </motion.div>

        {/* Featured hero card */}
        {hero && <FeaturedProjectCard project={hero} />}

        {/* Remaining 3 in a row */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
          {rest.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center"
        >
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-border bg-card text-sm font-medium hover:bg-accent transition-colors"
          >
            View All Work <ArrowRight size={14} />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
