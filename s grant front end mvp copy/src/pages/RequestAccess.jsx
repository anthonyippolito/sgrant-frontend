import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SectionLabel from '../components/ui/SectionLabel'
import { Link } from 'react-router-dom'

const orgTypes = ['PAC', 'Super PAC', '501(c)(4)', 'Political Party Committee', 'Other']
const volumeRanges = ['Under $500K', '$500K – $2M', '$2M – $10M', '$10M – $50M', 'Over $50M']

const inputStyle = (hasError) => ({
  fontFamily: 'var(--font-body)',
  fontSize: '0.9375rem',
  width: '100%',
  padding: '12px 16px',
  backgroundColor: 'var(--white)',
  border: `1px solid ${hasError ? 'var(--red-muted)' : 'var(--border)'}`,
  color: 'var(--charcoal)',
  outline: 'none',
  boxSizing: 'border-box',
  transition: 'border-color 0.15s',
})

const labelStyle = {
  display: 'block',
  fontFamily: 'var(--font-body)',
  fontSize: '0.6875rem',
  fontWeight: 500,
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
  color: 'var(--charcoal)',
  marginBottom: '8px',
}

export default function RequestAccess() {
  const [form, setForm] = useState({ name: '', email: '', org: '', type: '', volume: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [errors, setErrors] = useState({})

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Required'
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Valid email required'
    if (!form.org.trim()) e.org = 'Required'
    if (!form.type) e.type = 'Required'
    if (!form.volume) e.volume = 'Required'
    return e
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) {
      setErrors(errs)
      return
    }
    setErrors({})
    setSubmitting(true)
    setTimeout(() => {
      setSubmitting(false)
      setSubmitted(true)
    }, 1200)
  }

  return (
    <section style={{ minHeight: '100vh', backgroundColor: 'var(--cream)', padding: '96px 0' }}>
      <div style={{ maxWidth: '520px', margin: '0 auto', padding: '0 32px' }}>
        <AnimatePresence mode="wait">
          {submitted ? (
            <motion.div key="success" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
              style={{ textAlign: 'center', padding: '64px 0' }}>
              {/* Checkmark */}
              <div style={{ width: '48px', height: '48px', border: '1px solid var(--green)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 28px', color: 'var(--green)' }}>
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 600, color: 'var(--navy)', marginBottom: '12px' }}>
                Request Received
              </h2>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.9375rem', color: 'var(--slate)', lineHeight: 1.75, marginBottom: '36px' }}>
                Your request has been received. A member of the S. Grant team will be in touch within 48 hours.
              </p>
              <Link to="/"
                style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', fontWeight: 500, letterSpacing: '0.1em', textTransform: 'uppercase', padding: '11px 28px', backgroundColor: 'var(--gold)', color: 'var(--white)', textDecoration: 'none', transition: 'background-color 0.15s', display: 'inline-block' }}
                onMouseEnter={e => { e.currentTarget.style.backgroundColor = 'var(--gold-light)' }}
                onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'var(--gold)' }}>
                Return to Homepage
              </Link>
            </motion.div>
          ) : (
            <motion.div key="form" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
              <SectionLabel>Request Access</SectionLabel>
              <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', fontWeight: 600, color: 'var(--navy)', lineHeight: 1.1, marginBottom: '12px' }}>
                Join S. Grant
              </h1>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.9375rem', color: 'var(--slate)', lineHeight: 1.7, marginBottom: '40px' }}>
                S. Grant is currently accepting select organizational partners ahead of the 2026 midterm cycle. Complete the form below and our team will respond within 48 hours.
              </p>

              <form onSubmit={handleSubmit} noValidate>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

                  <div>
                    <label style={labelStyle}>Full Name <span style={{ color: 'var(--red-muted)' }}>*</span></label>
                    <input type="text" value={form.name}
                      onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                      style={inputStyle(errors.name)}
                      placeholder="Your full name"
                      aria-label="Full name" />
                    {errors.name && <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', color: 'var(--red-muted)', marginTop: '5px' }}>{errors.name}</p>}
                  </div>

                  <div>
                    <label style={labelStyle}>Email Address <span style={{ color: 'var(--red-muted)' }}>*</span></label>
                    <input type="email" value={form.email}
                      onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                      style={inputStyle(errors.email)}
                      placeholder="your@organization.com"
                      aria-label="Email address" />
                    {errors.email && <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', color: 'var(--red-muted)', marginTop: '5px' }}>{errors.email}</p>}
                  </div>

                  <div>
                    <label style={labelStyle}>Organization Name <span style={{ color: 'var(--red-muted)' }}>*</span></label>
                    <input type="text" value={form.org}
                      onChange={e => setForm(f => ({ ...f, org: e.target.value }))}
                      style={inputStyle(errors.org)}
                      placeholder="Organization or committee name"
                      aria-label="Organization name" />
                    {errors.org && <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', color: 'var(--red-muted)', marginTop: '5px' }}>{errors.org}</p>}
                  </div>

                  <div>
                    <label style={labelStyle}>Organization Type <span style={{ color: 'var(--red-muted)' }}>*</span></label>
                    <select value={form.type}
                      onChange={e => setForm(f => ({ ...f, type: e.target.value }))}
                      style={{ ...inputStyle(errors.type), color: form.type ? 'var(--charcoal)' : 'var(--slate)', appearance: 'none' }}
                      aria-label="Organization type">
                      <option value="">Select organization type</option>
                      {orgTypes.map(o => <option key={o} value={o}>{o}</option>)}
                    </select>
                    {errors.type && <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', color: 'var(--red-muted)', marginTop: '5px' }}>{errors.type}</p>}
                  </div>

                  <div>
                    <label style={labelStyle}>Annual Donation Volume <span style={{ color: 'var(--red-muted)' }}>*</span></label>
                    <select value={form.volume}
                      onChange={e => setForm(f => ({ ...f, volume: e.target.value }))}
                      style={{ ...inputStyle(errors.volume), color: form.volume ? 'var(--charcoal)' : 'var(--slate)', appearance: 'none' }}
                      aria-label="Annual donation volume">
                      <option value="">Select volume range</option>
                      {volumeRanges.map(v => <option key={v} value={v}>{v}</option>)}
                    </select>
                    {errors.volume && <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', color: 'var(--red-muted)', marginTop: '5px' }}>{errors.volume}</p>}
                  </div>

                  <div>
                    <label style={labelStyle}>Message <span style={{ color: 'var(--slate)' }}>(optional)</span></label>
                    <textarea value={form.message}
                      onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                      rows={4}
                      style={{ ...inputStyle(false), resize: 'none' }}
                      placeholder="Tell us about your compliance needs or timeline..."
                      aria-label="Message" />
                  </div>

                  <div style={{ paddingTop: '4px' }}>
                    <button type="submit" disabled={submitting}
                      style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', fontWeight: 500, letterSpacing: '0.1em', textTransform: 'uppercase', width: '100%', padding: '14px', backgroundColor: submitting ? 'rgba(212,160,23,0.6)' : 'var(--gold)', color: 'var(--white)', border: 'none', cursor: submitting ? 'not-allowed' : 'pointer', transition: 'background-color 0.15s' }}>
                      {submitting ? 'Submitting...' : 'Request Access'}
                    </button>
                    <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', color: 'var(--slate)', textAlign: 'center', marginTop: '14px', lineHeight: 1.6 }}>
                      S. Grant does not sell or share contact information. Responses within 48 business hours.
                    </p>
                  </div>

                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
