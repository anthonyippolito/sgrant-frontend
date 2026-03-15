import { Link } from 'react-router-dom'

const base = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '8px',
  fontFamily: 'var(--font-body)',
  fontSize: '0.75rem',
  fontWeight: 500,
  letterSpacing: '0.1em',
  textTransform: 'uppercase',
  cursor: 'pointer',
  transition: 'all 0.15s',
  textDecoration: 'none',
  padding: '10px 24px',
}

const variants = {
  primary: { backgroundColor: 'var(--gold)', color: 'var(--white)', border: '1px solid var(--gold)' },
  secondary: { backgroundColor: 'transparent', color: 'var(--gold)', border: '1px solid rgba(212,160,23,0.45)' },
  navy: { backgroundColor: 'var(--navy)', color: 'var(--cream)', border: '1px solid rgba(248,246,242,0.15)' },
  ghost: { backgroundColor: 'transparent', color: 'var(--charcoal)', border: 'none', textDecoration: 'underline', textUnderlineOffset: '4px' },
  'navy-outline': { backgroundColor: 'transparent', color: 'var(--navy)', border: '1px solid rgba(17,17,17,0.3)' },
}

const hoverMap = {
  primary: { backgroundColor: 'var(--gold-light)', borderColor: 'var(--gold-light)' },
  secondary: { backgroundColor: 'var(--gold)', color: 'var(--white)', borderColor: 'var(--gold)' },
  navy: { backgroundColor: 'var(--navy-mid)', borderColor: 'rgba(248,246,242,0.25)' },
  'navy-outline': { backgroundColor: 'var(--navy)', color: 'var(--cream)', borderColor: 'var(--navy)' },
}

export default function Button({ children, variant = 'primary', href, to, onClick, className = '', type = 'button', style: extraStyle = {}, ...props }) {
  const s = { ...base, ...variants[variant], ...extraStyle }

  const onEnter = e => {
    const h = hoverMap[variant]
    if (h) Object.assign(e.currentTarget.style, h)
  }
  const onLeave = e => {
    Object.assign(e.currentTarget.style, { ...base, ...variants[variant], ...extraStyle })
  }

  const shared = { style: s, onMouseEnter: onEnter, onMouseLeave: onLeave, ...props }

  if (to) return <Link to={to} {...shared}>{children}</Link>
  if (href) return <a href={href} {...shared}>{children}</a>
  return <button type={type} onClick={onClick} {...shared}>{children}</button>
}
