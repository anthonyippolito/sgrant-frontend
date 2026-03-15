import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import SectionLabel from '../components/ui/SectionLabel'
import { Link } from 'react-router-dom'

const participants = [
  { id: 'donor',  label: 'Donor',          desc: 'Verified individual contributor. KYC-attested on Canton via Persona biometric. Interacts only with their own contribution ledger.',    color: 'var(--gold)' },
  { id: 'org',    label: 'Political Org',   desc: 'PAC, Super PAC, or 501(c)(4). Receives contribution confirmations and FEC-ready transaction data. Cannot access donor PII in C4 mode.', color: 'var(--gold-light)' },
  { id: 'sgrant', label: 'S. Grant',        desc: 'Protocol operator. Manages DAML smart contracts, enforces contribution limits, generates FEC reports, settles 2.5% platform fee.',        color: 'var(--navy-light)' },
  { id: 'fec',    label: 'FEC Participant', desc: 'Read-only access to FEC-reportable transaction data. Excluded from 501(c)(4) privacy partitions. Auto-receives formatted reports.',       color: 'var(--green)' },
  { id: 'kyc',    label: 'KYC Provider',    desc: 'Persona (biometric identity), ComplyAdvantage (AML/OFAC), Middesk (Phase 2, entity verification). Attestation written to Canton.',      color: 'var(--slate)' },
]

const contracts = [
  {
    name: 'DonorAttestation',
    desc: 'Records verified donor eligibility — U.S. citizenship/residency status, OFAC clearance, and biometric KYC completion. Valid for 12 months. Checked as precondition on every donation.',
    fields: ['donorId: Party', 'attestationHash: Text', 'kycProvider: Text', 'expiryDate: Time', 'ofacStatus: Bool'],
  },
  {
    name: 'ContributionLedger',
    desc: 'Maintains running contribution totals for each donor across all S. Grant-enabled organizations. Enforces FEC contribution limits atomically — prevents over-limit transactions before they execute.',
    fields: ['donorId: Party', 'orgId: Party', 'ytdTotal: Decimal', 'cycleTotal: Decimal', 'limit: Decimal'],
  },
  {
    name: 'PoliticalDonation',
    desc: 'The primary transaction contract. Checks DonorAttestation, queries ContributionLedger, executes payment routing, deducts S. Grant fee, updates ledger, and triggers FEC record creation — atomically.',
    fields: ['donor: Party', 'org: Party', 'amount: Decimal', 'timestamp: Time', 'fecCategory: Text', 'receiptHash: Text'],
  },
]

const edgeCases = [
  {
    q: 'What happens if a donor\'s attestation expires mid-contribution-cycle?',
    a: 'The DonorAttestation contract has a hard expiry timestamp. If the attestation expires, the precondition on PoliticalDonation fails — no transaction can execute. The donor is prompted to re-attest via Persona. Existing FEC records for the cycle are unaffected.',
  },
  {
    q: 'How are contribution limits handled across multiple organizations?',
    a: 'ContributionLedger maintains cross-organization running totals. When a donor attempts a contribution, the smart contract queries the ledger across all registered orgs. If the sum exceeds the FEC limit, the transaction is rejected atomically. No partial transactions. No after-the-fact reconciliation.',
  },
  {
    q: 'What is the privacy boundary between a PAC and a 501(c)(4) on the same platform?',
    a: "Canton Network's sub-transaction privacy partitioning ensures each organization sees only its own transaction data. The FEC Reporting Participant is included in PAC partitions and excluded from C4 partitions. Donor PII never crosses the privacy boundary — even if the same donor gives to both entity types.",
  },
  {
    q: 'How does the 48-hour election window trigger work?',
    a: "S. Grant's Canton validator nodes monitor the FEC election calendar. When a federal election window opens (48 hours before a primary or general), the DAML contract automatically elevates reporting cadence for all affected organizations — no manual configuration required.",
  },
]

const kycSteps = [
  { num: '01', title: 'Biometric Identity — Persona', body: 'Government ID + liveness check. Persona confirms U.S. citizenship or residency status. Attestation hash written to Canton Network.' },
  { num: '02', title: 'AML / OFAC Screening — ComplyAdvantage', body: 'Real-time check against OFAC SDN list, PEP databases, and adverse media. Continuous monitoring post-attestation. Anomaly alerts fire automatically.' },
  { num: '03', title: 'Entity Verification — Middesk (Phase 2)', body: 'For organizational donors and Super PAC treasurers: business entity verification against state and federal registries. Required for entities above $50K annual giving.' },
  { num: '04', title: 'Canton Attestation Write', body: 'Verified status written as a DonorAttestation contract on Canton Network. Cross-organization recognition from this point. Re-attestation every 12 months.' },
]

export default function HowItWorks() {
  const [openAccordion, setOpenAccordion] = useState(null)

  return (
    <>
      {/* Hero */}
      <section style={{ backgroundColor: 'var(--navy)', padding: '96px 0 80px' }}>
        <div style={{ maxWidth: '960px', margin: '0 auto', padding: '0 32px' }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <SectionLabel light>Technical Architecture</SectionLabel>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.25rem, 4vw, 3.5rem)', fontWeight: 600, color: 'var(--cream)', lineHeight: 1.1, marginBottom: '20px' }}>
              How S. Grant Works
            </h1>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', color: 'rgba(248,246,242,0.6)', maxWidth: '560px', lineHeight: 1.75 }}>
              A protocol-layer compliance system built on Canton Network, powered by DAML smart contracts, and integrated with enterprise KYC infrastructure. Everything below is production architecture — not a concept.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Canton Participant Model */}
      <section style={{ backgroundColor: 'var(--cream)', padding: '96px 0' }}>
        <div style={{ maxWidth: '960px', margin: '0 auto', padding: '0 32px' }}>
          <SectionLabel>Canton Network — Participant Model</SectionLabel>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.75rem, 2.5vw, 2.5rem)', fontWeight: 600, color: 'var(--navy)', lineHeight: 1.15, marginBottom: '12px' }}>
            Five Participant Roles on the Canton Ledger
          </h2>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.9375rem', color: 'var(--slate)', lineHeight: 1.7, marginBottom: '48px', maxWidth: '560px' }}>
            Canton Network's permissioned architecture assigns specific roles to each participant. Each participant sees only the data relevant to their role — enforced by the protocol, not policy.
          </p>

          {/* Network diagram */}
          <div style={{ marginBottom: '40px', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', padding: '40px 0' }}>
            <svg viewBox="0 0 800 260" style={{ width: '100%', maxHeight: '260px' }} aria-label="Canton Network participant diagram">
              {/* Center: S. Grant */}
              <circle cx="400" cy="130" r="48" fill="var(--navy)" stroke="#D4A017" strokeWidth="1.5" />
              <text x="400" y="126" textAnchor="middle" fill="#D4A017" fontSize="10" fontFamily="IBM Plex Mono" letterSpacing="1">S. GRANT</text>
              <text x="400" y="142" textAnchor="middle" fill="rgba(248,246,242,0.5)" fontSize="8.5" fontFamily="IBM Plex Sans">Protocol Operator</text>

              {/* Donor - top left */}
              <circle cx="130" cy="65" r="36" fill="#111111" stroke="#D4A017" strokeWidth="1" />
              <text x="130" y="62" textAnchor="middle" fill="#F8F6F2" fontSize="9.5" fontFamily="IBM Plex Sans">Donor</text>
              <text x="130" y="76" textAnchor="middle" fill="rgba(248,246,242,0.45)" fontSize="7.5" fontFamily="IBM Plex Sans">KYC-Verified</text>
              <line x1="164" y1="88" x2="355" y2="118" stroke="#D4A017" strokeWidth="0.75" strokeDasharray="4 3" opacity="0.6" />

              {/* Political Org - top right */}
              <circle cx="670" cy="65" r="36" fill="#111111" stroke="#E8BC3A" strokeWidth="1" />
              <text x="670" y="62" textAnchor="middle" fill="#F8F6F2" fontSize="9.5" fontFamily="IBM Plex Sans">Political</text>
              <text x="670" y="76" textAnchor="middle" fill="rgba(248,246,242,0.45)" fontSize="7.5" fontFamily="IBM Plex Sans">Organization</text>
              <line x1="636" y1="88" x2="445" y2="118" stroke="#E8BC3A" strokeWidth="0.75" strokeDasharray="4 3" opacity="0.6" />

              {/* FEC - bottom left */}
              <circle cx="130" cy="210" r="36" fill="#111111" stroke="#1A6B3C" strokeWidth="1" />
              <text x="130" y="207" textAnchor="middle" fill="#F8F6F2" fontSize="9.5" fontFamily="IBM Plex Sans">FEC</text>
              <text x="130" y="221" textAnchor="middle" fill="rgba(248,246,242,0.45)" fontSize="7.5" fontFamily="IBM Plex Sans">Read-Only</text>
              <line x1="164" y1="188" x2="355" y2="148" stroke="#1A6B3C" strokeWidth="0.75" strokeDasharray="4 3" opacity="0.6" />

              {/* KYC Provider - bottom right */}
              <circle cx="670" cy="210" r="36" fill="#111111" stroke="#6B7280" strokeWidth="1" />
              <text x="670" y="207" textAnchor="middle" fill="#F8F6F2" fontSize="9.5" fontFamily="IBM Plex Sans">KYC</text>
              <text x="670" y="221" textAnchor="middle" fill="rgba(248,246,242,0.45)" fontSize="7.5" fontFamily="IBM Plex Sans">Provider</text>
              <line x1="636" y1="188" x2="445" y2="148" stroke="#6B7280" strokeWidth="0.75" strokeDasharray="4 3" opacity="0.6" />
            </svg>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1px', backgroundColor: 'var(--border)' }}>
            {participants.map((p, i) => (
              <motion.div key={p.id}
                initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
                style={{ backgroundColor: 'var(--cream)', padding: '24px 24px', borderTop: `2px solid ${p.color}` }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: p.color, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '8px' }}>{p.label}</div>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.8125rem', color: 'var(--slate)', lineHeight: 1.65 }}>{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* DAML Smart Contracts — LIGHT section */}
      <section style={{ backgroundColor: 'var(--cream)', padding: '96px 0', borderTop: '1px solid var(--border)' }}>
        <div style={{ maxWidth: '960px', margin: '0 auto', padding: '0 32px' }}>
          <SectionLabel>DAML Smart Contracts</SectionLabel>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.75rem, 2.5vw, 2.5rem)', fontWeight: 600, color: 'var(--navy)', lineHeight: 1.15, marginBottom: '48px' }}>
            Three Contract Types Power the Protocol
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1px', backgroundColor: 'rgba(212,160,23,0.1)' }}>
            {contracts.map((c, i) => (
              <motion.div key={c.name}
                initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                style={{ backgroundColor: 'var(--white)', padding: '32px 36px', borderTop: i === 0 ? '2px solid var(--gold)' : '2px solid transparent' }}>
                <code style={{ fontFamily: 'var(--font-mono)', fontSize: '0.9375rem', color: 'var(--gold)', display: 'block', marginBottom: '12px' }}>{c.name}</code>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: 'var(--slate)', lineHeight: 1.7, marginBottom: '20px' }}>{c.desc}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {c.fields.map(f => (
                    <code key={f} style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', padding: '3px 10px', backgroundColor: 'rgba(212,160,23,0.06)', color: 'var(--charcoal)', border: '1px solid rgba(212,160,23,0.15)' }}>{f}</code>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Privacy Partition */}
      <section style={{ backgroundColor: 'var(--cream)', padding: '96px 0', borderTop: '1px solid var(--border)' }}>
        <div style={{ maxWidth: '960px', margin: '0 auto', padding: '0 32px' }}>
          <SectionLabel>Privacy Architecture</SectionLabel>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.75rem, 2.5vw, 2.5rem)', fontWeight: 600, color: 'var(--navy)', lineHeight: 1.15, marginBottom: '12px' }}>
            PAC vs. C4 — Privacy Partition
          </h2>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.9375rem', color: 'var(--slate)', lineHeight: 1.7, marginBottom: '40px', maxWidth: '560px' }}>
            S. Grant uses Canton Network's sub-transaction privacy partitioning to enforce different data visibility rules for PACs and 501(c)(4)s — on the same infrastructure, with the same protocol.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1px', backgroundColor: 'var(--border)' }}>
            {[
              {
                type: 'PAC / Super PAC',
                borderColor: 'var(--navy)',
                included: ['Donor identity (for FEC reporting)', 'Contribution amounts + dates', 'FEC Reporting Participant', 'S. Grant Protocol'],
                excluded: ['Donor private communications', "Other organizations' ledgers"],
              },
              {
                type: '501(c)(4)',
                borderColor: 'var(--green)',
                included: ['Contribution amounts + dates', 'Anonymized attestation proof', 'S. Grant Protocol'],
                excluded: ['Donor PII (cryptographically excluded)', 'FEC Reporting Participant', "Other organizations' ledgers"],
              },
            ].map(p => (
              <div key={p.type} style={{ backgroundColor: 'var(--cream)', padding: '32px', borderTop: `2px solid ${p.borderColor}` }}>
                <h3 style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', fontWeight: 600, color: 'var(--navy)', marginBottom: '20px' }}>{p.type}</h3>
                <div style={{ marginBottom: '16px' }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: 'var(--green)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '10px' }}>Included</div>
                  {p.included.map(item => (
                    <div key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontFamily: 'var(--font-body)', fontSize: '0.8125rem', color: 'var(--charcoal)', marginBottom: '6px', lineHeight: 1.5 }}>
                      <span style={{ color: 'var(--green)', flexShrink: 0, marginTop: '1px' }}>✓</span>{item}
                    </div>
                  ))}
                </div>
                <div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: 'var(--red-muted)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '10px' }}>Excluded</div>
                  {p.excluded.map(item => (
                    <div key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontFamily: 'var(--font-body)', fontSize: '0.8125rem', color: 'var(--slate)', marginBottom: '6px', lineHeight: 1.5 }}>
                      <span style={{ color: 'var(--red-muted)', flexShrink: 0, marginTop: '1px' }}>✗</span>{item}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* KYC Architecture */}
      <section style={{ backgroundColor: 'var(--navy)', padding: '96px 0' }}>
        <div style={{ maxWidth: '960px', margin: '0 auto', padding: '0 32px' }}>
          <SectionLabel light>KYC Architecture</SectionLabel>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.75rem, 2.5vw, 2.5rem)', fontWeight: 600, color: 'var(--cream)', lineHeight: 1.15, marginBottom: '48px' }}>
            Four-Layer Verification Flow
          </h2>
          <div>
            {kycSteps.map((step, i) => (
              <motion.div key={step.num}
                initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                style={{ display: 'flex', gap: '28px', paddingBottom: '32px', position: 'relative' }}>
                {i < kycSteps.length - 1 && (
                  <div style={{ position: 'absolute', left: '19px', top: '44px', bottom: 0, borderLeft: '1px dashed rgba(212,160,23,0.3)' }} />
                )}
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--gold)', flexShrink: 0, width: '40px', paddingTop: '3px' }}>{step.num}</div>
                <div>
                  <h4 style={{ fontFamily: 'var(--font-body)', fontSize: '0.9375rem', fontWeight: 600, color: 'var(--cream)', marginBottom: '8px', lineHeight: 1.35 }}>{step.title}</h4>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: 'rgba(248,246,242,0.55)', lineHeight: 1.7 }}>{step.body}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Edge Cases Accordion */}
      <section style={{ backgroundColor: 'var(--cream)', padding: '96px 0' }}>
        <div style={{ maxWidth: '960px', margin: '0 auto', padding: '0 32px' }}>
          <SectionLabel>Edge Cases</SectionLabel>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.75rem, 2.5vw, 2.5rem)', fontWeight: 600, color: 'var(--navy)', lineHeight: 1.15, marginBottom: '40px' }}>
            Protocol Behavior in Complex Scenarios
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1px', backgroundColor: 'var(--border)' }}>
            {edgeCases.map((item, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
                style={{ backgroundColor: 'var(--cream)' }}>
                <button
                  style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '22px 28px', textAlign: 'left', cursor: 'pointer', background: 'none', border: 'none' }}
                  onClick={() => setOpenAccordion(openAccordion === i ? null : i)}
                  aria-expanded={openAccordion === i}>
                  <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.9375rem', fontWeight: 600, color: 'var(--navy)', paddingRight: '24px', lineHeight: 1.4 }}>{item.q}</span>
                  <motion.div animate={{ rotate: openAccordion === i ? 180 : 0 }} transition={{ duration: 0.2 }} style={{ flexShrink: 0 }}>
                    <ChevronDown size={16} style={{ color: 'var(--gold)' }} />
                  </motion.div>
                </button>
                <AnimatePresence>
                  {openAccordion === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22 }} style={{ overflow: 'hidden' }}>
                      <div style={{ padding: '0 28px 24px', borderTop: '1px solid var(--border)' }}>
                        <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: 'var(--slate)', lineHeight: 1.75, paddingTop: '20px' }}>{item.a}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section style={{ backgroundColor: 'var(--navy-mid)', padding: '64px 0', borderTop: '1px solid rgba(212,160,23,0.15)' }}>
        <div style={{ maxWidth: '960px', margin: '0 auto', padding: '0 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '32px', flexWrap: 'wrap' }}>
          <div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 600, color: 'var(--cream)', marginBottom: '6px' }}>Ready to see the architecture in action?</h3>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: 'rgba(248,246,242,0.5)' }}>View the demo dashboard or request a technical briefing.</p>
          </div>
          <div style={{ display: 'flex', gap: '12px' }}>
            <Link to="/dashboard"
              style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', fontWeight: 500, letterSpacing: '0.1em', textTransform: 'uppercase', padding: '11px 24px', backgroundColor: 'transparent', color: 'var(--gold)', border: '1px solid rgba(212,160,23,0.4)', textDecoration: 'none', whiteSpace: 'nowrap', transition: 'all 0.15s' }}
              onMouseEnter={e => { e.currentTarget.style.backgroundColor = 'rgba(212,160,23,0.08)' }}
              onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'transparent' }}>
              View Demo
            </Link>
            <Link to="/request-access"
              style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', fontWeight: 500, letterSpacing: '0.1em', textTransform: 'uppercase', padding: '11px 24px', backgroundColor: 'var(--gold)', color: 'var(--white)', textDecoration: 'none', whiteSpace: 'nowrap', transition: 'background-color 0.15s' }}
              onMouseEnter={e => { e.currentTarget.style.backgroundColor = 'var(--gold-light)' }}
              onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'var(--gold)' }}>
              Request Access
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
