import { Link } from 'react-router-dom'

const cols = [
  {
    heading: 'Platform',
    links: [
      { label: 'Platform Overview', to: '/platform' },
      { label: 'For Donors', to: '/donors' },
      { label: 'How It Works', to: '/how-it-works' },
      { label: 'Pricing', to: '/pricing' },
      { label: 'Demo Dashboard', to: '/dashboard' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About', to: '#' },
      { label: 'Team', to: '#' },
      { label: 'Contact', to: '#' },
    ],
  },
  {
    heading: 'Legal',
    links: [
      { label: 'Privacy Policy', to: '#' },
      { label: 'Terms of Service', to: '#' },
      { label: 'FEC Disclaimer', to: '#' },
    ],
  },
]

export default function Footer() {
  return (
    <footer style={{ backgroundColor: 'var(--navy)' }} aria-label="Footer">
      <div className="max-w-[1280px] mx-auto px-8">
        <div className="py-12" style={{ borderBottom: '1px solid rgba(212,160,23,0.18)' }}>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div>
              <div style={{ fontFamily: 'var(--font-display)', color: 'var(--cream)', fontSize: '1.125rem', fontWeight: 600, marginBottom: '12px' }}>
                S. Grant
              </div>
              <p style={{ fontFamily: 'var(--font-body)', color: 'rgba(248,246,242,0.4)', fontSize: '0.8125rem', lineHeight: '1.7', marginBottom: '16px' }}>
                Protocol-layer compliance infrastructure for U.S. political finance.
              </p>
              <p style={{ fontFamily: 'var(--font-mono)', color: 'rgba(212,160,23,0.65)', fontSize: '0.6875rem', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                Built by Bitbybit
              </p>
            </div>
            {cols.map(col => (
              <div key={col.heading}>
                <p style={{ fontFamily: 'var(--font-body)', color: 'rgba(248,246,242,0.3)', fontSize: '0.6875rem', letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: 500, marginBottom: '16px' }}>
                  {col.heading}
                </p>
                <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
                  {col.links.map(({ label, to }) => (
                    <li key={label} style={{ marginBottom: '10px' }}>
                      <Link to={to}
                        style={{ fontFamily: 'var(--font-body)', color: 'rgba(248,246,242,0.45)', fontSize: '0.8125rem', textDecoration: 'none', transition: 'color 0.15s' }}
                        onMouseEnter={e => { e.currentTarget.style.color = 'rgba(248,246,242,0.9)' }}
                        onMouseLeave={e => { e.currentTarget.style.color = 'rgba(248,246,242,0.45)' }}
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="py-6">
          <p style={{ fontFamily: 'var(--font-body)', color: 'rgba(248,246,242,0.25)', fontSize: '0.75rem', lineHeight: '1.7' }}>
            © 2026 S. Grant. S. Grant is a technology and compliance infrastructure provider. It is not a money transmitter, payment processor, or financial intermediary. Donor funds flow through the organization's existing banking relationships.
          </p>
        </div>
      </div>
    </footer>
  )
}
