import { Check } from 'lucide-react'

export default function Badge({ children, variant = 'compliance' }) {
  const styles = {
    compliance: {
      backgroundColor: 'rgba(26,107,60,0.1)',
      color: '#1A6B3C',
      border: '1px solid rgba(26,107,60,0.22)',
    },
    warning: {
      backgroundColor: 'rgba(153,27,27,0.08)',
      color: 'var(--red-muted)',
      border: '1px solid rgba(153,27,27,0.2)',
    },
    neutral: {
      backgroundColor: 'transparent',
      color: 'var(--gold)',
      border: '1px solid rgba(212,160,23,0.35)',
    },
  }

  const s = styles[variant] || styles.compliance

  return (
    <span
      className="inline-flex items-center gap-1"
      style={{
        fontFamily: 'var(--font-mono)',
        fontSize: '0.6875rem',
        fontWeight: 500,
        letterSpacing: '0.06em',
        textTransform: 'uppercase',
        padding: '3px 8px',
        ...s,
      }}
    >
      {variant === 'compliance' && <Check size={9} strokeWidth={3} />}
      {children}
    </span>
  )
}
