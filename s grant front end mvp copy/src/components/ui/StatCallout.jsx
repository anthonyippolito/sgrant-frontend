export default function StatCallout({ value, label, dark = false }) {
  return (
    <div className="text-center">
      <div
        className="text-4xl font-bold mb-1"
        style={{
          fontFamily: 'var(--font-display)',
          color: 'var(--gold)',
        }}
      >
        {value}
      </div>
      <div
        className="text-xs font-medium uppercase tracking-widest"
        style={{
          fontFamily: 'var(--font-body)',
          color: dark ? 'rgba(247,245,240,0.6)' : 'var(--slate)',
          letterSpacing: '0.08em',
        }}
      >
        {label}
      </div>
    </div>
  )
}
