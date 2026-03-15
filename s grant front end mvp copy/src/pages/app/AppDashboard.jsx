import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { TrendingUp, Users, Shield, FileText, ArrowUpRight, Download } from 'lucide-react'

const monthlyData = [
  { month: 'Jan', amount: 2000 },
  { month: 'Feb', amount: 5000 },
  { month: 'Mar', amount: 8500 },
  { month: 'Apr', amount: 3000 },
  { month: 'May', amount: 10000 },
  { month: 'Jun', amount: 2500 },
  { month: 'Jul', amount: 7500 },
  { month: 'Aug', amount: 4000 },
  { month: 'Sep', amount: 12000 },
  { month: 'Oct', amount: 8500 },
  { month: 'Nov', amount: 6500 },
  { month: 'Dec', amount: 6000 },
]

const recent = [
  { date: 'Dec 15', org: 'Leadership Action Committee', type: 'PAC', amount: 2500, hash: '0x7f3a...b291' },
  { date: 'Dec 10', org: 'Americans for Progress', type: 'PAC', amount: 1200, hash: '0x4d2e...c847' },
  { date: 'Nov 28', org: 'National Policy Alliance', type: 'Super PAC', amount: 10000, hash: '0x9b1f...a653' },
  { date: 'Nov 15', org: 'Citizens Reform Foundation', type: '501(c)(4)', amount: 5000, hash: '0x2c8a...d412' },
  { date: 'Nov 01', org: 'Leadership Action Committee', type: 'PAC', amount: 3500, hash: '0xe6f7...9283' },
]

const stats = [
  { label: 'Total Given YTD', value: '$75,700', sub: 'Across all organizations', icon: TrendingUp, accent: true },
  { label: 'Organizations', value: '4', sub: 'Active giving relationships', icon: Users },
  { label: 'Limits Remaining', value: '$5,500', sub: 'Across all PAC accounts', icon: Shield },
  { label: 'Receipts Issued', value: '23', sub: 'Cryptographic receipts', icon: FileText },
]

export default function AppDashboard() {
  const now = new Date()
  const hour = now.getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'

  return (
    <div style={{ padding: '44px 48px', maxWidth: 1060 }}>
      {/* Header */}
      <div style={{ marginBottom: 36, display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 700, color: '#0A0A0A', margin: 0, letterSpacing: '-0.02em' }}>
            {greeting}, J. Harrison
          </h1>
          <p style={{ fontFamily: 'var(--font-body)', color: '#737373', fontSize: '0.9rem', margin: '7px 0 0' }}>
            {now.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>
        <button
          style={{ display: 'flex', alignItems: 'center', gap: 7, background: '#0A0A0A', color: '#FFFFFF', border: 'none', padding: '10px 18px', borderRadius: 6, cursor: 'pointer', fontSize: '0.8125rem', fontFamily: 'var(--font-body)', fontWeight: 500 }}
          onMouseEnter={e => e.currentTarget.style.background = '#262626'}
          onMouseLeave={e => e.currentTarget.style.background = '#0A0A0A'}
        >
          <Download size={14} />
          Tax Summary 2025
        </button>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 28 }}>
        {stats.map(({ label, value, sub, icon: Icon, accent }, i) => (
          <div key={i} style={{
            background: accent ? '#0A0A0A' : '#FFFFFF',
            border: accent ? 'none' : '1px solid #E5E5E5',
            borderRadius: 8,
            padding: '22px 20px',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
              <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.6875rem', color: accent ? 'rgba(255,255,255,0.5)' : '#A3A3A3', fontWeight: 600, letterSpacing: '0.07em', textTransform: 'uppercase' }}>
                {label}
              </span>
              <Icon size={14} color={accent ? 'rgba(255,255,255,0.4)' : '#D4D4D4'} />
            </div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.875rem', fontWeight: 700, color: accent ? '#FFFFFF' : '#0A0A0A', lineHeight: 1 }}>
              {value}
            </div>
            <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', color: accent ? 'rgba(255,255,255,0.4)' : '#A3A3A3', marginTop: 7 }}>
              {sub}
            </div>
          </div>
        ))}
      </div>

      {/* Chart */}
      <div style={{ background: '#FFFFFF', border: '1px solid #E5E5E5', borderRadius: 8, padding: '28px 28px 20px', marginBottom: 24 }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 24 }}>
          <div>
            <h2 style={{ fontFamily: 'var(--font-body)', fontSize: '0.9375rem', fontWeight: 600, color: '#0A0A0A', margin: 0 }}>
              Giving History
            </h2>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.8125rem', color: '#737373', margin: '4px 0 0' }}>
              Monthly contributions · 2025
            </p>
          </div>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#737373', background: '#F5F5F5', padding: '4px 10px', borderRadius: 4, border: '1px solid #E5E5E5' }}>
            $75,700 TOTAL
          </span>
        </div>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={monthlyData} margin={{ top: 5, right: 5, left: 0, bottom: 5 }}>
            <CartesianGrid stroke="#F5F5F5" vertical={false} />
            <XAxis dataKey="month" tick={{ fontFamily: 'var(--font-mono)', fontSize: 11, fill: '#A3A3A3' }} axisLine={false} tickLine={false} />
            <YAxis tickFormatter={v => `$${(v / 1000).toFixed(0)}k`} tick={{ fontFamily: 'var(--font-mono)', fontSize: 11, fill: '#A3A3A3' }} axisLine={false} tickLine={false} width={42} />
            <Tooltip
              formatter={v => [`$${v.toLocaleString()}`, 'Contributed']}
              contentStyle={{ fontFamily: 'var(--font-body)', fontSize: '0.8125rem', border: '1px solid #E5E5E5', borderRadius: 6, background: '#fff', boxShadow: '0 4px 16px rgba(0,0,0,0.08)' }}
              cursor={{ stroke: '#E5E5E5', strokeWidth: 1 }}
            />
            <Line type="monotone" dataKey="amount" stroke="#0A0A0A" strokeWidth={2} dot={{ r: 3, fill: '#0A0A0A', strokeWidth: 0 }} activeDot={{ r: 5, fill: '#0A0A0A' }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Recent activity */}
      <div style={{ background: '#FFFFFF', border: '1px solid #E5E5E5', borderRadius: 8, overflow: 'hidden' }}>
        <div style={{ padding: '18px 24px', borderBottom: '1px solid #F0F0F0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <h2 style={{ fontFamily: 'var(--font-body)', fontSize: '0.9375rem', fontWeight: 600, color: '#0A0A0A', margin: 0 }}>
            Recent Activity
          </h2>
          <a href="/app/history" style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: '0.8125rem', color: '#737373', textDecoration: 'none', fontFamily: 'var(--font-body)' }}>
            View all <ArrowUpRight size={13} />
          </a>
        </div>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #F5F5F5' }}>
              {['Date', 'Organization', 'Type', 'Amount', 'Status', 'Receipt'].map(h => (
                <th key={h} style={{ padding: '10px 24px', textAlign: 'left', fontFamily: 'var(--font-body)', fontSize: '0.6875rem', fontWeight: 600, color: '#A3A3A3', letterSpacing: '0.07em', textTransform: 'uppercase' }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {recent.map((tx, i) => (
              <tr key={i} style={{ borderBottom: i < recent.length - 1 ? '1px solid #F9F9F9' : 'none' }}>
                <td style={{ padding: '14px 24px', fontFamily: 'var(--font-mono)', fontSize: '0.8125rem', color: '#737373', whiteSpace: 'nowrap' }}>{tx.date}</td>
                <td style={{ padding: '14px 24px', fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: '#0A0A0A', fontWeight: 500 }}>{tx.org}</td>
                <td style={{ padding: '14px 24px' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: '#737373', background: '#F5F5F5', padding: '2px 8px', borderRadius: 3 }}>
                    {tx.type}
                  </span>
                </td>
                <td style={{ padding: '14px 24px', fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: '#0A0A0A', fontWeight: 600 }}>
                  ${tx.amount.toLocaleString()}
                </td>
                <td style={{ padding: '14px 24px' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, background: '#0A0A0A', color: '#FFFFFF', borderRadius: 3, padding: '2px 8px', fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', letterSpacing: '0.05em' }}>
                    ✓ CONFIRMED
                  </span>
                </td>
                <td style={{ padding: '14px 24px', fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#A3A3A3' }}>{tx.hash}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
