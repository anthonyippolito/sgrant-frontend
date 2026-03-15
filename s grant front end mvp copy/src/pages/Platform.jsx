import { motion } from 'framer-motion'
import { Globe, Zap, FileText, Clock, EyeOff, Network } from 'lucide-react'
import SectionLabel from '../components/ui/SectionLabel'
import Badge from '../components/ui/Badge'
import { Link } from 'react-router-dom'

const features = [
  { icon: <Globe size={20} />, title: 'Cryptographic Foreign Donor Exclusion', body: 'Donor eligibility verified on Canton Network before transaction execution. A foreign actor — regardless of payment method — cannot complete a contribution. This is not a filter; it is an atomic precondition.', badge: 'Technically Impossible' },
  { icon: <Zap size={20} />, title: 'Atomic Contribution Limit Enforcement', body: 'Running totals maintained in real time across all S. Grant-enabled organizations. The DAML contract enforces the $5,000 PAC limit atomically — no partial transactions, no manual reconciliation.', badge: 'Protocol Enforced' },
  { icon: <FileText size={20} />, title: 'Auto-Generated FEC Reports', body: 'Forms 3, 3X, and 3P generated automatically from Canton ledger data. Every contribution is already structured to FEC specification at the time of execution. Filing becomes a one-click confirmation.', badge: 'Protocol Enforced' },
  { icon: <Clock size={20} />, title: '48-Hour Election Window Auto-Trigger', body: 'The platform automatically recognizes FEC-defined reporting windows and elevates contribution reporting cadence accordingly. No manual monitoring required.', badge: 'Automated Compliance' },
  { icon: <EyeOff size={20} />, title: '501(c)(4) Donor Identity Separation', body: 'Zero-knowledge attestation ensures donor identity is verified without PII transmission to the organization. Privacy is a cryptographic property — not a policy promise.', badge: 'Technically Impossible' },
  { icon: <Network size={20} />, title: 'Coordinated Expenditure Tracking', body: 'Smart contracts track coordination thresholds between committees and affiliated entities. Threshold violations trigger automated flags before the expenditure executes.', badge: 'Protocol Enforced' },
]

const pricingTiers = [
  { name: 'Standard', fee: '2.5%', desc: 'PACs and political committees up to $10M annually.', features: ['Cryptographic KYC / OFAC', 'FEC Forms 3 & 3X', 'Contribution limit enforcement', 'Canton audit trail', 'Email support'] },
  { name: 'Growth', fee: '2.5%', desc: 'Super PACs and high-volume committees.', features: ['Everything in Standard', 'FEC Form 3P', '48-hour election auto-trigger', 'Dedicated compliance rep', 'Priority filing assistance'], highlighted: true },
  { name: 'Enterprise', fee: 'Custom', desc: 'Multi-entity structures and national committees.', features: ['Everything in Growth', 'Multi-entity coordination', 'Coordinated expenditure tracking', 'Custom SLA', 'On-site onboarding'] },
]

const feeRows = [
  { amt: '$1,000',    a: '$39.50',     s: '$25.00',     save: '$14.50' },
  { amt: '$5,000',    a: '$197.50',    s: '$125.00',    save: '$72.50' },
  { amt: '$25,000',   a: '$987.50',    s: '$625.00',    save: '$362.50' },
  { amt: '$100,000',  a: '$3,950.00',  s: '$2,500.00',  save: '$1,450.00' },
  { amt: '$500,000',  a: '$19,750.00', s: '$12,500.00', save: '$7,250.00' },
]

const compCosts = [
  { task: 'Quarterly FEC Filing Prep',   manual: '12–20 hrs × $250/hr',              sgrant: 'Automated — $0 labor' },
  { task: 'Foreign Donor Screening',      manual: '$2,000–$8,000 / quarter',          sgrant: 'Protocol-layer — included' },
  { task: 'FEC Audit Response',           manual: '$15,000–$60,000 legal fees',        sgrant: 'Immutable trail — reduced exposure' },
  { task: 'OFAC Monitoring',              manual: '$1,500–$4,000 / month',             sgrant: 'Continuous — included' },
  { task: 'Annual Compliance Overhead',   manual: '$50,000–$120,000',                  sgrant: '~$12,500 at $500K volume' },
]

export default function Platform() {
  return (
    <>
      {/* Hero */}
      <section style={{ backgroundColor: 'var(--navy)', padding: '96px 0 80px' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 32px' }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <SectionLabel light>For PACs · Super PACs · 501(c)(4)s</SectionLabel>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.25rem, 4vw, 3.75rem)', fontWeight: 600, color: 'var(--cream)', lineHeight: 1.1, maxWidth: '680px', marginBottom: '20px' }}>
              Automate FEC Compliance. Make Foreign Donations Technically Impossible.
            </h1>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', color: 'rgba(248,246,242,0.6)', maxWidth: '520px', lineHeight: 1.75, marginBottom: '36px' }}>
              At 2.5%, S. Grant costs 37% less than ActBlue or WinRed — while delivering compliance infrastructure those platforms cannot provide at any price.
            </p>
            <Link to="/request-access"
              style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', fontWeight: 500, letterSpacing: '0.1em', textTransform: 'uppercase', padding: '11px 28px', backgroundColor: 'var(--gold)', color: 'var(--white)', textDecoration: 'none', transition: 'background-color 0.15s' }}
              onMouseEnter={e => { e.currentTarget.style.backgroundColor = 'var(--gold-light)' }}
              onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'var(--gold)' }}>
              Request Access
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Feature grid */}
      <section style={{ backgroundColor: 'var(--cream)', padding: '96px 0' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 32px' }}>
          <SectionLabel>Platform Capabilities</SectionLabel>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.75rem, 2.5vw, 2.5rem)', fontWeight: 600, color: 'var(--navy)', lineHeight: 1.15, marginBottom: '48px', maxWidth: '480px' }}>
            Every Compliance Requirement, Protocol-Enforced
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1px', backgroundColor: 'var(--border)' }}>
            {features.map((f, i) => (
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

      {/* Pricing */}
      <section style={{ backgroundColor: 'var(--navy)', padding: '96px 0' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 32px' }}>
          <SectionLabel light>Pricing</SectionLabel>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.75rem, 2.5vw, 2.5rem)', fontWeight: 600, color: 'var(--cream)', lineHeight: 1.15, marginBottom: '8px' }}>
            2.5% — 37% Less Than the Alternatives
          </h2>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.9375rem', color: 'rgba(248,246,242,0.5)', marginBottom: '48px' }}>
            One transparent fee. No setup costs, monthly minimums, or hidden charges.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1px', backgroundColor: 'rgba(212,160,23,0.15)', marginBottom: '56px' }}>
            {pricingTiers.map((tier, i) => (
              <motion.div key={tier.name}
                initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                style={{ backgroundColor: tier.highlighted ? 'rgba(212,160,23,0.07)' : 'var(--navy)', padding: '40px 32px', borderTop: tier.highlighted ? '2px solid var(--gold)' : '2px solid transparent' }}>
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: 'var(--gold)', letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '8px' }}>{tier.name}</p>
                <p style={{ fontFamily: 'var(--font-display)', fontSize: '2.25rem', fontWeight: 600, color: 'var(--cream)', marginBottom: '8px', lineHeight: 1 }}>{tier.fee}</p>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: 'rgba(248,246,242,0.5)', marginBottom: '28px', lineHeight: 1.6 }}>{tier.desc}</p>
                <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 28px 0' }}>
                  {tier.features.map(f => (
                    <li key={f} style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: 'rgba(248,246,242,0.7)', padding: '6px 0', borderBottom: '1px solid rgba(248,246,242,0.06)', display: 'flex', alignItems: 'center', gap: '10px' }}>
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

          {/* Fee comparison */}
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: 'rgba(212,160,23,0.7)', letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '16px' }}>
            Fee Comparison by Donation Amount
          </p>
          <div className="overflow-x-auto scrollbar-thin">
            <table style={{ width: '100%', minWidth: '480px', borderCollapse: 'collapse', fontFamily: 'var(--font-body)' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid rgba(212,160,23,0.2)' }}>
                  {['Amount', 'ActBlue (3.95%)', 'WinRed (3.95%)', 'S. Grant (2.5%)', 'Savings'].map((h, i) => (
                    <th key={h} style={{ textAlign: 'left', padding: '10px 16px', fontSize: '0.6875rem', fontWeight: 500, letterSpacing: '0.1em', textTransform: 'uppercase', color: i === 3 ? 'var(--gold)' : 'rgba(248,246,242,0.3)' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {feeRows.map(r => (
                  <tr key={r.amt} style={{ borderBottom: '1px solid rgba(248,246,242,0.06)' }}>
                    <td style={{ padding: '11px 16px', fontSize: '0.875rem', color: 'rgba(248,246,242,0.8)', fontFamily: 'var(--font-mono)' }}>{r.amt}</td>
                    <td style={{ padding: '11px 16px', fontSize: '0.875rem', color: 'rgba(248,246,242,0.35)' }}>{r.a}</td>
                    <td style={{ padding: '11px 16px', fontSize: '0.875rem', color: 'rgba(248,246,242,0.35)' }}>{r.a}</td>
                    <td style={{ padding: '11px 16px', fontSize: '0.875rem', color: 'var(--gold)', fontFamily: 'var(--font-mono)', fontWeight: 500 }}>{r.s}</td>
                    <td style={{ padding: '11px 16px', fontSize: '0.875rem', color: '#1A6B3C', fontWeight: 500 }}>{r.save}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Compliance cost table */}
      <section style={{ backgroundColor: 'var(--cream)', padding: '96px 0' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 32px' }}>
          <SectionLabel>Cost of Compliance</SectionLabel>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.75rem, 2.5vw, 2.5rem)', fontWeight: 600, color: 'var(--navy)', lineHeight: 1.15, marginBottom: '12px' }}>
            The Hidden Cost of Manual Compliance
          </h2>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.9375rem', color: 'var(--slate)', marginBottom: '40px', maxWidth: '520px', lineHeight: 1.7 }}>
            Most organizations underestimate compliance overhead until an FEC inquiry arrives.
          </p>
          <div className="overflow-x-auto scrollbar-thin">
            <table style={{ width: '100%', minWidth: '560px', borderCollapse: 'collapse', fontFamily: 'var(--font-body)' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid var(--border)' }}>
                  {['Task', 'Manual / Incumbent', 'S. Grant'].map((h, i) => (
                    <th key={h} style={{ textAlign: 'left', padding: '10px 16px', fontSize: '0.6875rem', fontWeight: 500, letterSpacing: '0.1em', textTransform: 'uppercase', color: i === 2 ? 'var(--gold)' : 'var(--slate)' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {compCosts.map(r => (
                  <tr key={r.task} style={{ borderBottom: '1px solid var(--border)' }}>
                    <td style={{ padding: '13px 16px', fontSize: '0.875rem', color: 'var(--charcoal)', fontWeight: 500 }}>{r.task}</td>
                    <td style={{ padding: '13px 16px', fontSize: '0.875rem', color: 'var(--red-muted)' }}>{r.manual}</td>
                    <td style={{ padding: '13px 16px', fontSize: '0.875rem', color: 'var(--green)', fontWeight: 500 }}>{r.sgrant}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  )
}
