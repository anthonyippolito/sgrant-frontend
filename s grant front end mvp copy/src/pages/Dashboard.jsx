import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { AlertCircle, X } from 'lucide-react'
import SectionLabel from '../components/ui/SectionLabel'
import Badge from '../components/ui/Badge'
import MonthlyVolumeChart from '../components/charts/MonthlyVolumeChart'
import DonorPortfolioChart from '../components/charts/DonorPortfolioChart'
import { mockDonations, mockContributionHistory } from '../data/mockDonations'

function Toast({ message, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 16 }}
      style={{ position: 'fixed', bottom: '24px', left: '50%', transform: 'translateX(-50%)', display: 'flex', alignItems: 'center', gap: '12px', padding: '14px 20px', backgroundColor: 'var(--navy-mid)', border: '1px solid rgba(212,160,23,0.4)', color: 'var(--cream)', fontFamily: 'var(--font-body)', fontSize: '0.8125rem', minWidth: '340px', zIndex: 50 }}
    >
      <AlertCircle size={15} style={{ color: 'var(--gold)', flexShrink: 0 }} />
      <span>{message}</span>
      <button onClick={onClose} style={{ marginLeft: 'auto', color: 'rgba(248,246,242,0.5)', background: 'none', border: 'none', cursor: 'pointer' }} aria-label="Dismiss">
        <X size={14} />
      </button>
    </motion.div>
  )
}

function StatCard({ label, value, sub, accent }) {
  return (
    <div style={{ padding: '24px 24px', backgroundColor: 'var(--navy-mid)', borderTop: `2px solid ${accent || 'rgba(212,160,23,0.3)'}` }}>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: 'rgba(248,246,242,0.45)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '8px' }}>{label}</div>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.625rem', fontWeight: 600, color: accent === 'var(--green)' ? 'var(--green)' : 'var(--gold)', lineHeight: 1.15 }}>{value}</div>
      {sub && <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', color: 'rgba(248,246,242,0.4)', marginTop: '4px' }}>{sub}</div>}
    </div>
  )
}

function OrgView({ onAction }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.25 }}>
      {/* Stats row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1px', backgroundColor: 'rgba(212,160,23,0.12)', marginBottom: '1px' }}>
        <StatCard label="Total Processed YTD" value="$22.5M" sub="+18% vs. prior cycle" />
        <StatCard label="Active Donors" value="1,847" sub="234 attested this month" />
        <StatCard label="Next FEC Filing" value="Apr 15" sub="Q1 2026 Report" />
        <StatCard label="Compliance Status" value="Compliant" sub="All systems nominal" accent="var(--green)" />
      </div>

      {/* Chart */}
      <div style={{ padding: '28px 28px', backgroundColor: 'var(--navy-mid)', marginBottom: '1px' }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: 'var(--gold)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '20px' }}>Monthly Donation Volume — Last 12 Months</div>
        <MonthlyVolumeChart />
      </div>

      {/* Recent contributions table */}
      <div style={{ marginBottom: '1px' }}>
        <div style={{ padding: '16px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', backgroundColor: 'var(--navy-mid)', borderBottom: '1px solid rgba(212,160,23,0.12)' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: 'var(--gold)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>Recent Contributions</div>
          <Badge>All Verified</Badge>
        </div>
        <div className="overflow-x-auto scrollbar-thin">
          <table style={{ width: '100%', minWidth: '600px', borderCollapse: 'collapse', fontFamily: 'var(--font-body)' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(212,160,23,0.12)', backgroundColor: 'var(--navy-mid)' }}>
                {['Donor', 'Amount', 'Date', 'Attestation', 'Limit Remaining'].map(h => (
                  <th key={h} style={{ textAlign: 'left', padding: '10px 16px', fontSize: '0.6875rem', fontWeight: 500, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(248,246,242,0.35)' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {mockDonations.map(row => (
                <tr key={row.id} style={{ borderBottom: '1px solid rgba(248,246,242,0.05)', backgroundColor: 'var(--navy)' }}>
                  <td style={{ padding: '12px 16px', fontSize: '0.875rem', color: 'var(--cream)' }}>{row.donor}</td>
                  <td style={{ padding: '12px 16px', fontSize: '0.875rem', color: 'var(--gold)', fontFamily: 'var(--font-mono)', fontWeight: 500 }}>${row.amount.toLocaleString()}</td>
                  <td style={{ padding: '12px 16px', fontSize: '0.875rem', color: 'rgba(248,246,242,0.5)' }}>{row.date}</td>
                  <td style={{ padding: '12px 16px' }}><Badge>{row.attestation}</Badge></td>
                  <td style={{ padding: '12px 16px', fontSize: '0.875rem', color: row.limitRemaining === 0 ? 'var(--red-muted)' : 'var(--green)', fontFamily: 'var(--font-mono)' }}>
                    ${row.limitRemaining.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick Actions */}
      <div style={{ padding: '24px 0' }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: 'rgba(248,246,242,0.35)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '14px' }}>Quick Actions</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
          {['Generate FEC Report', 'View 48-Hour Trigger Log', 'Export Compliance Audit'].map(label => (
            <button key={label} onClick={onAction}
              style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase', padding: '9px 20px', border: '1px solid rgba(212,160,23,0.35)', color: 'var(--gold)', backgroundColor: 'transparent', cursor: 'pointer', transition: 'all 0.15s' }}
              onMouseEnter={e => { e.currentTarget.style.backgroundColor = 'rgba(212,160,23,0.08)' }}
              onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'transparent' }}>
              {label}
            </button>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

function DonorView({ privacyMode, setPrivacyMode }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.25 }}>
      {/* Stats row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1px', backgroundColor: 'rgba(212,160,23,0.12)', marginBottom: '1px' }}>
        <StatCard label="Total Given YTD" value="$14,000" sub="Across 5 organizations" />
        <StatCard label="Organizations" value="5" sub="All S. Grant-enabled" />
        <StatCard label="Limits Remaining" value="$11,000" sub="Combined PAC capacity" />
      </div>

      {/* Privacy Mode Toggle */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '18px 24px', backgroundColor: 'var(--navy-mid)', marginBottom: '1px', borderLeft: `2px solid ${privacyMode ? 'var(--gold)' : 'transparent'}`, transition: 'border-color 0.2s' }}>
        <div>
          <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', fontWeight: 600, color: 'var(--cream)', marginBottom: '2px' }}>Privacy Mode</div>
          <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', color: 'rgba(248,246,242,0.45)' }}>
            {privacyMode ? 'HNW Privacy Mode — PII excluded from all organization ledgers' : 'Standard — organization receives FEC-required donor data'}
          </div>
        </div>
        <button
          onClick={() => setPrivacyMode(m => !m)}
          style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '8px 16px', border: `1px solid ${privacyMode ? 'var(--gold)' : 'rgba(248,246,242,0.15)'}`, color: privacyMode ? 'var(--gold)' : 'rgba(248,246,242,0.45)', fontFamily: 'var(--font-body)', fontSize: '0.75rem', fontWeight: 500, backgroundColor: 'transparent', cursor: 'pointer', transition: 'all 0.2s' }}
          aria-pressed={privacyMode}
          aria-label="Toggle HNW Privacy Mode">
          {privacyMode ? 'HNW Privacy Mode' : 'Standard'}
          <span style={{ width: '36px', height: '18px', display: 'flex', alignItems: 'center', position: 'relative', backgroundColor: privacyMode ? 'var(--gold)' : 'rgba(248,246,242,0.12)', borderRadius: '9px', transition: 'background-color 0.2s', flexShrink: 0 }}>
            <span style={{ position: 'absolute', width: '14px', height: '14px', backgroundColor: 'var(--navy)', borderRadius: '50%', left: privacyMode ? '20px' : '2px', transition: 'left 0.2s' }} />
          </span>
        </button>
      </div>

      {/* Portfolio chart */}
      <div style={{ padding: '28px 28px', backgroundColor: 'var(--navy-mid)', marginBottom: '1px' }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: 'var(--gold)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '20px' }}>Giving by Organization — YTD</div>
        <DonorPortfolioChart />
      </div>

      {/* Contribution history */}
      <div>
        <div style={{ padding: '16px 24px', backgroundColor: 'var(--navy-mid)', borderBottom: '1px solid rgba(212,160,23,0.12)' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: 'var(--gold)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>Contribution History</div>
        </div>
        <div className="overflow-x-auto scrollbar-thin">
          <table style={{ width: '100%', minWidth: '600px', borderCollapse: 'collapse', fontFamily: 'var(--font-body)' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(212,160,23,0.12)', backgroundColor: 'var(--navy-mid)' }}>
                {['Organization', 'Amount', 'Date', 'Receipt', 'Cryptographic Hash'].map(h => (
                  <th key={h} style={{ textAlign: 'left', padding: '10px 16px', fontSize: '0.6875rem', fontWeight: 500, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(248,246,242,0.35)' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {mockContributionHistory.map(row => (
                <tr key={row.id} style={{ borderBottom: '1px solid rgba(248,246,242,0.05)', backgroundColor: 'var(--navy)' }}>
                  <td style={{ padding: '12px 16px', fontSize: '0.875rem', color: 'var(--cream)' }}>{row.org}</td>
                  <td style={{ padding: '12px 16px', fontSize: '0.875rem', color: 'var(--gold)', fontFamily: 'var(--font-mono)', fontWeight: 500 }}>${row.amount.toLocaleString()}</td>
                  <td style={{ padding: '12px 16px', fontSize: '0.875rem', color: 'rgba(248,246,242,0.5)' }}>{row.date}</td>
                  <td style={{ padding: '12px 16px', fontSize: '0.75rem', color: 'rgba(248,246,242,0.4)', fontFamily: 'var(--font-mono)' }}>{row.receipt}</td>
                  <td style={{ padding: '12px 16px', fontSize: '0.75rem', color: 'var(--gold)', fontFamily: 'var(--font-mono)' }}>{row.hash}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  )
}

export default function Dashboard() {
  const [view, setView] = useState('org')
  const [toast, setToast] = useState(false)
  const [privacyMode, setPrivacyMode] = useState(false)

  const showToast = () => {
    setToast(true)
    setTimeout(() => setToast(false), 4000)
  }

  return (
    <section style={{ minHeight: '100vh', paddingTop: '48px', paddingBottom: '64px', backgroundColor: 'var(--navy)' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 32px' }}>
        {/* Header */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '32px' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '24px', flexWrap: 'wrap' }}>
            <div>
              <SectionLabel light>Demo Dashboard</SectionLabel>
              <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.625rem', fontWeight: 600, color: 'var(--cream)', lineHeight: 1.2 }}>
                {view === 'org' ? 'Americans for Progress PAC' : 'Donor Portfolio — J. Harrison'}
              </h1>
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: 'rgba(248,246,242,0.3)', marginTop: '6px', letterSpacing: '0.06em' }}>
                Demo mode — mock data only · Canton ledger not connected
              </p>
            </div>

            {/* Tab switcher */}
            <div style={{ display: 'flex', border: '1px solid rgba(212,160,23,0.25)' }}>
              {[
                { id: 'org', label: 'PAC Treasurer' },
                { id: 'donor', label: 'HNW Donor' },
              ].map(tab => (
                <button key={tab.id} onClick={() => setView(tab.id)}
                  style={{ padding: '9px 20px', fontSize: '0.75rem', fontWeight: 500, fontFamily: 'var(--font-body)', letterSpacing: '0.06em', textTransform: 'uppercase', backgroundColor: view === tab.id ? 'var(--gold)' : 'transparent', color: view === tab.id ? 'var(--white)' : 'rgba(248,246,242,0.5)', cursor: 'pointer', border: 'none', transition: 'all 0.15s' }}
                  aria-pressed={view === tab.id}>
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* View content */}
        <AnimatePresence mode="wait">
          {view === 'org' ? (
            <OrgView key="org" onAction={showToast} />
          ) : (
            <DonorView key="donor" privacyMode={privacyMode} setPrivacyMode={setPrivacyMode} />
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {toast && <Toast message="Demo mode — connect to Canton ledger to enable" onClose={() => setToast(false)} />}
      </AnimatePresence>
    </section>
  )
}
