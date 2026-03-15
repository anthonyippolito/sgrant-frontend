import { motion } from 'framer-motion'
import SectionLabel from '../components/ui/SectionLabel'
import { Link } from 'react-router-dom'

const tiers = [
  {
    name: 'Standard',
    fee: '2.5%',
    description: 'For PACs and political committees processing up to $10M annually.',
    features: [
      'Cryptographic KYC / OFAC screening',
      'FEC Forms 3 & 3X auto-generation',
      'Contribution limit enforcement',
      'Canton ledger audit trail',
      'Dashboard access',
      'Email support',
    ],
    highlighted: false,
  },
  {
    name: 'Growth',
    fee: '2.5%',
    description: 'For Super PACs and high-volume committees with dedicated compliance needs.',
    features: [
      'Everything in Standard',
      'FEC Form 3P (Presidential)',
      '48-hour election window auto-trigger',
      'Dedicated compliance representative',
      'Priority filing assistance',
      'White-glove onboarding',
    ],
    highlighted: true,
  },
  {
    name: 'Enterprise',
    fee: 'Custom',
    description: 'For multi-entity structures, national party organizations, and institutional accounts.',
    features: [
      'Everything in Growth',
      'Multi-entity ledger coordination',
      'Coordinated expenditure tracking',
      'Custom SLA / uptime guarantee',
      'On-site onboarding & training',
      'Custom integration support',
    ],
    highlighted: false,
  },
]

const feeComparison = [
  { amount: '$1,000',    actblue: '$39.50',     winred: '$39.50',     sgrant: '$25.00',     savings: '$14.50' },
  { amount: '$5,000',    actblue: '$197.50',    winred: '$197.50',    sgrant: '$125.00',    savings: '$72.50' },
  { amount: '$25,000',   actblue: '$987.50',    winred: '$987.50',    sgrant: '$625.00',    savings: '$362.50' },
  { amount: '$100,000',  actblue: '$3,950.00',  winred: '$3,950.00',  sgrant: '$2,500.00',  savings: '$1,450.00' },
  { amount: '$500,000',  actblue: '$19,750.00', winred: '$19,750.00', sgrant: '$12,500.00', savings: '$7,250.00' },
]

const faqs = [
  { q: 'Is the 2.5% fee the only cost?', a: 'Yes. S. Grant charges a single 2.5% platform fee on each processed donation. There are no setup fees, monthly minimums, or hidden processing charges. Donor funds flow through your existing banking relationships.' },
  { q: 'How does the fee compare to ActBlue and WinRed?', a: "ActBlue and WinRed both charge 3.95% on donations. S. Grant's 2.5% fee is 37% lower — while providing compliance capabilities those platforms cannot match at any price point." },
  { q: 'What payment methods are supported?', a: "S. Grant processes donations through your organization's existing banking infrastructure. Credit/debit cards, ACH transfers, and wire transfers are supported. No cryptocurrency is involved or required." },
  { q: 'Are there volume discounts for Enterprise?', a: 'Enterprise pricing is custom and structured around the specific needs of national committees and multi-entity organizations. Contact us to discuss tailored fee structures for high-volume operations.' },
]

export default function Pricing() {
  return (
    <>
      {/* Hero */}
      <section style={{ backgroundColor: 'var(--navy)', padding: '96px 0 80px' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 32px' }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <SectionLabel light>Pricing</SectionLabel>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.25rem, 4vw, 3.75rem)', fontWeight: 600, color: 'var(--cream)', lineHeight: 1.1, maxWidth: '640px', marginBottom: '16px' }}>
              2.5% — 37% Less Than ActBlue or WinRed
            </h1>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', color: 'rgba(248,246,242,0.6)', maxWidth: '480px', lineHeight: 1.75 }}>
              One transparent fee. No setup costs, monthly minimums, or hidden charges. Compliance infrastructure those platforms cannot offer at any price.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Tier cards — keep dark, premium feel */}
      <section style={{ backgroundColor: 'var(--navy)', padding: '0 0 96px' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 32px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1px', backgroundColor: 'rgba(212,160,23,0.15)' }}>
            {tiers.map((tier, i) => (
              <motion.div key={tier.name}
                initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                style={{ backgroundColor: tier.highlighted ? 'rgba(212,160,23,0.07)' : 'var(--navy)', padding: '40px 32px', borderTop: tier.highlighted ? '2px solid var(--gold)' : '2px solid transparent' }}>
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: 'var(--gold)', letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '8px' }}>{tier.name}</p>
                <p style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', fontWeight: 600, color: 'var(--cream)', marginBottom: '8px', lineHeight: 1 }}>{tier.fee}</p>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: 'rgba(248,246,242,0.5)', marginBottom: '28px', lineHeight: 1.6 }}>{tier.description}</p>
                <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 32px 0' }}>
                  {tier.features.map(f => (
                    <li key={f} style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: 'rgba(248,246,242,0.7)', padding: '7px 0', borderBottom: '1px solid rgba(248,246,242,0.06)', display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <span style={{ color: 'var(--gold)', fontSize: '0.625rem' }}>—</span>{f}
                    </li>
                  ))}
                </ul>
                <Link to="/request-access"
                  style={{ display: 'inline-flex', fontFamily: 'var(--font-body)', fontSize: '0.75rem', fontWeight: 500, letterSpacing: '0.1em', textTransform: 'uppercase', padding: '10px 24px', backgroundColor: tier.highlighted ? 'var(--gold)' : 'transparent', color: tier.highlighted ? 'var(--white)' : 'var(--gold)', border: `1px solid ${tier.highlighted ? 'var(--gold)' : 'rgba(212,160,23,0.4)'}`, textDecoration: 'none', transition: 'all 0.15s' }}
                  onMouseEnter={e => { e.currentTarget.style.backgroundColor = 'var(--gold)'; e.currentTarget.style.color = 'var(--white)' }}
                  onMouseLeave={e => { e.currentTarget.style.backgroundColor = tier.highlighted ? 'var(--gold)' : 'transparent'; e.currentTarget.style.color = tier.highlighted ? 'var(--white)' : 'var(--gold)' }}>
                  Request Access
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Fee comparison table — LIGHT */}
      <section style={{ backgroundColor: 'var(--white)', padding: '96px 0' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 32px' }}>
          <SectionLabel>Fee Comparison</SectionLabel>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.75rem, 2.5vw, 2.5rem)', fontWeight: 600, color: 'var(--navy)', lineHeight: 1.15, marginBottom: '40px' }}>
            By the Numbers
          </h2>
          <div className="overflow-x-auto scrollbar-thin">
            <table style={{ width: '100%', minWidth: '560px', borderCollapse: 'collapse', fontFamily: 'var(--font-body)' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid var(--border)' }}>
                  {['Donation Amount', 'ActBlue (3.95%)', 'WinRed (3.95%)', 'S. Grant (2.5%)', 'You Save'].map((h, i) => (
                    <th key={h} style={{ textAlign: 'left', padding: '10px 16px', fontSize: '0.6875rem', fontWeight: 500, letterSpacing: '0.1em', textTransform: 'uppercase', color: i === 3 ? 'var(--gold)' : 'var(--slate)' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {feeComparison.map((row, i) => (
                  <motion.tr key={row.amount}
                    initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
                    style={{ borderBottom: '1px solid var(--border)' }}>
                    <td style={{ padding: '12px 16px', fontSize: '0.875rem', color: 'var(--charcoal)', fontFamily: 'var(--font-mono)', fontWeight: 500 }}>{row.amount}</td>
                    <td style={{ padding: '12px 16px', fontSize: '0.875rem', color: 'var(--slate)' }}>{row.actblue}</td>
                    <td style={{ padding: '12px 16px', fontSize: '0.875rem', color: 'var(--slate)' }}>{row.winred}</td>
                    <td style={{ padding: '12px 16px', fontSize: '0.875rem', color: 'var(--gold)', fontFamily: 'var(--font-mono)', fontWeight: 500 }}>{row.sgrant}</td>
                    <td style={{ padding: '12px 16px', fontSize: '0.875rem', color: 'var(--green)', fontWeight: 500 }}>{row.savings}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ — LIGHT (cream) */}
      <section style={{ backgroundColor: 'var(--cream)', padding: '96px 0' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 32px' }}>
          <div style={{ maxWidth: '680px' }}>
            <SectionLabel>FAQ</SectionLabel>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.75rem, 2.5vw, 2.5rem)', fontWeight: 600, color: 'var(--navy)', lineHeight: 1.15, marginBottom: '48px' }}>
              Common Questions
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1px', backgroundColor: 'rgba(212,160,23,0.1)' }}>
              {faqs.map((item, i) => (
                <motion.div key={i}
                  initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
                  style={{ backgroundColor: 'var(--white)', padding: '28px 32px' }}>
                  <h3 style={{ fontFamily: 'var(--font-body)', fontSize: '0.9375rem', fontWeight: 600, color: 'var(--navy)', marginBottom: '10px', lineHeight: 1.4 }}>{item.q}</h3>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: 'var(--slate)', lineHeight: 1.75 }}>{item.a}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section style={{ backgroundColor: 'var(--navy-mid)', padding: '64px 0', borderTop: '1px solid rgba(212,160,23,0.15)' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '32px', flexWrap: 'wrap' }}>
          <div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 600, color: 'var(--cream)', marginBottom: '6px' }}>Ready to get started?</h3>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: 'rgba(248,246,242,0.5)' }}>Join select organizations ahead of the 2026 midterm cycle.</p>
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
