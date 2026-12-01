import { createRoute } from '@tanstack/react-router'
import { Route as rootRoute } from '../__root'
import { useState } from 'react'
import { motion } from 'motion/react'
import { Mail, Phone, MapPin, Send } from 'lucide-react'
import { Link } from '@tanstack/react-router'
import { company } from '@/data/company'
import { toast } from 'sonner'
import { sendContactEmail } from '@/lib/email'

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: '/contact',
  component: ContactPage,
})

const ENQUIRY_TYPES = [
  { value: 'general',     label: 'General Enquiry' },
  { value: 'project',     label: 'Project' },
  { value: 'tender',      label: 'Tender / Proposal' },
  { value: 'partnership', label: 'Partnership' },
  { value: 'support',     label: 'Support' },
]

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] as const },
})

function ContactPage() {
  const preselectedType = new URLSearchParams(window.location.search).get('type') ?? ''

  const [form, setForm] = useState({
    name: '',
    organisation: '',
    email: '',
    phone: '',
    enquiryType: preselectedType || 'general',
    message: '',
    consent: false,
  })
  const [submitting, setSubmitting] = useState(false)

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    const { name, value, type } = e.target
    setForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!form.consent) {
      toast.error('Please confirm your consent to be contacted.')
      return
    }
    setSubmitting(true)
    try {
      await sendContactEmail({
        name: form.name,
        organisation: form.organisation,
        email: form.email,
        phone: form.phone,
        enquiryType: form.enquiryType,
        message: form.message,
      })
      toast.success('Message sent. We will be in touch shortly.')
      setForm({ name: '', organisation: '', email: '', phone: '', enquiryType: 'general', message: '', consent: false })
    } catch {
      toast.error('Something went wrong. Please email us directly at admin@adqs.co.za')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen pt-16 bg-background">

      {/* Page hero */}
      <section className="py-20 sm:py-28 bg-muted/30">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div {...reveal(0)} className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest uppercase text-primary mb-3">Contact</p>
            <h1 className="text-4xl sm:text-5xl font-bold mb-5 leading-tight">
              Let's discuss{' '}
              <span className="text-brand-gradient">your project</span>
            </h1>
            <p className="text-muted-foreground leading-relaxed">
              Tell us what you are looking to achieve. We will review your requirements and discuss a practical way forward.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-10">

            {/* Contact details */}
            <motion.div {...reveal(0.05)} className="space-y-5">
              <h2 className="font-semibold text-base">Get in touch directly</h2>

              <a
                href={`mailto:${company.email}`}
                className="flex items-start gap-3 p-4 rounded-xl border border-border bg-card hover:border-primary/30 hover:shadow-glow transition-all duration-200 group"
              >
                <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Mail size={15} className="text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-0.5">Email</p>
                  <p className="text-sm font-medium group-hover:text-primary transition-colors">{company.email}</p>
                </div>
              </a>

              <a
                href={`tel:${company.phone.replace(/\s/g, '')}`}
                className="flex items-start gap-3 p-4 rounded-xl border border-border bg-card hover:border-primary/30 hover:shadow-glow transition-all duration-200 group"
              >
                <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Phone size={15} className="text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-0.5">Telephone</p>
                  <p className="text-sm font-medium group-hover:text-primary transition-colors">{company.phone}</p>
                </div>
              </a>

              <div className="flex items-start gap-3 p-4 rounded-xl border border-border bg-card">
                <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <MapPin size={15} className="text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-0.5">Location</p>
                  <p className="text-sm font-medium">{company.location}</p>
                </div>
              </div>

              <p className="text-xs text-muted-foreground leading-relaxed pt-2">
                By submitting this form you consent to Adequate Strategies processing your information to respond to your enquiry.{' '}
                <Link to="/privacy" className="text-primary hover:underline">Privacy Notice</Link>
              </p>
            </motion.div>

            {/* Form */}
            <motion.div {...reveal(0.1)} className="md:col-span-2">
              <form onSubmit={handleSubmit} className="rounded-2xl border border-border bg-card p-7 shadow-card space-y-5">

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-xs font-medium mb-1.5">Name <span className="text-destructive">*</span></label>
                    <input
                      id="name" name="name" type="text" required
                      value={form.name} onChange={handleChange}
                      className="w-full px-3 py-2 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-shadow"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="organisation" className="block text-xs font-medium mb-1.5">Organisation <span className="text-muted-foreground">(optional)</span></label>
                    <input
                      id="organisation" name="organisation" type="text"
                      value={form.organisation} onChange={handleChange}
                      className="w-full px-3 py-2 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-shadow"
                      placeholder="Your organisation"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="email" className="block text-xs font-medium mb-1.5">Work email <span className="text-destructive">*</span></label>
                    <input
                      id="email" name="email" type="email" required
                      value={form.email} onChange={handleChange}
                      className="w-full px-3 py-2 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-shadow"
                      placeholder="you@organisation.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-xs font-medium mb-1.5">Phone <span className="text-muted-foreground">(optional)</span></label>
                    <input
                      id="phone" name="phone" type="tel"
                      value={form.phone} onChange={handleChange}
                      className="w-full px-3 py-2 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-shadow"
                      placeholder="+27 ..."
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="enquiryType" className="block text-xs font-medium mb-1.5">Enquiry type <span className="text-destructive">*</span></label>
                  <select
                    id="enquiryType" name="enquiryType" required
                    value={form.enquiryType} onChange={handleChange}
                    className="w-full px-3 py-2 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-shadow"
                  >
                    {ENQUIRY_TYPES.map(t => (
                      <option key={t.value} value={t.value}>{t.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-medium mb-1.5">Message <span className="text-destructive">*</span></label>
                  <textarea
                    id="message" name="message" required rows={5}
                    value={form.message} onChange={handleChange}
                    className="w-full px-3 py-2 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-shadow resize-none"
                    placeholder="Tell us about your project, requirements or question..."
                  />
                </div>

                <div className="flex items-start gap-3">
                  <input
                    id="consent" name="consent" type="checkbox"
                    checked={form.consent} onChange={handleChange}
                    className="mt-0.5 w-4 h-4 rounded border-input accent-primary flex-shrink-0"
                  />
                  <label htmlFor="consent" className="text-xs text-muted-foreground leading-relaxed">
                    I consent to Adequate Strategies contacting me regarding my enquiry. <span className="text-destructive">*</span>
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-pill text-white text-sm font-semibold shadow-pill hover:opacity-90 transition-opacity disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {submitting ? (
                    <span className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                  ) : (
                    <><Send size={14} /> Send Message</>
                  )}
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}
