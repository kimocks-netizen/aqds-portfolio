import { createRoute } from '@tanstack/react-router'
import { Route as rootRoute } from '../__root'
import { motion } from 'motion/react'
import { ArrowRight, MapPin } from 'lucide-react'
import { company } from '@/data/company'
import { team } from '@/data/team'
import { methodology } from '@/data/methodology'

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: '/about',
  component: AboutPage,
})

const LinkedinIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
)

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] as const },
})

function AboutPage() {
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
            <p className="text-xs font-semibold tracking-widest uppercase text-primary mb-3">About</p>
            <h1 className="text-4xl sm:text-5xl font-bold mb-5 leading-tight">
              About{' '}
              <span className="text-brand-gradient">Adequate Strategies</span>
            </h1>
            <p className="text-muted-foreground leading-relaxed">{company.extendedDescription}</p>
          </motion.div>
        </div>
      </section>

      {/* Mission & vision */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid sm:grid-cols-2 gap-6 mb-16">
            <motion.div {...reveal(0)} className="rounded-2xl border border-border bg-card p-7 shadow-card">
              <p className="text-xs font-semibold tracking-widest uppercase text-primary mb-3">Vision</p>
              <p className="text-muted-foreground leading-relaxed text-sm">
                To contribute to a more connected and capable digital economy by delivering practical, reliable and accessible technology solutions.
              </p>
            </motion.div>
            <motion.div {...reveal(0.07)} className="rounded-2xl border border-border bg-card p-7 shadow-card">
              <p className="text-xs font-semibold tracking-widest uppercase text-primary mb-3">Mission</p>
              <p className="text-muted-foreground leading-relaxed text-sm">
                To turn organisational challenges into useful digital products and platforms through sound engineering, responsible technology choices and collaborative delivery.
              </p>
            </motion.div>
          </div>

          {/* Delivery methodology */}
          <motion.div {...reveal(0.1)} className="mb-16">
            <h2 className="text-2xl font-bold mb-8">How we deliver</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {methodology.map((step, i) => (
                <motion.div key={step.step} {...reveal(i * 0.06)}>
                  <div className="rounded-2xl border border-border bg-card p-5 shadow-card h-full">
                    <span className="text-xs font-bold text-primary mb-2 block">0{step.step} — {step.title}</span>
                    <p className="text-xs text-muted-foreground leading-relaxed">{step.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div {...reveal()} className="mb-10">
            <p className="text-xs font-semibold tracking-widest uppercase text-primary mb-3">Leadership</p>
            <h2 className="text-2xl font-bold">The team behind the work</h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-6">
            {team.map((member, i) => (
              <motion.div key={member.id} {...reveal(i * 0.08)}>
                <div className="h-full rounded-2xl border border-border bg-card p-6 shadow-card hover:shadow-glow transition-shadow duration-300 flex flex-col justify-between">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-16 h-16 rounded-full bg-primary/10 overflow-hidden flex-shrink-0">
                      <img
                        src={member.photo}
                        alt={member.name}
                        className="w-full h-full object-cover object-top"
                        onError={e => { (e.target as HTMLImageElement).style.display = 'none' }}
                      />
                    </div>
                    <div>
                      <h3 className="font-bold text-base leading-snug">{member.name}</h3>
                      <p className="text-xs text-primary font-medium mt-0.5">{member.title}</p>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                        <MapPin size={10} /> South Africa
                      </div>
                      {member.linkedin && (
                        <a
                          href={member.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors mt-1"
                        >
                          <LinkedinIcon /> LinkedIn
                        </a>
                      )}
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed text-justify">{member.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Company information */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div {...reveal()} className="mb-8">
            <h2 className="text-2xl font-bold">Company information</h2>
          </motion.div>
          <motion.div {...reveal(0.07)}>
            <div className="grid sm:grid-cols-2 gap-6 items-stretch">

              {/* Logo + description */}
              <div className="rounded-2xl border border-border bg-card p-7 shadow-card flex flex-col justify-between gap-6">
                <div>
                  <img
                    src="/adqs-dark-logo.png"
                    alt="Adequate Strategies"
                    className="dark:block hidden h-10 w-auto object-contain mb-5"
                    onError={e => { e.currentTarget.style.display = 'none' }}
                  />
                  <img
                    src="/adqs-light-logo.png"
                    alt="Adequate Strategies"
                    className="dark:hidden block h-10 w-auto object-contain mb-5"
                    onError={e => { e.currentTarget.style.display = 'none' }}
                  />
                  <p className="text-sm text-muted-foreground leading-relaxed">{company.extendedDescription}</p>
                </div>
                <p className="text-xs text-muted-foreground/60">{company.tagline}</p>
              </div>

              {/* Key details */}
              <div className="rounded-2xl border border-border bg-card p-7 shadow-card">
                <p className="text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-5">Company Details</p>
                <dl className="space-y-4">
                  {[
                    { label: 'Registration No.', value: company.registrationNumber },
                    { label: 'Email',            value: company.email },
                    { label: 'Telephone',        value: company.phone },
                    { label: 'Location',         value: company.location },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex flex-col gap-0.5">
                      <dt className="text-[10px] font-semibold tracking-widest uppercase text-muted-foreground/60">{label}</dt>
                      <dd className="text-sm font-medium">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <motion.div {...reveal()}>
            <h2 className="text-2xl font-bold mb-4">Ready to work together?</h2>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-pill text-white text-sm font-semibold shadow-pill hover:opacity-90 transition-opacity"
            >
              Get In Touch <ArrowRight size={15} />
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
