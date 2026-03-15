import { Check, X } from 'lucide-react'
import { motion } from 'framer-motion'

function CellValue({ value, dark }) {
  if (value === true) return (
    <span className="inline-flex items-center justify-center" style={{ color: '#1A6B3C' }}>
      <Check size={15} strokeWidth={2.5} />
    </span>
  )
  if (value === false) return (
    <span className="inline-flex items-center justify-center" style={{ color: 'rgba(139,46,46,0.7)' }}>
      <X size={15} strokeWidth={2} />
    </span>
  )
  return (
    <span style={{
      fontFamily: 'var(--font-mono)',
      fontSize: '0.8rem',
      color: dark ? 'rgba(248,246,242,0.55)' : 'var(--slate)',
    }}>
      {value}
    </span>
  )
}

export default function ComparisonTable({ rows, columns, highlightCol, dark = true }) {
  const headerBg = dark ? 'var(--navy)' : 'var(--cream)'
  const stickyBg = dark ? 'var(--navy-mid)' : 'var(--white)'
  const capabilityColor = dark ? 'rgba(248,246,242,0.35)' : 'var(--slate)'
  const rowBorderColor = dark ? 'rgba(248,246,242,0.06)' : 'var(--border)'
  const labelColor = dark ? 'rgba(248,246,242,0.75)' : 'var(--charcoal)'

  return (
    <div className="overflow-x-auto scrollbar-thin">
      <table className="w-full min-w-[640px]" style={{ borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th className="text-left px-5 py-4 text-xs font-medium uppercase tracking-widest"
              style={{ fontFamily: 'var(--font-body)', color: capabilityColor, backgroundColor: headerBg, minWidth: '220px', position: 'sticky', left: 0 }}>
              Capability
            </th>
            {columns.map((col, i) => (
              <th key={col} className="px-5 py-4 text-center text-xs font-medium uppercase tracking-widest"
                style={{
                  fontFamily: 'var(--font-body)',
                  backgroundColor: headerBg,
                  color: i === highlightCol ? 'var(--gold)' : capabilityColor,
                  borderBottom: i === highlightCol ? '1px solid rgba(212,160,23,0.4)' : '1px solid transparent',
                  minWidth: '100px',
                }}>
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, ri) => (
            <motion.tr key={row.label}
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
              transition={{ delay: ri * 0.04 }}
              style={{ borderBottom: `1px solid ${rowBorderColor}` }}>
              <td className="px-5 py-3.5 text-sm"
                style={{ fontFamily: 'var(--font-body)', color: labelColor, fontWeight: 400, position: 'sticky', left: 0, backgroundColor: stickyBg }}>
                {row.label}
              </td>
              {row.values.map((val, ci) => (
                <td key={ci} className="px-5 py-3.5 text-center"
                  style={{ backgroundColor: ci === highlightCol ? 'rgba(212,160,23,0.04)' : 'transparent' }}>
                  <CellValue value={val} dark={dark} />
                </td>
              ))}
            </motion.tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
