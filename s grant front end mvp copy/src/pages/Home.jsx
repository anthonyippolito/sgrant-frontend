import { useRef } from 'react'
import { useInView, motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import SectionLabel from '../components/ui/SectionLabel'
import Badge from '../components/ui/Badge'
import ComparisonTable from '../components/ui/ComparisonTable'
import StepFlow from '../components/ui/StepFlow'
import useCountUp from '../hooks/useCountUp'

// ─── Hero stat with count-up ──────────────────────────────────────────────────
function HeroStat({ value, label }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const count = useCountUp(value, 1600, inView)
  return (
    <div ref={ref} style={{ flex: 1, textAlign: 'center', padding: '0 24px' }}>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', fontWeight: 600, color: 'var(--gold)', lineHeight: 1, marginBottom: '8px' }}>
        {inView ? count : '—'}
      </div>
      <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.7rem', color: 'rgba(248,246,242,0.45)', letterSpacing: '0.1em', textTransform: 'uppercase', lineHeight: 1.5 }}>
        {label}
      </div>
    </div>
  )
}

// ─── Data ─────────────────────────────────────────────────────────────────────
const compRows = [
  { label: 'Cryptographic Foreign Donor Exclusion', values: [false, false, false, true] },
  { label: 'Atomic Contribution Limit Enforcement',  values: [false, false, false, true] },
  { label: 'Auto-Generated FEC Reports',              values: ['Partial', 'Partial', false, true] },
  { label: '48-Hour Election Window Auto-Trigger',    values: [false, false, false, true] },
  { label: '501(c)(4) Donor Identity Separation',     values: [false, false, false, true] },
  { label: 'Sub-Transaction Privacy Partitioning',    values: [false, false, false, true] },
  { label: 'Biometric KYC + OFAC Screening',          values: ['Manual', 'Manual', false, true] },
  { label: 'Immutable On-Chain Audit Trail',           values: [false, false, false, true] },
  { label: 'Platform Fee',                             values: ['3.95%', '3.95%', '—', '2.5%'] },
  { label: 'No Token / Crypto Exposure',               values: [true, true, true, true] },
]

const protocolSteps = [
  { title: 'Attestation Check', description: 'KYC/OFAC-verified donor identity confirmed on Canton ledger.' },
  { title: 'Limit Verification', description: 'Smart contract queries running totals across all registered orgs in real time.' },
  { title: 'Atomic Execution', description: 'DAML contract commits or rejects — no partial transaction states.' },
  { title: 'Payment Processing', description: "Fiat payment routed through the organization's existing banking relationship." },
  { title: 'Platform Fee', description: '2.5% settled. Complete transaction record written to Canton ledger.' },
  { title: 'FEC Reporting', description: 'Contribution auto-formatted and appended to pending FEC report.' },
]

const problems = [
  {
    num: '01',
    title: 'Foreign Donations',
    body: 'Policy-prohibited ≠ technically impossible. A foreign actor with a U.S. payment method can donate to any PAC operating today. The guardrail is an honor system.',
    badge: 'Policy-Only Enforcement',
    variant: 'warning',
  },
  {
    num: '02',
    title: 'FEC Filing',
    body: 'Manual export → FECFile → legal review → 48-hour weekend scramble. Every quarter. Every year. One misclassified transaction triggers a federal inquiry.',
    badge: 'Manual Process Risk',
    variant: 'warning',
  },
  {
    num: '03',
    title: 'Donor Privacy',
    body: '501(c)(4) donor privacy rests on organizational policy and password-protected CRMs — not cryptography. A subpoena, breach, or employee ends the privacy.',
    badge: 'Policy-Level Privacy',
    variant: 'warning',
  },
]

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function Home() {
  return (
    <>
      {/* ── HERO ────────────────────────────────────────────────────────────── */}
      <section style={{ backgroundColor: 'var(--navy)', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '80px 0 0' }}>
        <div style={{ maxWidth: '1280px', width: '100%', margin: '0 auto', padding: '0 32px' }}>
          <div style={{ maxWidth: '760px' }}>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}
              style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: 'var(--gold)', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '28px' }}>
              Compliance Infrastructure · U.S. Political Finance
            </motion.p>

            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.08 }}
              style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.75rem, 5.5vw, 5.25rem)', fontWeight: 600, color: 'var(--cream)', lineHeight: 1.05, marginBottom: '28px', letterSpacing: '-0.01em' }}>
              Political Finance Compliance.{' '}
              <span style={{ color: 'var(--gold)' }}>Cryptographically Enforced.</span>
            </motion.h1>

            <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.16 }}
              style={{ fontFamily: 'var(--font-body)', fontSize: '1.0625rem', color: 'rgba(248,246,242,0.6)', lineHeight: 1.75, maxWidth: '560px', marginBottom: '40px' }}>
              S. Grant replaces policy-based compliance with protocol-layer enforcement — making foreign donations technically impossible, contribution limits atomically enforced, and FEC reports auto-generated.
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.24 }}
              style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '64px' }}>
              <Link to="/request-access"
                style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', fontWeight: 500, letterSpacing: '0.1em', textTransform: 'uppercase', padding: '11px 28px', backgroundColor: 'var(--gold)', color: 'var(--white)', textDecoration: 'none', transition: 'all 0.15s' }}
                onMouseEnter={e => { e.currentTarget.style.backgroundColor = 'var(--gold-light)' }}
                onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'var(--gold)' }}>
                Request Access
              </Link>
              <Link to="/how-it-works"
                style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', fontWeight: 500, letterSpacing: '0.1em', textTransform: 'uppercase', padding: '11px 28px', backgroundColor: 'transparent', color: 'rgba(248,246,242,0.7)', border: '1px solid rgba(248,246,242,0.15)', textDecoration: 'none', transition: 'all 0.15s' }}
                onMouseEnter={e => { e.currentTarget.style.color = 'var(--cream)'; e.currentTarget.style.borderColor = 'rgba(248,246,242,0.35)' }}
                onMouseLeave={e => { e.currentTarget.style.color = 'rgba(248,246,242,0.7)'; e.currentTarget.style.borderColor = 'rgba(248,246,242,0.15)' }}>
                How It Works
              </Link>
            </motion.div>

            {/* Stats strip */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4, delay: 0.35 }}
              style={{ display: 'flex', borderTop: '1px solid rgba(212,160,23,0.2)', paddingTop: '40px', paddingBottom: '56px', gap: 0 }}>
              <HeroStat value="2.5%" label="Platform Fee vs. 3.95% Industry Average" />
              <div style={{ width: '1px', backgroundColor: 'rgba(212,160,23,0.2)', flexShrink: 0 }} />
              <HeroStat value="$14B" label="U.S. Political Spending Per Presidential Cycle" />
              <div style={{ width: '1px', backgroundColor: 'rgba(212,160,23,0.2)', flexShrink: 0 }} />
              <HeroStat value="96%" label="Gross Margin per Transaction" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── THE PROBLEM ─────────────────────────────────────────────────────── */}
      <section style={{ backgroundColor: 'var(--cream)', padding: '96px 0' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 32px' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '80px', marginBottom: '64px', flexWrap: 'wrap' }}>
            <div style={{ flex: '0 0 auto' }}>
              <SectionLabel>The Problem</SectionLabel>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.75rem, 2.5vw, 2.5rem)', fontWeight: 600, color: 'var(--navy)', lineHeight: 1.2, margin: 0, maxWidth: '420px' }}>
                Compliance That Rests on Policy Is Compliance That Can Fail
              </h2>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1px', backgroundColor: 'var(--border)' }}>
            {problems.map((p, i) => (
              <motion.div key={p.num}
                initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                style={{ backgroundColor: 'var(--white)', padding: '36px 32px' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: 'var(--gold)', letterSpacing: '0.12em', marginBottom: '20px' }}>
                  {p.num}
                </div>
                <div style={{ width: '24px', height: '1px', backgroundColor: 'var(--gold)', marginBottom: '20px', opacity: 0.5 }} />
                <h3 style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', fontWeight: 600, color: 'var(--navy)', marginBottom: '12px' }}>
                  {p.title}
                </h3>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: 'var(--slate)', lineHeight: 1.7, marginBottom: '20px' }}>
                  {p.body}
                </p>
                <Badge variant={p.variant}>{p.badge}</Badge>
              </motion.div>
            ))}
          </div>

          <motion.blockquote
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
            style={{ margin: '64px 0 0', maxWidth: '680px', borderLeft: '2px solid var(--gold)', paddingLeft: '28px' }}>
            <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontStyle: 'italic', color: 'var(--navy)', lineHeight: 1.6, margin: 0 }}>
              "One foreign donor. One FEC filing error. One data breach. Organizations that understand this will pay for infrastructure that makes these failures technically impossible."
            </p>
          </motion.blockquote>
        </div>
      </section>

      {/* ── THE SOLUTION — white background ─────────────────────────────────── */}
      <section style={{ backgroundColor: 'var(--white)', padding: '96px 0', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 32px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'start' }}>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <SectionLabel>The Solution</SectionLabel>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.75rem, 2.5vw, 2.5rem)', fontWeight: 600, color: 'var(--navy)', lineHeight: 1.15, marginBottom: '24px' }}>
                Protocol-Layer Compliance, Not Policy-Layer Promises
              </h2>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.9375rem', color: 'var(--slate)', lineHeight: 1.75, marginBottom: '16px' }}>
                S. Grant is built on the <strong style={{ color: 'var(--charcoal)', fontWeight: 500 }}>Canton Network</strong> — a permissioned distributed ledger for regulated financial infrastructure. Sub-transaction privacy partitioning ensures each organization sees only its own data.
              </p>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.9375rem', color: 'var(--slate)', lineHeight: 1.75, marginBottom: '32px' }}>
                No token. No cryptocurrency. No public ledger. Donor funds flow through existing banking relationships.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {['Foreign Actor Exclusion', 'No Public Ledger', 'No Token/Crypto', 'Immutable Audit Trail'].map(b => (
                  <Badge key={b}>{b}</Badge>
                ))}
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: 'var(--font-body)' }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid var(--border)' }}>
                    <th style={{ textAlign: 'left', padding: '10px 16px', fontSize: '0.6875rem', fontWeight: 500, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--slate)' }}>Dimension</th>
                    <th style={{ textAlign: 'left', padding: '10px 16px', fontSize: '0.6875rem', fontWeight: 500, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--slate)' }}>Public Blockchain</th>
                    <th style={{ textAlign: 'left', padding: '10px 16px', fontSize: '0.6875rem', fontWeight: 500, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--gold)' }}>Canton Network</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { d: 'Ledger visibility', pub: 'Public', cant: 'Need-to-know' },
                    { d: 'Privacy model', pub: 'Pseudonymous', cant: 'Sub-tx partitioned' },
                    { d: 'Regulatory status', pub: 'Uncertain', cant: 'Permissioned' },
                    { d: 'Token requirement', pub: 'Required', cant: 'None — fiat' },
                    { d: 'Throughput', pub: 'Variable', cant: 'Enterprise-grade' },
                    { d: 'Validators', pub: 'Anonymous miners', cant: 'Regulated institutions' },
                  ].map((r) => (
                    <tr key={r.d} style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '11px 16px', fontSize: '0.8125rem', color: 'var(--slate)', fontWeight: 400 }}>{r.d}</td>
                      <td style={{ padding: '11px 16px', fontSize: '0.8125rem', color: 'rgba(31,31,30,0.35)' }}>{r.pub}</td>
                      <td style={{ padding: '11px 16px', fontSize: '0.8125rem', color: 'var(--charcoal)', fontWeight: 500 }}>{r.cant}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── THE PROTOCOL ────────────────────────────────────────────────────── */}
      <section style={{ backgroundColor: 'var(--cream)', padding: '96px 0' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 32px' }}>
          <div style={{ marginBottom: '48px' }}>
            <SectionLabel>The Protocol</SectionLabel>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.75rem, 2.5vw, 2.5rem)', fontWeight: 600, color: 'var(--navy)', lineHeight: 1.15, margin: 0 }}>
              From Attestation to Filed Report — Fully Automated
            </h2>
          </div>
          <div style={{ border: '1px solid var(--border)' }}>
            <StepFlow steps={protocolSteps} />
          </div>
        </div>
      </section>

      {/* ── COMPETITIVE LANDSCAPE — white background ─────────────────────────── */}
      <section style={{ backgroundColor: 'var(--white)', padding: '96px 0', borderTop: '1px solid var(--border)' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 32px' }}>
          <div style={{ marginBottom: '48px' }}>
            <SectionLabel>Competitive Landscape</SectionLabel>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.75rem, 2.5vw, 2.5rem)', fontWeight: 600, color: 'var(--navy)', lineHeight: 1.15, margin: 0 }}>
              The Compliance Infrastructure That Doesn't Exist Yet
            </h2>
          </div>
          <ComparisonTable rows={compRows} columns={['ActBlue', 'WinRed', 'Manual', 'S. Grant']} highlightCol={3} dark={false} />
        </div>
      </section>

      {/* ── CTA BANNER ──────────────────────────────────────────────────────── */}
      <section style={{ backgroundColor: 'var(--navy)', padding: '80px 0' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '40px', flexWrap: 'wrap' }}>
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ maxWidth: '560px' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.5rem, 2.5vw, 2.25rem)', fontWeight: 600, color: 'var(--cream)', lineHeight: 1.2, marginBottom: '12px' }}>
              The 2028 Presidential Cycle Starts Now
            </h2>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.9375rem', color: 'rgba(248,246,242,0.55)', lineHeight: 1.7, margin: 0 }}>
              The compliance infrastructure decision made by major Super PACs in 2026 will define their posture for the largest political spending event in history.
            </p>
          </motion.div>
          <Link to="/request-access"
            style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', fontWeight: 500, letterSpacing: '0.1em', textTransform: 'uppercase', padding: '12px 32px', backgroundColor: 'var(--gold)', color: 'var(--white)', textDecoration: 'none', whiteSpace: 'nowrap', transition: 'background-color 0.15s' }}
            onMouseEnter={e => { e.currentTarget.style.backgroundColor = 'var(--gold-light)' }}
            onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'var(--gold)' }}>
            Request Access
          </Link>
        </div>
      </section>
    </>
  )
}
