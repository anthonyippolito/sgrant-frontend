export default function Card({ children, className = '', style = {}, dark = false }) {
  return (
    <div
      className={className}
      style={{
        backgroundColor: dark ? 'rgba(255,255,255,0.04)' : 'var(--white)',
        borderTop: '2px solid var(--gold)',
        borderRight: '1px solid var(--border)',
        borderBottom: '1px solid var(--border)',
        borderLeft: '1px solid var(--border)',
        padding: '2rem',
        ...style,
      }}
    >
      {children}
    </div>
  )
}
