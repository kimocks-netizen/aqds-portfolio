import { createRoute } from '@tanstack/react-router'
import { Route as rootRoute } from '../__root'
import { motion } from 'motion/react'
import { company } from '@/data/company'

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: '/privacy',
  component: PrivacyPage,
})

function PrivacyPage() {
  return (
    <div className="min-h-screen pt-16 bg-background">
      <section className="py-20 sm:py-28">
        <div className="max-w-3xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-xs font-semibold tracking-widest uppercase text-primary mb-3">Legal</p>
            <h1 className="text-4xl font-bold mb-3">Privacy Notice</h1>
            <p className="text-xs text-muted-foreground mb-10">
              {company.legalName} · Last reviewed: {new Date().getFullYear()}
            </p>

            <div className="prose prose-sm max-w-none space-y-8 text-muted-foreground">

              <div>
                <h2 className="text-base font-semibold text-foreground mb-2">1. Who we are</h2>
                <p className="text-sm leading-relaxed">
                  {company.legalName} (registration number {company.registrationNumber}) is a South African technology company. We operate this website at {company.website}. You can contact us at <a href={`mailto:${company.email}`} className="text-primary hover:underline">{company.email}</a> or {company.phone}.
                </p>
              </div>

              <div>
                <h2 className="text-base font-semibold text-foreground mb-2">2. Information we collect</h2>
                <p className="text-sm leading-relaxed mb-2">When you submit an enquiry through our contact form, we collect:</p>
                <ul className="text-sm space-y-1 list-disc list-inside">
                  <li>Your name</li>
                  <li>Your organisation name (if provided)</li>
                  <li>Your email address</li>
                  <li>Your phone number (if provided)</li>
                  <li>The content of your message</li>
                  <li>Your consent record and the date of submission</li>
                </ul>
                <p className="text-sm leading-relaxed mt-2">We do not collect sensitive personal information and we do not use cookies for tracking or advertising.</p>
              </div>

              <div>
                <h2 className="text-base font-semibold text-foreground mb-2">3. Why we collect it</h2>
                <p className="text-sm leading-relaxed">We collect this information solely to respond to your enquiry and to communicate with you about potential or existing engagements. We do not use your information for marketing without your explicit consent.</p>
              </div>

              <div>
                <h2 className="text-base font-semibold text-foreground mb-2">4. How we handle enquiries</h2>
                <p className="text-sm leading-relaxed">Enquiry submissions are delivered to our team by email. We do not sell, rent or share your personal information with third parties except where required to respond to your enquiry (for example, a specialist we engage on your behalf, with your knowledge).</p>
              </div>

              <div>
                <h2 className="text-base font-semibold text-foreground mb-2">5. Retention and deletion</h2>
                <p className="text-sm leading-relaxed">We retain enquiry records for as long as is necessary to manage the enquiry and any resulting engagement. If no engagement results, we will delete enquiry records within a reasonable period. You may request deletion of your information at any time by contacting us.</p>
              </div>

              <div>
                <h2 className="text-base font-semibold text-foreground mb-2">6. Security</h2>
                <p className="text-sm leading-relaxed">We apply reasonable technical and organisational measures to protect personal information against unauthorised access, loss or disclosure. Our website is served over HTTPS.</p>
              </div>

              <div>
                <h2 className="text-base font-semibold text-foreground mb-2">7. Your rights under POPIA</h2>
                <p className="text-sm leading-relaxed mb-2">Under the Protection of Personal Information Act, 2013 (POPIA), you have the right to:</p>
                <ul className="text-sm space-y-1 list-disc list-inside">
                  <li>Know what personal information we hold about you</li>
                  <li>Request correction of inaccurate information</li>
                  <li>Request deletion of your information</li>
                  <li>Object to the processing of your information</li>
                  <li>Lodge a complaint with the Information Regulator of South Africa</li>
                </ul>
              </div>

              <div>
                <h2 className="text-base font-semibold text-foreground mb-2">8. Contact us about your information</h2>
                <p className="text-sm leading-relaxed">
                  To exercise any of your rights or to ask questions about how we handle your personal information, contact us at{' '}
                  <a href={`mailto:${company.email}`} className="text-primary hover:underline">{company.email}</a>.
                </p>
              </div>

              <p className="text-xs text-muted-foreground/70 pt-4 border-t border-border">
                This notice reflects our current data handling practices. We will update it if our practices change. Please check this page periodically.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
