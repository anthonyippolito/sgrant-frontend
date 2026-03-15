import { useState } from 'react'
import { Download, Search } from 'lucide-react'

const ALL_TX = [
  { date: '2025-12-15', org: 'Leadership Action Committee', type: 'PAC', amount: 2500, hash: '0x7f3a4b2c9d1e8f5a3b7c2d9e1f4a8b3c7d2e9f1a' },
  { date: '2025-12-10', org: 'Americans for Progress', type: 'PAC', amount: 1200, hash: '0x4d2e7a9b1c5f8e3d6a4b7c2f9e1d8a5b3c7f2e9d' },
  { date: '2025-11-28', org: 'National Policy Alliance', type: 'Super PAC', amount: 10000, hash: '0x9b1f4a8c3d7e2f5b9a1c4d8e3f7b2a5c9d1e4f8b' },
  { date: '2025-11-15', org: 'Citizens Reform Foundation', type: '501(c)(4)', amount: 5000, hash: '0x2c8a5f1d9e4b7c3a8f2d5e9b1c4a7f3d8e2b5c9a' },
  { date: '2025-11-01', org: 'Leadership Action Committee', type: 'PAC', amount: 3500, hash: '0xe6f79a2d5b8c1f4a7e3d9b2c5f8a1d4e7b3c6f9a' },
  { date: '2025-10-22', org: 'National Policy Alliance', type: 'Super PAC', amount: 8500, hash: '0x3a7c9f2e5d8b1a4c7f3e6d9b2a5c8f1e4d7a3c6b' },
  { date: '2025-10-05', org: 'Citizens Reform Foundation', type: '501(c)(4)', amount: 4500, hash: '0xb1e4a7d2f5c8e3b6a9d1c4f7e2b5a8d3c6f9b2e5' },
  { date: '2025-09-18', org: 'Americans for Progress', type: 'PAC', amount: 2500, hash: '0x5f2d9a4c7e1b8f3d6a9c2e5b8f1d4a7c3e6f9b2d' },
  { date: '2025-09-03', org: 'National Policy Alliance', type: 'Super PAC', amount: 12000, hash: '0xd8a3f6c1e4b7d2a5f8c3e6b9d1a4c7f2e5b8d3a6' },
  { date: '2025-08-12', org: 'Citizens Reform Foundation', type: '501(c)(4)', amount: 4000, hash: '0x7c2e5a8f1d4b7c3e6a9d2c5f8e1b4a7d3c6f9e2b' },
  { date: '2025-08-01', org: 'Leadership Action Committee', type: 'PAC', amount: 3200, hash: '0x1a5d8b3f6c9e2a7d4f1b8e5c2a9f6d3b7e4c1a8d' },
  { date: '2025-07-14', org: 'National Policy Alliance', type: 'Super PAC', amount: 7500, hash: '0x8e3b6a9d2f5c8e1b4a7d3c6f9e2b5a8d1c4f7e3b' },
]

export default function AppHistory() {
  const [search, setSearch] = useState('')

  const filtered = ALL_TX.filter(tx =>
    tx.org.toLowerCase().includes(search.toLowerCase()) ||
    tx.type.toLowerCase().includes(search.toLowerCase())
  )
  const total = filtered.reduce((s, tx) => s + tx.amount, 0)

  return (
    <div style={{ padding: '44px 48px', maxWidth: 1060 }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 32 }}>
        <div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 700, color: '#0A0A0A', margin: 0, letterSpacing: '-0.02em' }}>
            Contribution History
          </h1>
          <p style={{ fontFamily: 'var(--font-body)', color: '#737373', fontSize: '0.9rem', margin: '7px 0 0' }}>
            All contributions with cryptographic receipt hashes
          </p>
        </div>
        <button
          style={{ display: 'flex', alignItems: 'center', gap: 7, background: 'transparent', color: '#0A0A0A', border: '1px solid #D4D4D4', padding: '9px 16px', borderRadius: 6, cursor: 'pointer', fontSize: '0.8125rem', fontFamily: 'var(--font-body)', fontWeight: 500 }}
          onMouseEnter={e => { e.currentTarget.style.background = '#0A0A0A'; e.currentTarget.style.color = '#FFFFFF'; e.currentTarget.style.borderColor = '#0A0A0A' }}
          onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#0A0A0A'; e.currentTarget.style.borderColor = '#D4D4D4' }}
        >
          <Download size={14} />
          Export CSV
        </button>
      </div>

      {/* Search */}
      <div style={{ position: 'relative', marginBottom: 16 }}>
        <Search size={14} style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)', color: '#A3A3A3', pointerEvents: 'none' }} />
        <input
          type="text"
          placeholder="Search by organization or type..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ width: '100%', padding: '10px 14px 10px 36px', border: '1px solid #E5E5E5', borderRadius: 6, fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: '#0A0A0A', background: '#FFFFFF', outline: 'none', boxSizing: 'border-box' }}
          onFocus={e => e.currentTarget.style.borderColor = '#A3A3A3'}
          onBlur={e => e.currentTarget.style.borderColor = '#E5E5E5'}
        />
      </div>

      {/* Summary row */}
      <div style={{ display: 'flex', gap: 20, marginBottom: 18 }}>
        <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.8125rem', color: '#737373' }}>
          <strong style={{ color: '#0A0A0A' }}>{filtered.length}</strong> transactions
        </span>
        <span style={{ color: '#D4D4D4' }}>·</span>
        <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.8125rem', color: '#737373' }}>
          <strong style={{ color: '#0A0A0A' }}>${total.toLocaleString()}</strong> total
        </span>
      </div>

      {/* Table */}
      <div style={{ background: '#FFFFFF', border: '1px solid #E5E5E5', borderRadius: 8, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #F0F0F0', background: '#FAFAFA' }}>
              {['Date', 'Organization', 'Type', 'Amount', 'Attestation', 'Receipt Hash'].map(h => (
                <th key={h} style={{ padding: '11px 22px', textAlign: 'left', fontFamily: 'var(--font-body)', fontSize: '0.6875rem', fontWeight: 600, color: '#A3A3A3', letterSpacing: '0.07em', textTransform: 'uppercase' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={6} style={{ padding: '40px 24px', textAlign: 'center', fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: '#A3A3A3' }}>
                  No transactions match your search.
                </td>
              </tr>
            ) : filtered.map((tx, i) => (
              <tr key={i} style={{ borderBottom: i < filtered.length - 1 ? '1px solid #F9F9F9' : 'none' }}>
                <td style={{ padding: '14px 22px', fontFamily: 'var(--font-mono)', fontSize: '0.8125rem', color: '#737373', whiteSpace: 'nowrap' }}>
                  {new Date(tx.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </td>
                <td style={{ padding: '14px 22px', fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: '#0A0A0A', fontWeight: 500 }}>{tx.org}</td>
                <td style={{ padding: '14px 22px' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: '#737373', background: '#F5F5F5', padding: '2px 8px', borderRadius: 3 }}>{tx.type}</span>
                </td>
                <td style={{ padding: '14px 22px', fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: '#0A0A0A', fontWeight: 600, whiteSpace: 'nowrap' }}>
                  ${tx.amount.toLocaleString()}
                </td>
                <td style={{ padding: '14px 22px' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, background: '#0A0A0A', color: '#FFFFFF', borderRadius: 3, padding: '2px 9px', fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', letterSpacing: '0.05em' }}>
                    ✓ CONFIRMED
                  </span>
                </td>
                <td style={{ padding: '14px 22px', fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#A3A3A3' }}>
                  <span title={tx.hash}>{tx.hash.slice(0, 20)}...</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
