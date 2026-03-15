import { motion } from 'framer-motion'
import { BarChart2, Shield, EyeOff, FileCheck } from 'lucide-react'
import SectionLabel from '../components/ui/SectionLabel'
import Badge from '../components/ui/Badge'
import { Link } from 'react-router-dom'

const appFeatures = [
  {
    icon: <BarChart2 size={20} />,
    title: 'Political Portfolio Dashboard',
    body: 'Consolidated view of every contribution across all S. Grant-enabled organizations. Real-time YTD totals updated atomically as each transaction settles. Manage your political giving the way your family office manages your investment portfolio.',
    badge: 'Protocol Enforced',
  },
  {
    icon: <Shield size={20} />,
    title: 'Real-Time FEC Limit Tracking',
    body: 'Remaining PAC capacity displayed at the moment of contribution intent. The platform enforces a hard stop before you exceed the $5,000 annual limit — across all registered PACs simultaneously. Overcontribution is not possible.',
    badge: 'Technically Impossible',
  },
  {
    icon: <EyeOff size={20} />,
    title: 'HNW Privacy Mode',
    body: 'Zero-knowledge attestation architecture. Your identity is cryptographically verified without transmitting PII to the organization. This is a technical guarantee — not a policy promise. Your name never appears in an organization\'s donor CRM.',
    badge: 'Technically Impossible',
  },
  {
    icon: <FileCheck size={20} />,
    title: 'Cryptographic Tax Receipts',
    body: 'Every contribution generates a cryptographically signed receipt — FEC-compliant and IRS-compliant. Exportable directly to your family office or tax advisor in standard formats. Immutable, auditable, and verifiable by any third party.',
    badge: 'Protocol Enforced',
  },
]

const trustItems = [
  {
    title: 'Biometric KYC — One-Time, 12-Month Attestation',
    body: 'Verify once via Persona biometric KYC. Your attestation is valid across all S. Grant-enabled organizations for 12 months — without re-submitting documents to each PAC individually.',
  },
  {
    title: 'Cross-Organization Recognition',
    body: 'Your verified status on Canton Network is recognized by every S. Grant-enabled organization. One attestation. Universal recognition. No per-organization onboarding.',
  },
  {
    title: 'OFAC Continuous Monitoring',
    body: 'Compliance status is monitored continuously against OFAC sanctions lists — not just at registration. Anomaly detection alerts fire automatically without any action required.',
  },
]

export default function Donors() {
  return (
    <>
      {/* Hero */}
      <section style={{ backgroundColor: 'var(--navy)', padding: '96px 0 80px' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 32px' }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <SectionLabel light>For High Net Worth Donors</SectionLabel>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.25rem, 4vw, 3.75rem)', fontWeight: 600, color: 'var(--cream)', lineHeight: 1.1, maxWidth: '700px', marginBottom: '20px' }}>
              Manage Your Political Portfolio. Protect Your Privacy. Know Your Limits.
            </h1>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', color: 'rgba(248,246,242,0.6)', maxWidth: '520px', lineHeight: 1.75, marginBottom: '36px' }}>
              The first mobile-native political finance platform built for individual donors — with cryptographic privacy guarantees, real-time FEC limit tracking, and a consolidated view across every organization.
            </p>
            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
              <Link to="/request-access"
                style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', fontWeight: 500, letterSpacing: '0.1em', textTransform: 'uppercase', padding: '11px 28px', backgroundColor: 'var(--gold)', color: 'var(--white)', textDecoration: 'none', transition: 'background-color 0.15s' }}
                onMouseEnter={e => { e.currentTarget.style.backgroundColor = 'var(--gold-light)' }}
                onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'var(--gold)' }}>
                Request Early Access
              </Link>
              <Link to="/dashboard"
                style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', fontWeight: 500, letterSpacing: '0.1em', textTransform: 'uppercase', padding: '11px 28px', backgroundColor: 'transparent', color: 'var(--gold)', border: '1px solid rgba(212,160,23,0.45)', textDecoration: 'none', transition: 'all 0.15s' }}
                onMouseEnter={e => { e.currentTarget.style.backgroundColor = 'rgba(212,160,23,0.08)' }}
                onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'transparent' }}>
                View Demo
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* App Features */}
      <section style={{ backgroundColor: 'var(--cream)', padding: '96px 0' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 32px' }}>
          <SectionLabel>Donor Application</SectionLabel>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.75rem, 2.5vw, 2.5rem)', fontWeight: 600, color: 'var(--navy)', lineHeight: 1.15, marginBottom: '48px', maxWidth: '480px' }}>
            Political Finance Infrastructure, Built Around the Donor
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1px', backgroundColor: 'var(--border)' }}>
            {appFeatures.map((f, i) => (
              <motion.div key={f.title}
                initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
                style={{ backgroundColor: 'var(--cream)', padding: '36px 32px' }}>
                <div style={{ color: 'var(--gold)', marginBottom: '16px' }}>{f.icon}</div>
                <h3 style={{ fontFamily: 'var(--font-body)', fontSize: '0.9375rem', fontWeight: 600, color: 'var(--navy)', marginBottom: '10px', lineHeight: 1.35 }}>{f.title}</h3>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: 'var(--slate)', lineHeight: 1.7, marginBottom: '18px' }}>{f.body}</p>
                <Badge>{f.badge}</Badge>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Architecture — LIGHT section */}
      <section style={{ backgroundColor: 'var(--cream)', padding: '96px 0', borderTop: '1px solid var(--border)' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 32px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'start' }} className="lg-grid-cols-2">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <SectionLabel>Trust Architecture</SectionLabel>
              <blockquote style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.25rem, 2vw, 1.625rem)', fontStyle: 'italic', color: 'var(--gold)', lineHeight: 1.45, marginBottom: '24px', fontWeight: 400 }}>
                "The difference between 'we promise not to share your data' and 'sharing your data is cryptographically impossible' is the difference between trust and infrastructure."
              </blockquote>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: 'var(--slate)', lineHeight: 1.75 }}>
                S. Grant's HNW Privacy Mode is not a preference setting. It is a property of the Canton Network's sub-transaction privacy partitioning — the organization never receives donor PII. There is nothing to breach, subpoena, or accidentally expose.
              </p>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1px', backgroundColor: 'rgba(212,160,23,0.1)' }}>
                {trustItems.map((item, i) => (
                  <div key={item.title} style={{ backgroundColor: 'var(--white)', padding: '28px 32px', borderTop: i === 0 ? '2px solid var(--gold)' : '2px solid transparent' }}>
                    <h4 style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', fontWeight: 600, color: 'var(--navy)', marginBottom: '8px', lineHeight: 1.4 }}>{item.title}</h4>
                    <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.8125rem', color: 'var(--slate)', lineHeight: 1.7 }}>{item.body}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section style={{ backgroundColor: 'var(--navy-mid)', padding: '64px 0', borderTop: '1px solid rgba(212,160,23,0.15)' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '32px', flexWrap: 'wrap' }}>
          <div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.25rem, 2vw, 1.75rem)', fontWeight: 600, color: 'var(--cream)', marginBottom: '6px' }}>
              Join the Early Access Waitlist
            </h2>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: 'rgba(248,246,242,0.5)' }}>
              Donor access launches alongside the first institutional partnerships.
            </p>
          </div>
          <Link to="/request-access"
            style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', fontWeight: 500, letterSpacing: '0.1em', textTransform: 'uppercase', padding: '11px 28px', backgroundColor: 'var(--gold)', color: 'var(--white)', textDecoration: 'none', whiteSpace: 'nowrap', transition: 'background-color 0.15s' }}
            onMouseEnter={e => { e.currentTarget.style.backgroundColor = 'var(--gold-light)' }}
            onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'var(--gold)' }}>
            Request Access
          </Link>
        </div>
      </section>
    </>
  )
}
