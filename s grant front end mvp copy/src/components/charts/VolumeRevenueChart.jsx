import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  Legend, ReferenceLine, ResponsiveContainer
} from 'recharts'
import { unicornMathData } from '../../data/mockChartData'

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div style={{
      backgroundColor: 'var(--navy)',
      border: '1px solid var(--gold)',
      padding: '12px 16px',
      fontFamily: 'var(--font-body)',
    }}>
      <p style={{ color: 'var(--gold)', fontSize: '0.75rem', marginBottom: '6px' }}>{label} Annual Volume</p>
      {payload.map(p => (
        <p key={p.name} style={{ color: 'var(--cream)', fontSize: '0.8125rem', margin: '2px 0' }}>
          {p.name}: ${p.value}M
        </p>
      ))}
    </div>
  )
}

export default function VolumeRevenueChart() {
  return (
    <ResponsiveContainer width="100%" height={320}>
      <BarChart data={unicornMathData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(184,150,62,0.15)" vertical={false} />
        <XAxis
          dataKey="volume"
          tick={{ fill: 'rgba(247,245,240,0.6)', fontSize: 11, fontFamily: 'var(--font-mono)' }}
          axisLine={{ stroke: 'rgba(184,150,62,0.3)' }}
          tickLine={false}
        />
        <YAxis
          tick={{ fill: 'rgba(247,245,240,0.6)', fontSize: 11, fontFamily: 'var(--font-mono)' }}
          axisLine={false}
          tickLine={false}
          tickFormatter={v => `$${v}M`}
        />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(184,150,62,0.05)' }} />
        <Legend
          wrapperStyle={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', color: 'rgba(247,245,240,0.7)', paddingTop: '12px' }}
        />
        <ReferenceLine
          y={50}
          stroke="var(--gold)"
          strokeDasharray="4 2"
          label={{ value: '$50M · $1B Valuation', fill: 'var(--gold)', fontSize: 10, fontFamily: 'var(--font-mono)', position: 'insideTopRight' }}
        />
        <Bar dataKey="revenue" name="Revenue at 2.5%" fill="var(--gold)" radius={[1, 1, 0, 0]} maxBarSize={32} />
        <Bar dataKey="valuation" name="Implied Valuation at 20x" fill="var(--navy-light)" radius={[1, 1, 0, 0]} maxBarSize={32} />
      </BarChart>
    </ResponsiveContainer>
  )
}
