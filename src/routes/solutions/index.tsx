import { createRoute } from '@tanstack/react-router'
import { Route as rootRoute } from '../__root'
import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { capabilities } from '@/data/capabilities'

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: '/solutions',
  component: SolutionsPage,
})

const SOLUTION_THEMES = [
  {
    id: 'portals',
    title: 'Digital Engagement & Information Portals',
    description: 'Public-facing platforms that help organisations share information, manage resources and support community or stakeholder engagement.',
    examples: ['Municipal information hubs', 'Resource repositories with search and download', 'Event calendars and registration', 'Public dashboards and milestone trackers'],
  },
  {
    id: 'workflow',
    title: 'Workflow & Case Management',
    description: 'Internal platforms that digitise approval processes, track cases or submissions, and give teams a clear view of operational status.',
    examples: ['Submission and engagement tracking', 'Approval and review workflows', 'Role-based operational dashboards', 'Audit logging and activity records'],
  },
  {
    id: 'payments',
    title: 'Payment & Transaction Platforms',
    description: 'End-to-end payment workflows with integrations to payment providers, fraud detection, reconciliation and real-time notifications.',
    examples: ['QR-code and digital payment flows', 'Merchant and settlement management', 'Webhook-driven transaction processing', 'KYC and compliance workflows'],
  },
  {
    id: 'ai',
    title: 'AI-Assisted Knowledge & Document Processing',
    description: 'Systems that use AI to help users find information, extract data from documents and automate information-intensive tasks.',
    examples: ['Natural-language search over approved data', 'Document extraction and KYC automation', 'AI-assisted reporting and insights', 'RAG-based knowledge discovery'],
  },
  {
    id: 'integration',
    title: 'Systems & API Integration',
    description: 'Connecting existing platforms, third-party services and data sources so information flows reliably without manual intervention.',
    examples: ['REST API design and implementation', 'Third-party platform connectors', 'Event-driven data pipelines', 'Data synchronisation and migration'],
  },
  {
    id: 'cloud',
    title: 'Cloud Infrastructure & DevOps',
    description: 'Reliable, observable cloud environments with automated deployment, monitoring and operational practices appropriate to your scale.',
    examples: ['AWS serverless and containerised deployments', 'Infrastructure as Code with Terraform', 'CI/CD pipelines and release automation', 'Monitoring, alerting and backup'],
  },
]

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] as const },
})

function SolutionsPage() {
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
            <p className="text-xs font-semibold tracking-widest uppercase text-primary mb-3">Solutions</p>
            <h1 className="text-4xl sm:text-5xl font-bold mb-5 leading-tight">
              Capabilities grouped around{' '}
              <span className="text-brand-gradient">practical outcomes</span>
            </h1>
            <p className="text-muted-foreground leading-relaxed">
              These are solution areas we can address — not a catalogue of completed products. Every engagement is scoped and designed around your specific requirements.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Solution themes */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SOLUTION_THEMES.map((theme, i) => (
              <motion.div key={theme.id} {...reveal(i * 0.07)}>
                <div className="h-full rounded-2xl border border-border bg-card p-6 shadow-card hover:shadow-glow hover:border-primary/20 transition-all duration-300">
                  <h2 className="font-semibold text-base mb-2 leading-snug">{theme.title}</h2>
                  <p className="text-xs text-muted-foreground leading-relaxed mb-4">{theme.description}</p>
                  <ul className="space-y-1.5">
                    {theme.examples.map(ex => (
                      <li key={ex} className="flex items-start gap-2 text-xs text-muted-foreground">
                        <span className="mt-1.5 w-1 h-1 rounded-full bg-primary flex-shrink-0" />
                        {ex}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical capabilities */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div {...reveal()} className="mb-12 text-center">
            <p className="text-xs font-semibold tracking-widest uppercase text-primary mb-3">Technical Depth</p>
            <h2 className="text-3xl font-bold mb-4">Engineering capabilities</h2>
            <p className="text-muted-foreground text-sm max-w-xl mx-auto">
              Technologies are selected to suit project requirements — not the other way around.
            </p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {capabilities.map((group, gi) => (
              <motion.div key={group.group} {...reveal(gi * 0.06)}>
                <div className="rounded-2xl border border-border bg-card p-5 shadow-card h-full">
                  <h3 className="text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-3">{group.group}</h3>
                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((item: string) => (
                      <span key={item} className="text-[10px] px-2 py-0.5 rounded-full bg-accent border border-border text-accent-foreground">
                        {item}
                      </span>
                    ))}
                  </div>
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
            <h2 className="text-2xl font-bold mb-4">Have a specific challenge in mind?</h2>
            <p className="text-muted-foreground text-sm mb-6 max-w-md mx-auto">
              We'll work with you to understand the problem and propose a practical solution.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <a
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-pill text-white text-sm font-semibold shadow-pill hover:opacity-90 transition-opacity"
              >
                Discuss a Project <ArrowRight size={15} />
              </a>
              <a
                href="/services"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-border bg-card text-sm font-medium hover:bg-accent transition-colors"
              >
                View Our Services
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
