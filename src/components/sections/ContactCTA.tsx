import { motion } from 'motion/react'
import { ArrowRight, Mail, Phone } from 'lucide-react'
import { company } from '@/data/company'

export function ContactCTA() {
  return (
    <section id="contact" className="py-24 sm:py-32 bg-muted/30">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl mx-auto text-center">

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-xs font-semibold tracking-widest uppercase text-primary mb-3">Get In Touch</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Have a project{' '}
              <span className="text-brand-gradient">in mind?</span>
            </h2>
            <p className="text-muted-foreground text-sm mb-8 leading-relaxed">
              Tell us what you are looking to achieve. We will review your requirements and discuss a practical way forward.
            </p>

            <div className="flex flex-wrap gap-3 justify-center mb-10">
              <a
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-pill text-white text-sm font-semibold shadow-pill hover:opacity-90 transition-opacity"
              >
                Start a Conversation <ArrowRight size={15} />
              </a>
              <a
                href="/contact?type=tender"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-border bg-card text-sm font-medium hover:bg-accent transition-colors"
              >
                Request a Proposal
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
              <a
                href={`mailto:${company.email}`}
                className="inline-flex items-center gap-2 hover:text-foreground transition-colors"
              >
                <Mail size={14} className="text-primary" />
                {company.email}
              </a>
              <a
                href={`tel:${company.phone.replace(/\s/g, '')}`}
                className="inline-flex items-center gap-2 hover:text-foreground transition-colors"
              >
                <Phone size={14} className="text-primary" />
                {company.phone}
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
