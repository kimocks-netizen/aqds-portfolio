import { createRoute } from '@tanstack/react-router'
import { Route as rootRoute } from '../__root'
import { motion } from 'motion/react'
import { ArrowRight, MapPin, Award, GraduationCap } from 'lucide-react'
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

const SPECIALIST_ROLES = [
  'UI/UX and accessibility specialist, where required',
  'GIS and geospatial data specialist, where required',
  'Quality assurance and testing specialist, where required',
  'Content, learning design or facilitation support, where required',
]

function AboutPage() {
  const lead = team[0]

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
      {lead && (
        <section className="py-20 bg-muted/30">
          <div className="max-w-6xl mx-auto px-6">
            <motion.div {...reveal()} className="mb-10">
              <p className="text-xs font-semibold tracking-widest uppercase text-primary mb-3">Leadership</p>
              <h2 className="text-2xl font-bold">Technical lead & delivery</h2>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {/* Profile card */}
              <motion.div {...reveal(0.07)} className="md:col-span-1">
                <div className="rounded-2xl border border-border bg-card p-6 shadow-card text-center">
                  <div className="w-20 h-20 rounded-full bg-primary/10 mx-auto mb-4 overflow-hidden">
                    <img
                      src={lead.photo}
                      alt={lead.name}
                      className="w-full h-full object-cover object-top"
                      onError={e => { (e.target as HTMLImageElement).style.display = 'none' }}
                    />
                  </div>
                  <h3 className="font-bold text-base">{lead.name}</h3>
                  <p className="text-xs text-primary font-medium mt-1 mb-3">{lead.title}</p>
                  <div className="flex items-center justify-center gap-1 text-xs text-muted-foreground mb-4">
                    <MapPin size={11} /> South Africa
                  </div>
                  {lead.linkedin && (
                    <a
                      href={lead.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors"
                    >
                      <LinkedinIcon /> LinkedIn Profile
                    </a>
                  )}
                </div>
              </motion.div>

              {/* Bio + credentials */}
              <motion.div {...reveal(0.1)} className="md:col-span-2 space-y-6">
                <p className="text-sm text-muted-foreground leading-relaxed">{lead.bio}</p>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="rounded-xl border border-border bg-card p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <GraduationCap size={14} className="text-primary" />
                      <span className="text-xs font-semibold">Education</span>
                    </div>
                    <ul className="space-y-1.5">
                      {lead.education.map((edu: string) => (
                        <li key={edu} className="text-xs text-muted-foreground leading-snug">{edu}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-xl border border-border bg-card p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <Award size={14} className="text-primary" />
                      <span className="text-xs font-semibold">AWS Certifications</span>
                    </div>
                    <ul className="space-y-1.5">
                      {lead.certifications.map((cert: string) => (
                        <li key={cert} className="text-xs text-muted-foreground leading-snug">{cert}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Delivery structure */}
            <motion.div {...reveal(0.15)} className="mt-10 rounded-2xl border border-border bg-card p-7 shadow-card">
              <h3 className="font-semibold text-base mb-2">Delivery structure</h3>
              <p className="text-sm text-muted-foreground mb-5 leading-relaxed">
                The Team Lead & Software Engineer is responsible for technical leadership, architecture, core engineering decisions, delivery coordination, quality oversight and client-facing technical reporting. Specialist resources are engaged according to agreed scope and required skills.
              </p>
              <ul className="grid sm:grid-cols-2 gap-2">
                {SPECIALIST_ROLES.map(role => (
                  <li key={role} className="flex items-start gap-2 text-xs text-muted-foreground">
                    <span className="mt-1.5 w-1 h-1 rounded-full bg-primary flex-shrink-0" />
                    {role}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </section>
      )}

      {/* Company information */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div {...reveal()} className="mb-8">
            <h2 className="text-2xl font-bold">Company information</h2>
          </motion.div>
          <motion.div {...reveal(0.07)} className="rounded-2xl border border-border bg-card p-7 shadow-card max-w-lg">
            <dl className="space-y-3 text-sm">
              {[
                { label: 'Registered name',   value: company.legalName },
                { label: 'Registration No.',  value: company.registrationNumber },
                { label: 'Business focus',    value: 'Digital solutions, software engineering and technology consulting' },
                { label: 'Email',             value: company.email },
                { label: 'Telephone',         value: company.phone },
                { label: 'Geographic market', value: company.location },
              ].map(({ label, value }) => (
                <div key={label} className="flex gap-4">
                  <dt className="text-muted-foreground w-36 flex-shrink-0 text-xs">{label}</dt>
                  <dd className="text-xs font-medium">{value}</dd>
                </div>
              ))}
            </dl>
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
