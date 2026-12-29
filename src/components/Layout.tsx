import { useState, useEffect } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
} from 'lucide-react'
import { BrandCrest } from './BrandCrest'

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Academics', to: '/academics' },
  { label: 'Admissions', to: '/admissions' },
  { label: 'Campus Life', to: '/campus-life' },
  { label: 'News & Events', to: '/news' },
  { label: 'Contact', to: '/contact' },
]

export function Layout() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [announcementVisible, setAnnouncementVisible] = useState(true)
  const [newsletterEmail, setNewsletterEmail] = useState('')
  const [newsletterStatus, setNewsletterStatus] = useState<'idle' | 'error' | 'success'>('idle')
  const location = useLocation()

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterEmail.trim())) {
      setNewsletterStatus('error')
      return
    }
    setNewsletterStatus('success')
    setNewsletterEmail('')
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F5EF] text-[#252A27]">
      {/* Skip to content for keyboard accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-[#123B32] focus:text-[#F7F5EF] focus:px-4 focus:py-2 focus:text-sm"
      >
        Skip to main content
      </a>

      {/* Announcement Bar */}
      {announcementVisible && (
        <div className="bg-[#0B2620] text-[#F7F5EF] border-b border-[#C5A46D]/20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-2.5 flex items-center justify-between gap-4 text-xs sm:text-[0.78rem]">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#C5A46D]" aria-hidden="true" />
              <span className="tracking-[0.14em] uppercase text-[#C5A46D] font-semibold">
                Admissions 2027
              </span>
              <span className="text-[#DCE5DC]/90">
                Applications for ECD, Primary &amp; Form 1–6 entry are now open. Private campus tours available every Tuesday &amp; Thursday.
              </span>
              <Link
                to="/admissions"
                className="inline-flex items-center gap-1 font-medium text-[#F7F5EF] underline decoration-[#C5A46D]/70 underline-offset-4 hover:text-[#C5A46D] transition-colors"
              >
                Schedule a Visit
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <button
              type="button"
              onClick={() => setAnnouncementVisible(false)}
              aria-label="Dismiss announcement"
              className="shrink-0 p-1 text-[#DCE5DC]/70 hover:text-[#F7F5EF] transition-colors"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Primary Header / Navigation */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#F7F5EF]/95 backdrop-blur-md shadow-[0_6px_28px_-12px_rgba(18,59,50,0.18)] border-b border-[#123B32]/10'
            : 'bg-[#F7F5EF] border-b border-[#123B32]/10'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 h-20 flex items-center justify-between gap-6">
          <Link to="/" aria-label="Aurelia Academy Home" className="shrink-0">
            <BrandCrest variant="dark" compact />
          </Link>

          {/* Desktop Nav */}
          <nav aria-label="Primary Navigation" className="hidden xl:flex items-center gap-7">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative py-1 text-[0.84rem] font-medium tracking-[0.04em] transition-colors ${
                    isActive
                      ? 'text-[#123B32]'
                      : 'text-[#252A27]/80 hover:text-[#123B32]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    <span
                      className={`absolute left-0 -bottom-0.5 h-[1.5px] bg-[#C5A46D] transition-all duration-300 ${
                        isActive ? 'w-full' : 'w-0'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Desktop CTA + Mobile Toggle */}
          <div className="flex items-center gap-4">
            <Link
              to="/admissions#enquiry-form"
              className="hidden sm:inline-flex items-center gap-2 bg-[#123B32] text-[#F7F5EF] px-5 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase transition-all hover:bg-[#1B5246] border border-[#123B32]"
            >
              Apply Now
              <ArrowRight className="h-3.5 w-3.5 text-[#C5A46D]" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="xl:hidden inline-flex items-center justify-center p-2.5 text-[#123B32] border border-[#123B32]/20 hover:bg-[#DCE5DC]/40 transition-colors"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-50 bg-[#0B2620]/60 backdrop-blur-[2px] xl:hidden"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              aria-label="Mobile Navigation"
              className="fixed inset-y-0 right-0 z-50 w-full max-w-sm bg-[#123B32] text-[#F7F5EF] flex flex-col justify-between p-7 shadow-2xl xl:hidden overflow-y-auto"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-[#F7F5EF]/15">
                  <BrandCrest variant="light" compact />
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="p-2 text-[#DCE5DC] hover:text-[#C5A46D] transition-colors"
                  >
                    <X className="h-6 w-6" />
                  </button>
                </div>

                <nav className="mt-8 flex flex-col divide-y divide-[#F7F5EF]/10">
                  {NAV_LINKS.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.to === '/'}
                      className={({ isActive }) =>
                        `py-4 font-display text-2xl transition-colors flex items-center justify-between ${
                          isActive ? 'text-[#C5A46D]' : 'text-[#F7F5EF] hover:text-[#C5A46D]'
                        }`
                      }
                    >
                      <span>{item.label}</span>
                      <ArrowRight className="h-4 w-4 opacity-50" />
                    </NavLink>
                  ))}
                </nav>

                <div className="mt-8">
                  <Link
                    to="/admissions#enquiry-form"
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#C5A46D] text-[#0B2620] px-6 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase hover:bg-[#DEC79A] transition-colors"
                  >
                    Begin Your Application
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="mt-10 pt-6 border-t border-[#F7F5EF]/15 text-xs text-[#DCE5DC]/80 space-y-2">
                <p className="eyebrow text-[#C5A46D]">Harare Campus</p>
                <p>14 Aurelia Ridge Road, Borrowdale Brooke, Harare, Zimbabwe</p>
                <p>+263 24 288 4920 &middot; admissions@aureliaacademy.ac.zw</p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main id="main-content" className="flex-1">
        <Outlet />
      </main>

      {/* Editorial Footer */}
      <footer className="bg-[#0B2620] text-[#F7F5EF] border-t border-[#C5A46D]/25">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 pt-20 pb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 pb-16 border-b border-[#F7F5EF]/12">
            {/* Brand & Motto */}
            <div className="lg:col-span-4 space-y-6">
              <Link to="/" aria-label="Aurelia Academy">
                <BrandCrest variant="light" />
              </Link>
              <p className="text-sm leading-relaxed text-[#DCE5DC]/80 max-w-sm">
                An independent co-educational institution in Harare cultivating intellectual distinction, principled character, and African global leadership from Early Childhood through Sixth Form.
              </p>
              <p className="font-serif italic text-lg text-[#C5A46D]">
                “Lumen, Virtus, Excelle — Light, Character, Excellence.”
              </p>
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                {[
                  { label: 'Instagram', href: '#instagram' },
                  { label: 'LinkedIn', href: '#linkedin' },
                  { label: 'Facebook', href: '#facebook' },
                  { label: 'YouTube', href: '#youtube' },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    onClick={(e) => {
                      e.preventDefault()
                      window.scrollTo({ top: 0, behavior: 'smooth' })
                    }}
                    aria-label={`Aurelia Academy on ${social.label}`}
                    className="px-3 py-1.5 text-[0.7rem] tracking-[0.14em] uppercase border border-[#F7F5EF]/20 text-[#DCE5DC]/85 hover:border-[#C5A46D] hover:text-[#C5A46D] transition-colors"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Navigation */}
            <div className="lg:col-span-2">
              <h3 className="eyebrow text-[#C5A46D] mb-5">Explore</h3>
              <ul className="space-y-3 text-sm text-[#DCE5DC]/85">
                {NAV_LINKS.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="hover:text-[#C5A46D] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div className="lg:col-span-3">
              <h3 className="eyebrow text-[#C5A46D] mb-5">Harare Campus</h3>
              <ul className="space-y-4 text-sm text-[#DCE5DC]/85">
                <li className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 text-[#C5A46D] shrink-0 mt-1" />
                  <span>
                    14 Aurelia Ridge Road,<br />
                    Borrowdale Brooke, Harare,<br />
                    Zimbabwe
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-[#C5A46D] shrink-0" />
                  <a href="tel:+263242884920" className="hover:text-[#C5A46D] transition-colors">
                    +263 24 288 4920
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-[#C5A46D] shrink-0" />
                  <a
                    href="mailto:admissions@aureliaacademy.ac.zw"
                    className="hover:text-[#C5A46D] transition-colors"
                  >
                    admissions@aureliaacademy.ac.zw
                  </a>
                </li>
              </ul>
            </div>

            {/* Newsletter Subscription */}
            <div className="lg:col-span-3">
              <h3 className="eyebrow text-[#C5A46D] mb-5">The Aurelia Chronicle</h3>
              <p className="text-sm leading-relaxed text-[#DCE5DC]/80 mb-5">
                Receive termly academic dispatches, open morning invitations, and stories from our campus community.
              </p>
              <form onSubmit={handleNewsletterSubmit} noValidate className="space-y-3">
                <div>
                  <label htmlFor="footer-newsletter" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="footer-newsletter"
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => {
                      setNewsletterEmail(e.target.value)
                      if (newsletterStatus !== 'idle') setNewsletterStatus('idle')
                    }}
                    placeholder="Enter your email address"
                    className="w-full bg-[#123B32] border border-[#F7F5EF]/20 px-4 py-3 text-sm text-[#F7F5EF] placeholder:text-[#DCE5DC]/50 focus:border-[#C5A46D] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#C5A46D] text-[#0B2620] px-5 py-3 text-xs font-semibold tracking-[0.16em] uppercase hover:bg-[#DEC79A] transition-colors"
                >
                  Subscribe
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                {newsletterStatus === 'error' && (
                  <p className="text-xs text-[#E8A598]" role="alert">
                    Please enter a valid email address.
                  </p>
                )}
                {newsletterStatus === 'success' && (
                  <p className="text-xs text-[#DCE5DC] flex items-center gap-1.5" role="status">
                    <Check className="h-3.5 w-3.5 text-[#C5A46D]" />
                    Thank you. You are subscribed to The Aurelia Chronicle.
                  </p>
                )}
              </form>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#DCE5DC]/60">
            <p>&copy; {new Date().getFullYear()} Aurelia Academy, Harare. All rights reserved.</p>
            <div className="flex flex-wrap items-center gap-6">
              <span>Independent Co-Educational Institution</span>
              <span>Cambridge International &amp; ZIMSEC Accredited</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
