export default function SectionLabel({ children, light = false }) {
  return (
    <p
      style={{
        fontFamily: 'var(--font-mono)',
        fontSize: '0.6875rem',
        fontWeight: 500,
        letterSpacing: '0.18em',
        textTransform: 'uppercase',
        color: light ? 'rgba(212,160,23,0.7)' : 'var(--gold)',
        margin: '0 0 1rem 0',
      }}
    >
      {children}
    </p>
  )
}
