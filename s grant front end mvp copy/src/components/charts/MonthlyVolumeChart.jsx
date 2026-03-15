import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts'
import { monthlyVolumeData } from '../../data/mockChartData'

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div style={{
      backgroundColor: 'var(--navy)',
      border: '1px solid var(--gold)',
      padding: '10px 14px',
      fontFamily: 'var(--font-body)',
    }}>
      <p style={{ color: 'var(--gold)', fontSize: '0.75rem', marginBottom: '4px' }}>{label}</p>
      <p style={{ color: 'var(--cream)', fontSize: '0.875rem' }}>
        ${(payload[0].value / 1000000).toFixed(1)}M
      </p>
    </div>
  )
}

export default function MonthlyVolumeChart() {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <LineChart data={monthlyVolumeData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(184,150,62,0.1)" vertical={false} />
        <XAxis
          dataKey="month"
          tick={{ fill: 'rgba(247,245,240,0.5)', fontSize: 11, fontFamily: 'var(--font-mono)' }}
          axisLine={{ stroke: 'rgba(184,150,62,0.2)' }}
          tickLine={false}
        />
        <YAxis
          tick={{ fill: 'rgba(247,245,240,0.5)', fontSize: 11, fontFamily: 'var(--font-mono)' }}
          axisLine={false}
          tickLine={false}
          tickFormatter={v => `$${(v / 1000000).toFixed(1)}M`}
        />
        <Tooltip content={<CustomTooltip />} />
        <Line
          type="monotone"
          dataKey="volume"
          stroke="var(--gold)"
          strokeWidth={2}
          dot={{ fill: 'var(--gold)', r: 3, strokeWidth: 0 }}
          activeDot={{ r: 5, fill: 'var(--gold-light)' }}
        />
      </LineChart>
    </ResponsiveContainer>
  )
}
