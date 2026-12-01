import { motion } from 'motion/react'
import { Monitor, Cloud, Brain, GitMerge, Lightbulb, ArrowRight } from 'lucide-react'
import { Link } from '@tanstack/react-router'
import { services } from '@/data/services'
import type { ServiceItem } from '@/types'

const ICONS: Record<string, React.ElementType> = { Monitor, Cloud, Brain, GitMerge, Lightbulb }

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] as const },
})

function FeaturedServiceCard({ service }: { service: ServiceItem }) {
  const Icon = ICONS[service.icon] ?? Monitor
  return (
    <motion.div {...reveal(0)} className="sm:col-span-2">
      <Link
        to="/services/$slug"
        params={{ slug: service.slug }}
        className="group grid sm:grid-cols-2 rounded-2xl border border-border bg-card shadow-card hover:shadow-glow hover:border-primary/30 transition-all duration-300 overflow-hidden h-full"
      >
        {/* Image */}
        {service.image && (
          <div className="relative h-56 sm:h-auto overflow-hidden">
            <img
              src={service.image}
              alt={service.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-card/30" />
          </div>
        )}

        {/* Content */}
        <div className="p-7 flex flex-col justify-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
            <Icon size={18} className="text-primary" />
          </div>
          <h3 className="font-bold text-xl leading-snug">{service.title}</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">{service.summary}</p>
          <ul className="space-y-1.5">
            {service.capabilities.slice(0, 3).map(cap => (
              <li key={cap} className="flex items-center gap-2 text-xs text-muted-foreground">
                <span className="w-1 h-1 rounded-full bg-primary flex-shrink-0" />
                {cap}
              </li>
            ))}
          </ul>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary group-hover:gap-2 transition-all duration-200">
            Learn more <ArrowRight size={12} />
          </span>
        </div>
      </Link>
    </motion.div>
  )
}

function ServiceCard({ service, index }: { service: ServiceItem; index: number }) {
  const Icon = ICONS[service.icon] ?? Monitor
  return (
    <motion.div {...reveal(index * 0.07)}>
      <Link
        to="/services/$slug"
        params={{ slug: service.slug }}
        className="group flex flex-col h-full rounded-2xl border border-border bg-card shadow-card hover:shadow-glow hover:border-primary/30 transition-all duration-300 overflow-hidden"
      >
        {service.image && (
          <div className="relative h-36 overflow-hidden">
            <img
              src={service.image}
              alt={service.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent" />
            <div className="absolute bottom-3 left-4">
              <div className="w-8 h-8 rounded-lg bg-primary/20 backdrop-blur-sm border border-primary/30 flex items-center justify-center">
                <Icon size={15} className="text-primary" />
              </div>
            </div>
          </div>
        )}
        <div className="p-5 flex flex-col flex-1">
          {!service.image && (
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
              <Icon size={18} className="text-primary" />
            </div>
          )}
          <h3 className="font-semibold text-base mb-2 leading-snug">{service.title}</h3>
          <p className="text-sm text-muted-foreground leading-relaxed flex-1">{service.summary}</p>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary mt-4 group-hover:gap-2 transition-all duration-200">
            Learn more <ArrowRight size={12} />
          </span>
        </div>
      </Link>
    </motion.div>
  )
}

export function ServicesOverview() {
  const [featured, ...rest] = services

  return (
    <section id="services" className="py-24 sm:py-32 bg-muted/30">
      <div className="max-w-6xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 text-center"
        >
          <p className="text-xs font-semibold tracking-widest uppercase text-primary mb-3">What We Do</p>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Services built around{' '}
            <span className="text-brand-gradient">your challenges</span>
          </h2>
          <p className="text-muted-foreground text-sm max-w-xl mx-auto">
            We focus on understanding the problem before proposing a solution. Every engagement starts with your operational context.
          </p>
        </motion.div>

        {/* Featured card full width, rest 2 per row */}
        <div className="grid sm:grid-cols-2 gap-5">
          <FeaturedServiceCard service={featured} />
          {rest.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i + 1} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-10 text-center"
        >
          <a
            href="/services"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-border bg-card text-sm font-medium hover:bg-accent transition-colors"
          >
            View All Services <ArrowRight size={14} />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
