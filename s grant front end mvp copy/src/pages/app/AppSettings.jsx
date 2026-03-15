import { useState } from 'react'
import { CheckCircle, ChevronRight, Download, Shield, Bell, User, Fingerprint } from 'lucide-react'

function Toggle({ on, onToggle }) {
  return (
    <div
      onClick={onToggle}
      style={{ cursor: 'pointer', width: 38, height: 22, borderRadius: 11, background: on ? '#0A0A0A' : '#D4D4D4', position: 'relative', transition: 'background 0.2s', flexShrink: 0 }}
    >
      <div style={{ position: 'absolute', top: 3, left: on ? 19 : 3, width: 16, height: 16, borderRadius: '50%', background: '#FFFFFF', transition: 'left 0.2s', boxShadow: '0 1px 3px rgba(0,0,0,0.2)' }} />
    </div>
  )
}

function Section({ icon: Icon, title, children }) {
  return (
    <div style={{ marginBottom: 28 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <Icon size={14} color="#A3A3A3" />
        <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', fontWeight: 600, color: '#A3A3A3', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
          {title}
        </span>
      </div>
      <div style={{ background: '#FFFFFF', border: '1px solid #E5E5E5', borderRadius: 8, overflow: 'hidden' }}>
        {children}
      </div>
    </div>
  )
}

function Row({ label, sub, children, last }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 24px', borderBottom: last ? 'none' : '1px solid #F5F5F5' }}>
      <div>
        <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', fontWeight: 500, color: '#0A0A0A' }}>{label}</div>
        {sub && <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', color: '#A3A3A3', marginTop: 3 }}>{sub}</div>}
      </div>
      <div style={{ flexShrink: 0, marginLeft: 16 }}>
        {children}
      </div>
    </div>
  )
}

export default function AppSettings() {
  const [privacyMode, setPrivacyMode] = useState(true)
  const [emailAlerts, setEmailAlerts] = useState(true)
  const [limitWarnings, setLimitWarnings] = useState(true)
  const [ofacAlerts, setOfacAlerts] = useState(false)

  return (
    <div style={{ padding: '44px 48px', maxWidth: 680 }}>
      <div style={{ marginBottom: 36 }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 700, color: '#0A0A0A', margin: 0, letterSpacing: '-0.02em' }}>
          Settings
        </h1>
        <p style={{ fontFamily: 'var(--font-body)', color: '#737373', fontSize: '0.9rem', margin: '7px 0 0' }}>
          Account preferences and privacy controls
        </p>
      </div>

      <Section icon={User} title="Profile">
        <Row label="Name" sub="Legal name on KYC record">
          <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: '#737373' }}>J. Harrison</span>
        </Row>
        <Row label="Email" sub="Confirmation receipts sent here">
          <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: '#737373' }}>j.harrison@example.com</span>
        </Row>
        <Row label="KYC Verification" sub="Identity verified · attestation expires Dec 2026" last>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, background: '#0A0A0A', color: '#FFFFFF', borderRadius: 4, padding: '3px 10px', fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', letterSpacing: '0.06em' }}>
            <CheckCircle size={11} /> VERIFIED
          </span>
        </Row>
      </Section>

      <Section icon={Shield} title="Privacy">
        <Row label="HNW Privacy Mode" sub="ZK attestation — no PII transmitted to organizations. Technical guarantee, not a policy promise.">
          <Toggle on={privacyMode} onToggle={() => setPrivacyMode(p => !p)} />
        </Row>
        <Row label="Biometric KYC Provider" sub="Persona · 12-month rolling attestation">
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', background: '#F0F0F0', color: '#404040', padding: '2px 8px', borderRadius: 3 }}>ACTIVE</span>
            <ChevronRight size={14} color="#A3A3A3" />
          </div>
        </Row>
        <Row label="Cross-Organization Recognition" sub="Single KYC used across all S. Grant partner organizations" last>
          <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.8125rem', color: '#737373' }}>Enabled</span>
        </Row>
      </Section>

      <Section icon={Bell} title="Notifications">
        <Row label="Email Confirmations" sub="Receive a receipt for every contribution">
          <Toggle on={emailAlerts} onToggle={() => setEmailAlerts(p => !p)} />
        </Row>
        <Row label="FEC Limit Warnings" sub="Alert when you reach 80% of an annual PAC limit">
          <Toggle on={limitWarnings} onToggle={() => setLimitWarnings(p => !p)} />
        </Row>
        <Row label="OFAC Monitoring Alerts" sub="Notify if any organization's status changes" last>
          <Toggle on={ofacAlerts} onToggle={() => setOfacAlerts(p => !p)} />
        </Row>
      </Section>

      <Section icon={Fingerprint} title="Attestation Status">
        <Row label="Identity Verification" sub="Persona biometric KYC · completed Jan 12, 2025">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: '#0A0A0A', letterSpacing: '0.05em' }}>
            <CheckCircle size={11} /> CURRENT
          </span>
        </Row>
        <Row label="OFAC Screening" sub="ComplyAdvantage · continuous monitoring">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: '#0A0A0A', letterSpacing: '0.05em' }}>
            <CheckCircle size={11} /> CLEAR
          </span>
        </Row>
        <Row label="Attestation Renewal" sub="Next renewal due: Jan 12, 2026" last>
          <button style={{ fontFamily: 'var(--font-body)', fontSize: '0.8125rem', fontWeight: 500, color: '#0A0A0A', background: 'transparent', border: '1px solid #E5E5E5', borderRadius: 5, padding: '5px 12px', cursor: 'pointer' }}>
            Renew now
          </button>
        </Row>
      </Section>

      <Section icon={Download} title="Data & Exports">
        <Row label="Tax Summary (PDF)" sub="FEC-compliant · IRS Form 1040 compatible">
          <button
            style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'transparent', border: '1px solid #E5E5E5', borderRadius: 5, padding: '6px 14px', cursor: 'pointer', fontFamily: 'var(--font-body)', fontSize: '0.8125rem', color: '#0A0A0A', fontWeight: 500 }}
            onMouseEnter={e => { e.currentTarget.style.background = '#0A0A0A'; e.currentTarget.style.color = '#fff'; e.currentTarget.style.borderColor = '#0A0A0A' }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#0A0A0A'; e.currentTarget.style.borderColor = '#E5E5E5' }}
          >
            <Download size={13} /> Export PDF
          </button>
        </Row>
        <Row label="Contribution History (CSV)" sub="All transactions with cryptographic receipt hashes" last>
          <button
            style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'transparent', border: '1px solid #E5E5E5', borderRadius: 5, padding: '6px 14px', cursor: 'pointer', fontFamily: 'var(--font-body)', fontSize: '0.8125rem', color: '#0A0A0A', fontWeight: 500 }}
            onMouseEnter={e => { e.currentTarget.style.background = '#0A0A0A'; e.currentTarget.style.color = '#fff'; e.currentTarget.style.borderColor = '#0A0A0A' }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#0A0A0A'; e.currentTarget.style.borderColor = '#E5E5E5' }}
          >
            <Download size={13} /> Export CSV
          </button>
        </Row>
      </Section>
    </div>
  )
}
