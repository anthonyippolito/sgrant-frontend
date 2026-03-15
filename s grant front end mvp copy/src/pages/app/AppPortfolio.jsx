import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts'

const orgs = [
  { name: 'Citizens Reform Foundation', short: 'Citizens Reform', type: '501(c)(4)', amount: 25000, limit: null, pct: 33 },
  { name: 'National Policy Alliance', short: 'National Policy', type: 'Super PAC', amount: 23000, limit: null, pct: 30 },
  { name: 'Americans for Progress', short: 'Americans for Progress', type: 'PAC', amount: 14500, limit: 5000, pct: 19 },
  { name: 'Leadership Action Committee', short: 'Leadership Action', type: 'PAC', amount: 13200, limit: 5000, pct: 17 },
]

const FILLS = ['#0A0A0A', '#404040', '#737373', '#A3A3A3']

export default function AppPortfolio() {
  const total = orgs.reduce((s, o) => s + o.amount, 0)

  return (
    <div style={{ padding: '44px 48px', maxWidth: 1060 }}>
      {/* Header */}
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 700, color: '#0A0A0A', margin: 0, letterSpacing: '-0.02em' }}>
          Portfolio
        </h1>
        <p style={{ fontFamily: 'var(--font-body)', color: '#737373', fontSize: '0.9rem', margin: '7px 0 0' }}>
          Giving breakdown by organization · 2025
        </p>
      </div>

      {/* Summary cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14, marginBottom: 28 }}>
        {[
          { label: 'Total Contributed', value: `$${total.toLocaleString()}` },
          { label: 'Organizations', value: `${orgs.length}` },
          { label: 'PAC Accounts Active', value: '2' },
        ].map(({ label, value }, i) => (
          <div key={i} style={{ background: '#FFFFFF', border: '1px solid #E5E5E5', borderRadius: 8, padding: '20px 22px' }}>
            <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.6875rem', color: '#A3A3A3', fontWeight: 600, letterSpacing: '0.07em', textTransform: 'uppercase', marginBottom: 10 }}>
              {label}
            </div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', fontWeight: 700, color: '#0A0A0A' }}>
              {value}
            </div>
          </div>
        ))}
      </div>

      {/* Bar chart */}
      <div style={{ background: '#FFFFFF', border: '1px solid #E5E5E5', borderRadius: 8, padding: '28px', marginBottom: 24 }}>
        <h2 style={{ fontFamily: 'var(--font-body)', fontSize: '0.9375rem', fontWeight: 600, color: '#0A0A0A', margin: '0 0 24px' }}>
          Giving by Organization
        </h2>
        <ResponsiveContainer width="100%" height={210}>
          <BarChart data={orgs.map((o, i) => ({ name: o.short, amount: o.amount, fill: FILLS[i] }))} layout="vertical" margin={{ top: 0, right: 50, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="" horizontal={false} stroke="#F5F5F5" />
            <XAxis type="number" tickFormatter={v => `$${(v / 1000).toFixed(0)}k`} tick={{ fontFamily: 'var(--font-mono)', fontSize: 11, fill: '#A3A3A3' }} axisLine={false} tickLine={false} />
            <YAxis type="category" dataKey="name" tick={{ fontFamily: 'var(--font-body)', fontSize: 12, fill: '#404040' }} axisLine={false} tickLine={false} width={160} />
            <Tooltip
              formatter={v => [`$${v.toLocaleString()}`, 'Contributed']}
              contentStyle={{ fontFamily: 'var(--font-body)', fontSize: '0.8125rem', border: '1px solid #E5E5E5', borderRadius: 6 }}
            />
            <Bar dataKey="amount" radius={[0, 4, 4, 0]}>
              {orgs.map((_, i) => <Cell key={i} fill={FILLS[i]} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Breakdown table */}
      <div style={{ background: '#FFFFFF', border: '1px solid #E5E5E5', borderRadius: 8, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #F0F0F0', background: '#FAFAFA' }}>
              {['Organization', 'Type', 'Total Given', 'Portfolio %', 'FEC Limit', 'Status'].map(h => (
                <th key={h} style={{ padding: '12px 24px', textAlign: 'left', fontFamily: 'var(--font-body)', fontSize: '0.6875rem', fontWeight: 600, color: '#A3A3A3', letterSpacing: '0.07em', textTransform: 'uppercase' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {orgs.map((org, i) => (
              <tr key={i} style={{ borderBottom: i < orgs.length - 1 ? '1px solid #F9F9F9' : 'none' }}>
                <td style={{ padding: '16px 24px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: FILLS[i], flexShrink: 0 }} />
                    <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: '#0A0A0A', fontWeight: 500 }}>{org.name}</span>
                  </div>
                </td>
                <td style={{ padding: '16px 24px' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: '#737373', background: '#F5F5F5', padding: '2px 8px', borderRadius: 3 }}>{org.type}</span>
                </td>
                <td style={{ padding: '16px 24px', fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: '#0A0A0A', fontWeight: 600 }}>
                  ${org.amount.toLocaleString()}
                </td>
                <td style={{ padding: '16px 24px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ width: 64, height: 4, background: '#F0F0F0', borderRadius: 2 }}>
                      <div style={{ width: `${org.pct}%`, height: '100%', background: '#0A0A0A', borderRadius: 2 }} />
                    </div>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#737373' }}>{org.pct}%</span>
                  </div>
                </td>
                <td style={{ padding: '16px 24px', fontFamily: 'var(--font-mono)', fontSize: '0.8125rem', color: '#737373' }}>
                  {org.limit ? `$${org.limit.toLocaleString()}` : '—'}
                </td>
                <td style={{ padding: '16px 24px' }}>
                  {org.limit ? (
                    org.amount >= org.limit
                      ? <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', background: '#0A0A0A', color: '#FFF', padding: '2px 8px', borderRadius: 3 }}>AT LIMIT</span>
                      : <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', background: '#F0F0F0', color: '#404040', padding: '2px 8px', borderRadius: 3 }}>ACTIVE</span>
                  ) : (
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: '#A3A3A3' }}>NO LIMIT</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
