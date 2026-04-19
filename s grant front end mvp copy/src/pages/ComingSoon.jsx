import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useEffect } from 'react'

/**
 * Coming Soon landing page — black and white, editorial serif.
 * Self-contained: no Navbar / Footer / Layout wrapper.
 * Donor Portal button links into the existing /app donor portal.
 */
export default function ComingSoon() {
  useEffect(() => {
    const prevBg = document.body.style.backgroundColor
    const prevColor = document.body.style.color
    document.body.style.backgroundColor = '#000000'
    document.body.style.color = '#ffffff'
    return () => {
      document.body.style.backgroundColor = prevBg
      document.body.style.color = prevColor
    }
  }, [])

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      style={{
        position: 'relative',
        minHeight: '100svh',
        backgroundColor: '#000000',
        color: '#ffffff',
        fontFamily: "'Playfair Display', Georgia, serif",
        display: 'grid',
        gridTemplateRows: '1fr auto',
        padding: '48px 24px 32px',
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.05, ease: 'easeOut' }}
        style={{ position: 'absolute', top: 28, right: 28, zIndex: 2 }}
      >
        <Link
          to="/app"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: 12,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: '#ffffff',
            textDecoration: 'none',
            padding: '9px 16px',
            border: '1px solid #ffffff',
            borderRadius: 2,
            backgroundColor: 'transparent',
            transition: 'background-color 180ms ease, color 180ms ease',
            whiteSpace: 'nowrap',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#ffffff'
            e.currentTarget.style.color = '#000000'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'transparent'
            e.currentTarget.style.color = '#ffffff'
          }}
          onFocus={(e) => {
            e.currentTarget.style.backgroundColor = '#ffffff'
            e.currentTarget.style.color = '#000000'
          }}
          onBlur={(e) => {
            e.currentTarget.style.backgroundColor = 'transparent'
            e.currentTarget.style.color = '#ffffff'
          }}
        >
          Donor Portal
          <span aria-hidden="true" style={{ transform: 'translateY(-1px)' }}>→</span>
        </Link>
      </motion.div>

      <section
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          gap: 28,
        }}
      >
        <motion.h1
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontWeight: 400,
            fontSize: 'clamp(64px, 14vw, 168px)',
            lineHeight: 0.95,
            letterSpacing: '-0.02em',
            margin: 0,
            color: '#ffffff',
          }}
        >
          S<span style={{ marginLeft: '-0.08em', marginRight: '0.04em' }}>.</span> Grant
        </motion.h1>

        <motion.hr
          aria-hidden="true"
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.6, delay: 0.35, ease: 'easeOut' }}
          style={{
            width: 56,
            height: 1,
            backgroundColor: '#ffffff',
            border: 0,
            margin: 0,
            transformOrigin: 'center',
          }}
        />

        <motion.p
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5, ease: 'easeOut' }}
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontStyle: 'italic',
            fontWeight: 400,
            fontSize: 'clamp(18px, 2.2vw, 24px)',
            lineHeight: 1.4,
            letterSpacing: '0.005em',
            margin: 0,
            color: '#ffffff',
          }}
        >
          Political Donations. Coming soon.
        </motion.p>
      </section>

      <motion.footer
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.7, ease: 'easeOut' }}
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          paddingTop: 32,
        }}
      >
        <a
          href="mailto:contact@sgrant.us"
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: 13,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: '#ffffff',
            textDecoration: 'none',
            borderBottom: '1px solid transparent',
            paddingBottom: 2,
            transition: 'border-color 180ms ease',
          }}
          onMouseEnter={(e) => { e.currentTarget.style.borderBottomColor = '#ffffff' }}
          onMouseLeave={(e) => { e.currentTarget.style.borderBottomColor = 'transparent' }}
        >
          contact@sgrant.us
        </a>
      </motion.footer>
    </motion.main>
  )
}
