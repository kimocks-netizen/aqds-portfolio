import { createRoute, useNavigate } from '@tanstack/react-router'
import { Route as rootRoute } from '../__root'
import { motion } from 'motion/react'
import { ArrowLeft, ArrowRight, Monitor, Cloud, Brain, GitMerge, Lightbulb } from 'lucide-react'
import { Link } from '@tanstack/react-router'
import { services } from '@/data/services'
import { projects } from '@/data/projects'

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: '/services/$slug',
  component: ServiceDetailPage,
})

const ICONS: Record<string, React.ElementType> = { Monitor, Cloud, Brain, GitMerge, Lightbulb }

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] as const },
})

function ServiceDetailPage() {
  const { slug } = Route.useParams()
  const navigate = useNavigate()
  const service = services.find(s => s.slug === slug)

  if (!service) {
    return (
      <div className="min-h-screen pt-16 flex flex-col items-center justify-center gap-4">
        <p className="text-muted-foreground">Service not found.</p>
        <Link to="/services" className="text-primary hover:underline text-sm">Back to Services</Link>
      </div>
    )
  }

  const Icon = ICONS[service.icon] ?? Monitor
  const relatedProjects = projects.filter(p => p.serviceTag?.includes(service.serviceTag)).slice(0, 3)

  return (
    <div className="min-h-screen pt-16 bg-background">
      <div className="max-w-4xl mx-auto px-6 py-10">

        {/* Back */}
        <motion.button
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.35 }}
          onClick={() => navigate({ to: '/services' })}
          className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors mb-8"
        >
          <ArrowLeft size={13} /> Back to Services
        </motion.button>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12"
        >
          {service.image && (
            <div className="relative h-52 rounded-2xl overflow-hidden mb-6">
              <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
            </div>
          )}
          <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-5">
            <Icon size={24} className="text-primary" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold mb-4 leading-snug">{service.title}</h1>
          <p className="text-muted-foreground leading-relaxed max-w-2xl">{service.description}</p>
        </motion.div>

        {/* Capabilities */}
        <motion.div {...reveal(0.1)} className="mb-12">
          <h2 className="text-lg font-semibold mb-5">What this service includes</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {service.capabilities.map((cap: string, i: number) => (
              <div key={i} className="flex items-start gap-3 p-4 rounded-xl border border-border bg-card">
                <span className="mt-1 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                <span className="text-sm text-muted-foreground">{cap}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Related projects */}
        {relatedProjects.length > 0 && (
          <motion.div {...reveal(0.2)} className="mb-12">
            <h2 className="text-lg font-semibold mb-5">Related work</h2>
            <div className="grid sm:grid-cols-3 gap-4">
              {relatedProjects.map(project => (
                <Link
                  key={project.id}
                  to="/projects/$id"
                  params={{ id: project.id }}
                  className="group rounded-xl border border-border bg-card p-4 shadow-card hover:shadow-glow hover:border-primary/30 transition-all duration-300"
                >
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20 mb-2 inline-block">
                    {project.attribution}
                  </span>
                  <h3 className="text-sm font-medium leading-snug mb-1 group-hover:text-primary transition-colors">{project.title}</h3>
                  <p className="text-xs text-muted-foreground line-clamp-2">{project.description}</p>
                </Link>
              ))}
            </div>
          </motion.div>
        )}

        {/* CTA */}
        <motion.div {...reveal(0.3)} className="rounded-2xl border border-border bg-card p-8 text-center">
          <h2 className="text-xl font-bold mb-3">Interested in this service?</h2>
          <p className="text-muted-foreground text-sm mb-6 max-w-md mx-auto">
            Tell us about your project and we'll discuss how we can help.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-pill text-white text-sm font-semibold shadow-pill hover:opacity-90 transition-opacity"
          >
            Discuss This Service <ArrowRight size={15} />
          </a>
        </motion.div>
      </div>
    </div>
  )
}
