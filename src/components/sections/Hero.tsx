import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { FloatingOrbs } from '@/components/effects/FloatingOrbs'
import { TechMarquee } from '@/components/effects/TechMarquee'
import { useTheme } from '@/hooks/useTheme'

const CAPABILITIES = ['Software Engineering', 'Cloud Infrastructure', 'AI & Automation', 'Systems Integration']

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
})

export function Hero() {
  const { theme } = useTheme()
  const bgLandscape = theme === 'dark' ? '/adqs-dark-bg.png' : '/adqs-light-bg.png'
  const bgMobile    = theme === 'dark' ? '/adqs-dark-bg.png' : '/adqs-light-bg.png'

  return (
    <section id="hero" className="relative min-h-[75vh] flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-20">
        <img src={bgMobile}    alt="" aria-hidden="true" className="md:hidden absolute inset-0 w-full h-full object-cover" />
        <img src={bgLandscape} alt="" aria-hidden="true" className="hidden md:block absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-background/60" />
      </div>

      <FloatingOrbs />

      <div className="relative z-10 w-full px-6 md:px-16 py-16">
        <div className="relative flex flex-col md:flex-row items-center md:min-h-[60vh] gap-8 md:gap-0">

          {/* Text */}
          <div className="flex-1 w-full md:pr-[520px] lg:pr-[600px] xl:pr-[660px]">
            <motion.p {...fade(0.1)} className="text-xs font-semibold tracking-widest uppercase text-primary mb-4">
              Adequate Strategies (Pty) Ltd
            </motion.p>

            <motion.h1 {...fade(0.2)} className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Technology that moves{' '}
              <span className="text-brand-gradient">organisations</span>{' '}
              forward.
            </motion.h1>

            <motion.p {...fade(0.3)} className="text-base sm:text-lg text-muted-foreground mb-8 leading-relaxed">
              We design, build and integrate digital solutions that help organisations solve complex operational challenges.
            </motion.p>

            {/* Capability labels */}
            <motion.div {...fade(0.4)} className="flex flex-wrap gap-2 mb-10">
              {CAPABILITIES.map(cap => (
                <span
                  key={cap}
                  className="text-xs font-medium px-3 py-1 rounded-full border border-border bg-card/60 text-muted-foreground backdrop-blur-sm"
                >
                  {cap}
                </span>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div {...fade(0.5)} className="flex flex-wrap gap-3">
              <a
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-pill text-white text-sm font-semibold shadow-pill hover:opacity-90 transition-opacity"
              >
                Discuss a Project <ArrowRight size={15} />
              </a>
              <a
                href="/services"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-border bg-background/60 text-sm font-medium hover:bg-accent transition-colors backdrop-blur-sm"
              >
                Explore Our Services
              </a>
            </motion.div>
          </div>

          {/* Hero visual — below text on mobile, absolute right on desktop */}
          <motion.div
            initial={{ opacity: 0, x: 0, y: 20 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-sm mx-auto md:absolute md:right-0 md:top-1/2 md:-translate-y-1/2 md:w-[480px] lg:w-[580px] xl:w-[640px] md:max-w-none pointer-events-none"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-brand-gradient opacity-20 blur-3xl scale-110" />
              <img
                src="/hero-visual.png"
                alt=""
                aria-hidden="true"
                className="relative w-full h-auto object-contain drop-shadow-2xl"
              />
            </div>
          </motion.div>
        </div>

        {/* Tech marquee */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="mt-16 max-w-6xl mx-auto"
        >
          <p className="text-xs text-muted-foreground/60 text-center mb-3 tracking-widest uppercase">Technologies we work with</p>
          <TechMarquee />
        </motion.div>
      </div>
    </section>
  )
}
