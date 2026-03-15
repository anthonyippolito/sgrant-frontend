import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const navLinks = [
  { label: 'Platform', to: '/platform' },
  { label: 'For Donors', to: '/donors' },
  { label: 'How It Works', to: '/how-it-works' },
  { label: 'Pricing', to: '/pricing' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setMobileOpen(false) }, [location])
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-200"
        style={{
          backgroundColor: scrolled ? 'rgba(17,17,17,0.97)' : 'var(--navy)',
          borderBottom: '1px solid rgba(212,160,23,0.2)',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
        }}
        aria-label="Main navigation"
      >
        <div className="max-w-[1280px] mx-auto px-8 flex items-center justify-between" style={{ height: '58px' }}>
          <Link to="/"
            style={{ fontFamily: 'var(--font-display)', color: 'var(--cream)', fontSize: '1.0625rem', fontWeight: 600, letterSpacing: '0.02em', textDecoration: 'none' }}>
            S. Grant
          </Link>

          <div className="hidden md:flex items-center gap-9">
            {navLinks.map(({ label, to }) => {
              const active = location.pathname === to
              return (
                <Link key={to} to={to}
                  style={{
                    fontFamily: 'var(--font-body)', fontSize: '0.75rem', fontWeight: 500,
                    letterSpacing: '0.1em', textTransform: 'uppercase',
                    color: active ? 'var(--gold)' : 'rgba(248,246,242,0.52)',
                    textDecoration: 'none', transition: 'color 0.15s',
                    borderBottom: active ? '1px solid var(--gold)' : '1px solid transparent',
                    paddingBottom: '2px',
                  }}
                  onMouseEnter={e => { if (!active) e.currentTarget.style.color = 'rgba(248,246,242,0.9)' }}
                  onMouseLeave={e => { if (!active) e.currentTarget.style.color = 'rgba(248,246,242,0.52)' }}
                >
                  {label}
                </Link>
              )
            })}
          </div>

          <div className="flex items-center gap-3">
            <Link to="/request-access"
              className="hidden md:inline-flex items-center text-xs font-medium tracking-widest uppercase transition-all duration-150"
              style={{ fontFamily: 'var(--font-body)', color: 'var(--gold)', border: '1px solid rgba(212,160,23,0.45)', padding: '7px 20px', letterSpacing: '0.1em', textDecoration: 'none' }}
              onMouseEnter={e => { e.currentTarget.style.backgroundColor = 'var(--gold)'; e.currentTarget.style.color = 'var(--white)'; e.currentTarget.style.borderColor = 'var(--gold)' }}
              onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = 'var(--gold)'; e.currentTarget.style.borderColor = 'rgba(212,160,23,0.45)' }}
            >
              Request Access
            </Link>
            <Link to="/app/dashboard"
              className="hidden md:inline-flex items-center text-xs font-medium tracking-wider transition-all duration-150"
              style={{ fontFamily: 'var(--font-body)', backgroundColor: '#FFFFFF', color: '#0A0A0A', padding: '7px 18px', letterSpacing: '0.06em', textDecoration: 'none', borderRadius: 4 }}
              onMouseEnter={e => { e.currentTarget.style.backgroundColor = '#F0F0F0' }}
              onMouseLeave={e => { e.currentTarget.style.backgroundColor = '#FFFFFF' }}
            >
              Open App →
            </Link>
            <button className="md:hidden p-1"
              style={{ color: 'rgba(248,246,242,0.7)', background: 'none', border: 'none', cursor: 'pointer' }}
              onClick={() => setMobileOpen(o => !o)} aria-label={mobileOpen ? 'Close menu' : 'Open menu'}>
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}
            className="fixed inset-0 z-40 pt-[58px]" style={{ backgroundColor: 'var(--navy)' }}
            aria-label="Mobile navigation menu">
            <div className="px-8 py-6">
              {navLinks.map(({ label, to }, i) => (
                <motion.div key={to} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}
                  style={{ borderBottom: '1px solid rgba(212,160,23,0.15)' }}>
                  <Link to={to} className="block py-4 text-sm font-medium tracking-wider uppercase"
                    style={{ fontFamily: 'var(--font-body)', color: location.pathname === to ? 'var(--gold)' : 'rgba(248,246,242,0.75)', textDecoration: 'none' }}>
                    {label}
                  </Link>
                </motion.div>
              ))}
              <div className="pt-7">
                <Link to="/request-access" className="inline-flex text-xs font-medium tracking-widest uppercase px-6 py-3"
                  style={{ fontFamily: 'var(--font-body)', backgroundColor: 'var(--gold)', color: 'var(--white)', letterSpacing: '0.1em', textDecoration: 'none' }}>
                  Request Access
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
