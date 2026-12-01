import { createRoute } from '@tanstack/react-router'
import { Route as rootRoute } from '../__root'
import { motion } from 'motion/react'
import { Monitor, Cloud, Brain, GitMerge, Lightbulb, ArrowRight } from 'lucide-react'
import { Link } from '@tanstack/react-router'
import { services } from '@/data/services'
import { methodology } from '@/data/methodology'

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: '/services',
  component: ServicesPage,
})

const ICONS: Record<string, React.ElementType> = { Monitor, Cloud, Brain, GitMerge, Lightbulb }

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] as const },
})

function ServicesPage() {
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
            <p className="text-xs font-semibold tracking-widest uppercase text-primary mb-3">Services</p>
            <h1 className="text-4xl sm:text-5xl font-bold mb-5 leading-tight">
              What we <span className="text-brand-gradient">deliver</span>
            </h1>
            <p className="text-muted-foreground leading-relaxed">
              We focus on understanding the problem before proposing a solution. Every engagement starts with your operational context, users and constraints.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services grid */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid sm:grid-cols-2 gap-6">
            {services.map((service, i) => {
              const Icon = ICONS[service.icon] ?? Monitor
              return (
                <motion.div key={service.id} {...reveal(i * 0.08)}>
                  <Link
                    to="/services/$slug"
                    params={{ slug: service.slug }}
                    className="group flex flex-col h-full rounded-2xl border border-border bg-card p-7 shadow-card hover:shadow-glow hover:border-primary/30 transition-all duration-300"
                  >
                    <div className="flex items-start gap-4 mb-5">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                        <Icon size={20} className="text-primary" />
                      </div>
                      <div>
                        <h2 className="font-semibold text-lg leading-snug mb-1">{service.title}</h2>
                        <p className="text-sm text-muted-foreground">{service.summary}</p>
                      </div>
                    </div>
                    <ul className="space-y-2 flex-1">
                      {service.capabilities.slice(0, 4).map((cap: string) => (
                        <li key={cap} className="flex items-start gap-2 text-xs text-muted-foreground">
                          <span className="mt-1.5 w-1 h-1 rounded-full bg-primary flex-shrink-0" />
                          {cap}
                        </li>
                      ))}
                    </ul>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary mt-5 group-hover:gap-2 transition-all duration-200">
                      View service details <ArrowRight size={12} />
                    </span>
                  </Link>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Delivery process */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div {...reveal()} className="mb-12 text-center">
            <p className="text-xs font-semibold tracking-widest uppercase text-primary mb-3">How We Engage</p>
            <h2 className="text-3xl font-bold">Our delivery process</h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {methodology.map((step, i) => (
              <motion.div key={step.step} {...reveal(i * 0.07)}>
                <div className="rounded-2xl border border-border bg-card p-5 shadow-card h-full">
                  <span className="text-xs font-bold text-primary mb-2 block">0{step.step} — {step.title}</span>
                  <p className="text-xs text-muted-foreground leading-relaxed">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <motion.div {...reveal()}>
            <h2 className="text-2xl font-bold mb-4">Ready to discuss your project?</h2>
            <p className="text-muted-foreground text-sm mb-6 max-w-md mx-auto">
              Tell us what you need. We'll review your requirements and suggest a practical approach.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-pill text-white text-sm font-semibold shadow-pill hover:opacity-90 transition-opacity"
            >
              Discuss a Project <ArrowRight size={15} />
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
