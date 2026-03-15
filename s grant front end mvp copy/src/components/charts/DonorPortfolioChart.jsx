import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell
} from 'recharts'
import { donorPortfolioData } from '../../data/mockChartData'

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null
  return (
    <div style={{
      backgroundColor: 'var(--navy)',
      border: '1px solid var(--gold)',
      padding: '10px 14px',
      fontFamily: 'var(--font-body)',
    }}>
      <p style={{ color: 'var(--gold)', fontSize: '0.75rem', marginBottom: '4px' }}>{payload[0].payload.org}</p>
      <p style={{ color: 'var(--cream)', fontSize: '0.875rem' }}>
        ${payload[0].value.toLocaleString()}
      </p>
    </div>
  )
}

// Shorten org names for axis labels
const shortNames = {
  'Americans for Progress PAC': 'Americans for Progress',
  'National Opportunity Fund': 'Natl Opportunity Fund',
  'Civic Leadership 527': 'Civic Leadership 527',
  'Enterprise Policy Coalition': 'Enterprise Policy',
  'Infrastructure First PAC': 'Infrastructure First',
}

export default function DonorPortfolioChart() {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <BarChart
        layout="vertical"
        data={donorPortfolioData}
        margin={{ top: 0, right: 20, left: 10, bottom: 0 }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(184,150,62,0.1)" horizontal={false} />
        <XAxis
          type="number"
          tick={{ fill: 'rgba(247,245,240,0.5)', fontSize: 11, fontFamily: 'var(--font-mono)' }}
          axisLine={{ stroke: 'rgba(184,150,62,0.2)' }}
          tickLine={false}
          tickFormatter={v => `$${v.toLocaleString()}`}
        />
        <YAxis
          type="category"
          dataKey="org"
          width={140}
          tick={{ fill: 'rgba(247,245,240,0.7)', fontSize: 11, fontFamily: 'var(--font-body)' }}
          axisLine={false}
          tickLine={false}
          tickFormatter={v => shortNames[v] || v}
        />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(184,150,62,0.05)' }} />
        <Bar dataKey="amount" radius={[0, 1, 1, 0]} maxBarSize={24}>
          {donorPortfolioData.map((_, i) => (
            <Cell key={i} fill={i === 0 ? 'var(--gold)' : 'var(--navy-light)'} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}
