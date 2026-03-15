import { useState } from 'react'
import { NavLink, Outlet, Link } from 'react-router-dom'
import { LayoutDashboard, PieChart, Shield, Clock, Settings, ArrowLeft, Lock, HeartHandshake } from 'lucide-react'

const NAV = [
  { to: '/app/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/app/donate', icon: HeartHandshake, label: 'Donate', highlight: true },
  { to: '/app/portfolio', icon: PieChart, label: 'Portfolio' },
  { to: '/app/limits', icon: Shield, label: 'FEC Limits' },
  { to: '/app/history', icon: Clock, label: 'History' },
  { to: '/app/settings', icon: Settings, label: 'Settings' },
]

export default function AppLayout() {
  const [privacy, setPrivacy] = useState(true)

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#F5F5F5' }}>
      {/* Sidebar */}
      <aside style={{
        width: 256,
        flexShrink: 0,
        background: '#0A0A0A',
        position: 'fixed',
        top: 0, left: 0, bottom: 0,
        display: 'flex',
        flexDirection: 'column',
        zIndex: 40,
      }}>
        {/* Logo */}
        <div style={{ padding: '28px 20px 20px', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
          <div style={{ fontFamily: 'var(--font-display)', color: '#FFFFFF', fontSize: '1.1875rem', fontWeight: 600 }}>
            S. Grant
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', color: 'rgba(255,255,255,0.3)', fontSize: '0.6875rem', letterSpacing: '0.1em', marginTop: 5 }}>
            DONOR PORTAL
          </div>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: '12px 10px', display: 'flex', flexDirection: 'column', gap: 2 }}>
          {NAV.map(({ to, icon: Icon, label, highlight }) => (
            <NavLink
              key={to}
              to={to}
              style={({ isActive }) => ({
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '9px 12px',
                borderRadius: 6,
                textDecoration: 'none',
                color: isActive ? '#0A0A0A' : highlight ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.42)',
                background: isActive ? '#FFFFFF' : highlight ? 'rgba(255,255,255,0.12)' : 'transparent',
                fontSize: '0.875rem',
                fontFamily: 'var(--font-body)',
                fontWeight: highlight || isActive ? 500 : 400,
                transition: 'all 0.12s',
              })}
            >
              <Icon size={15} />
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Privacy toggle */}
        <div style={{ padding: '12px 10px', borderTop: '1px solid rgba(255,255,255,0.07)' }}>
          <div
            onClick={() => setPrivacy(p => !p)}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '10px 12px',
              borderRadius: 6,
              background: privacy ? 'rgba(255,255,255,0.07)' : 'transparent',
              border: '1px solid rgba(255,255,255,0.08)',
              cursor: 'pointer',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Lock size={13} color={privacy ? '#FFFFFF' : 'rgba(255,255,255,0.38)'} />
              <div>
                <div style={{ fontSize: '0.8125rem', color: privacy ? '#FFFFFF' : 'rgba(255,255,255,0.38)', fontFamily: 'var(--font-body)' }}>
                  Privacy Mode
                </div>
                <div style={{ fontSize: '0.6875rem', color: privacy ? 'rgba(255,255,255,0.45)' : 'rgba(255,255,255,0.22)', fontFamily: 'var(--font-mono)', letterSpacing: '0.06em', marginTop: 2 }}>
                  {privacy ? 'ZK ENABLED' : 'STANDARD'}
                </div>
              </div>
            </div>
            <div style={{
              width: 34, height: 20, borderRadius: 10,
              background: privacy ? '#FFFFFF' : 'rgba(255,255,255,0.18)',
              position: 'relative', transition: 'background 0.2s', flexShrink: 0,
            }}>
              <div style={{
                position: 'absolute', top: 3,
                left: privacy ? 17 : 3,
                width: 14, height: 14, borderRadius: '50%',
                background: privacy ? '#0A0A0A' : 'rgba(255,255,255,0.7)',
                transition: 'left 0.2s',
              }} />
            </div>
          </div>
        </div>

        {/* Back to site */}
        <div style={{ padding: '10px 20px 26px' }}>
          <Link
            to="/"
            style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.8rem', color: 'rgba(255,255,255,0.25)', textDecoration: 'none', fontFamily: 'var(--font-body)', transition: 'color 0.12s' }}
            onMouseEnter={e => e.currentTarget.style.color = 'rgba(255,255,255,0.55)'}
            onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.25)'}
          >
            <ArrowLeft size={13} />
            Back to site
          </Link>
        </div>
      </aside>

      {/* Main content */}
      <main style={{ marginLeft: 256, flex: 1, minHeight: '100vh', background: '#F5F5F5' }}>
        <Outlet />
      </main>
    </div>
  )
}
