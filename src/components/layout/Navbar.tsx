import { useRef, useState, useEffect, useLayoutEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Moon, Sun, Menu, X } from 'lucide-react'
import { useTheme } from '@/hooks/useTheme'
import { Link, useRouterState } from '@tanstack/react-router'

const NAV_ITEMS = [
  { label: 'Home',      href: '/' },
  { label: 'Services',  href: '/services' },
  { label: 'Solutions', href: '/solutions' },
  { label: 'Our Work',  href: '/projects' },
  { label: 'About',     href: '/about' },
]

export function Navbar() {
  const { theme, toggleTheme } = useTheme()
  const routerState = useRouterState()
  const pathname = routerState.location.pathname
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [pillStyle, setPillStyle] = useState<{ left: number; width: number } | null>(null)
  const itemRefs = useRef<(HTMLDivElement | null)[]>([])
  const navRef = useRef<HTMLDivElement>(null)

  const activeIndex = NAV_ITEMS.findIndex(item =>
    item.href === '/' ? pathname === '/' : pathname.startsWith(item.href)
  )

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  useLayoutEffect(() => {
    const el = itemRefs.current[activeIndex]
    const nav = navRef.current
    if (!el || !nav) { setPillStyle(null); return }
    const navRect = nav.getBoundingClientRect()
    const elRect = el.getBoundingClientRect()
    setPillStyle({ left: elRect.left - navRect.left, width: elRect.width })
  }, [activeIndex, pathname])

  useEffect(() => {
    const handler = () => { if (window.innerWidth >= 768) setMobileOpen(false) }
    window.addEventListener('resize', handler)
    return () => window.removeEventListener('resize', handler)
  }, [])

  return (
    <motion.nav
      initial={{ y: -64, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 h-16 border-b transition-all duration-300 ${
        scrolled
          ? 'border-border/50 backdrop-blur-md bg-background/95'
          : 'border-transparent bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto h-full flex items-center justify-between px-6">

        {/* Brand */}
        <Link to="/" className="flex items-center select-none">
          <img
            src={theme === 'dark' ? '/adqs-dark-logo.png' : '/adqs-light-logo.png'}
            alt="Adequate Strategies"
            className="h-8 w-auto object-contain"
            onError={e => {
              const el = e.currentTarget
              el.style.display = 'none'
              const parent = el.parentElement
              if (parent && !parent.querySelector('span')) {
                const span = document.createElement('span')
                span.className = 'text-sm font-bold tracking-tight'
                span.textContent = 'Adequate Strategies'
                parent.appendChild(span)
              }
            }}
          />
        </Link>

        {/* Desktop nav */}
        <div ref={navRef} className="hidden md:flex items-center gap-1 relative">
          <AnimatePresence>
            {pillStyle && (
              <motion.span
                key="pill"
                className="absolute top-1/2 -translate-y-1/2 h-7 rounded-full bg-accent"
                initial={false}
                animate={{ left: pillStyle.left, width: pillStyle.width }}
                transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                style={{ zIndex: 0 }}
              />
            )}
          </AnimatePresence>

          {NAV_ITEMS.map((item, i) => (
            <motion.div
              key={item.label}
              ref={el => { itemRefs.current[i] = el }}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 * i + 0.3, duration: 0.4 }}
              className="relative z-10 px-3 py-1"
            >
              <Link
                to={item.href}
                className={`relative px-1 py-0.5 text-sm font-medium transition-colors duration-200 ${
                  activeIndex === i ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {item.label}
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Right controls */}
        <div className="flex items-center gap-2">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.9 }}
          >
            <a
              href="/contact"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold bg-pill text-white shadow-pill hover:opacity-90 transition-opacity"
            >
              Discuss a Project
            </a>
          </motion.div>

          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8 }}
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-accent transition-colors"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </motion.button>

          <button
            className="md:hidden p-2 rounded-full hover:bg-accent transition-colors"
            onClick={() => setMobileOpen(v => !v)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="md:hidden overflow-hidden border-t border-border/50 bg-background/95 backdrop-blur-md"
          >
            <div className="flex flex-col px-6 py-4 gap-1">
              {NAV_ITEMS.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i }}
                >
                  <Link
                    to={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`block w-full text-left py-2 text-sm font-medium transition-colors ${
                      activeIndex === i ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.04 * NAV_ITEMS.length }}
                className="pt-2 border-t border-border/50 mt-1"
              >
                <a
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-pill text-white shadow-pill"
                >
                  Discuss a Project
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
