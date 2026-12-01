import { Link } from '@tanstack/react-router'
import { Mail, Phone } from 'lucide-react'
import { company } from '@/data/company'
import { useTheme } from '@/hooks/useTheme'

const NAV_LINKS = [
  { label: 'Home',      href: '/' },
  { label: 'Services',  href: '/services' },
  { label: 'Solutions', href: '/solutions' },
  { label: 'Our Work',  href: '/projects' },
  { label: 'About',     href: '/about' },
  { label: 'Contact',   href: '/contact' },
]

const SERVICE_LINKS = [
  { label: 'Custom Software',       href: '/services/custom-software' },
  { label: 'Cloud Engineering',     href: '/services/cloud-engineering' },
  { label: 'AI & Automation',       href: '/services/ai-automation' },
  { label: 'Systems Integration',   href: '/services/systems-integration' },
  { label: 'Technology Consulting', href: '/services/technology-consulting' },
]

export function Footer() {
  const { theme } = useTheme()
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border/50 bg-background">
      <div className="max-w-6xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

          {/* Brand column */}
          <div className="md:col-span-1 space-y-4">
            <Link to="/" className="inline-block">
              <img
                src={theme === 'dark' ? '/adqs-dark-logo.png' : '/adqs-light-logo.png'}
                alt="Adequate Strategies"
                className="h-10 w-auto object-contain"
                onError={e => { e.currentTarget.style.display = 'none' }}
              />
            </Link>
            <p className="text-xs text-muted-foreground leading-relaxed max-w-xs">
              {company.shortDescription}
            </p>
            <div className="space-y-1.5">
              <a
                href={`mailto:${company.email}`}
                className="flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors"
              >
                <Mail size={12} className="text-primary flex-shrink-0" />
                {company.email}
              </a>
              <a
                href={`tel:${company.phone.replace(/\s/g, '')}`}
                className="flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors"
              >
                <Phone size={12} className="text-primary flex-shrink-0" />
                {company.phone}
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-4">Company</p>
            <nav className="flex flex-col gap-2">
              {NAV_LINKS.map(link => (
                <Link
                  key={link.label}
                  to={link.href}
                  className="text-xs text-muted-foreground hover:text-foreground transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Services */}
          <div>
            <p className="text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-4">Services</p>
            <nav className="flex flex-col gap-2">
              {SERVICE_LINKS.map(link => (
                <Link
                  key={link.label}
                  to={link.href}
                  className="text-xs text-muted-foreground hover:text-foreground transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Legal & CTA */}
          <div className="space-y-4">
            <p className="text-xs font-semibold tracking-widest uppercase text-muted-foreground">Get In Touch</p>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Have a project or tender opportunity? We'd like to hear from you.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-pill text-white shadow-pill hover:opacity-90 transition-opacity"
            >
              Start a Conversation
            </a>
            <div className="pt-2">
              <Link
                to="/privacy"
                className="text-xs text-muted-foreground hover:text-foreground transition-colors"
              >
                Privacy Notice
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-border/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-muted-foreground">
          <div className="space-y-0.5">
            <p>© {year} {company.legalName}. All rights reserved.</p>
            <p>Registration No. {company.registrationNumber} · {company.location}</p>
          </div>
          <p className="text-muted-foreground/60">{company.tagline}</p>
        </div>
      </div>
    </footer>
  )
}
