import { CheckCircle, AlertCircle, Info, XCircle } from 'lucide-react'

const pacLimits = [
  { org: 'Americans for Progress', given: 3200, limit: 5000, last: 'Dec 10, 2025' },
  { org: 'Leadership Action Committee', given: 1800, limit: 5000, last: 'Nov 01, 2025' },
]

const unlimited = [
  { org: 'National Policy Alliance', type: 'Super PAC', given: 23000, note: 'No federal contribution limit' },
  { org: 'Citizens Reform Foundation', type: '501(c)(4)', given: 25000, note: 'Donor privacy protected' },
]

function status(given, limit) {
  const pct = (given / limit) * 100
  if (pct >= 100) return { label: 'AT LIMIT', color: '#0A0A0A', bg: '#F0F0F0', text: '#0A0A0A', Icon: XCircle }
  if (pct >= 80) return { label: 'APPROACHING LIMIT', color: '#737373', bg: '#F5F5F5', text: '#404040', Icon: AlertCircle }
  return { label: `CLEAR · ${Math.round(100 - pct)}% REMAINING`, color: '#0A0A0A', bg: '#F5F5F5', text: '#0A0A0A', Icon: CheckCircle }
}

export default function AppLimits() {
  const totalPacRemaining = pacLimits.reduce((s, l) => s + (l.limit - l.given), 0)

  return (
    <div style={{ padding: '44px 48px', maxWidth: 820 }}>
      {/* Header */}
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 700, color: '#0A0A0A', margin: 0, letterSpacing: '-0.02em' }}>
          FEC Contribution Limits
        </h1>
        <p style={{ fontFamily: 'var(--font-body)', color: '#737373', fontSize: '0.9rem', margin: '7px 0 0' }}>
          Real-time tracking · $5,000 annual per PAC
        </p>
      </div>

      {/* Summary */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 28 }}>
        <div style={{ background: '#0A0A0A', borderRadius: 8, padding: '22px 24px' }}>
          <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.6875rem', color: 'rgba(255,255,255,0.45)', fontWeight: 600, letterSpacing: '0.07em', textTransform: 'uppercase', marginBottom: 10 }}>
            Total PAC Capacity Remaining
          </div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 700, color: '#FFFFFF' }}>
            ${totalPacRemaining.toLocaleString()}
          </div>
        </div>
        <div style={{ background: '#FFFFFF', border: '1px solid #E5E5E5', borderRadius: 8, padding: '22px 24px' }}>
          <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.6875rem', color: '#A3A3A3', fontWeight: 600, letterSpacing: '0.07em', textTransform: 'uppercase', marginBottom: 10 }}>
            Annual Limit (FEC)
          </div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 700, color: '#0A0A0A' }}>
            $5,000
          </div>
          <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', color: '#A3A3A3', marginTop: 4 }}>per PAC · per calendar year</div>
        </div>
      </div>

      {/* Info banner */}
      <div style={{ display: 'flex', gap: 10, background: '#F5F5F5', border: '1px solid #E5E5E5', borderRadius: 6, padding: '13px 16px', marginBottom: 28 }}>
        <Info size={14} color="#737373" style={{ flexShrink: 0, marginTop: 1 }} />
        <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.8125rem', color: '#737373', margin: 0, lineHeight: 1.6 }}>
          Contribution limits are enforced atomically at the protocol layer. Donations exceeding the $5,000 annual FEC limit are technically rejected before processing — not policy-blocked.
        </p>
      </div>

      {/* PAC limit cards */}
      <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', fontWeight: 600, color: '#A3A3A3', letterSpacing: '0.08em', textTransform: 'uppercase', margin: '0 0 14px' }}>
        PAC Accounts
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 36 }}>
        {pacLimits.map((l, i) => {
          const pct = (l.given / l.limit) * 100
          const remaining = l.limit - l.given
          const s = status(l.given, l.limit)
          return (
            <div key={i} style={{ background: '#FFFFFF', border: '1px solid #E5E5E5', borderRadius: 8, padding: '26px 28px' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 22 }}>
                <div>
                  <div style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', fontWeight: 600, color: '#0A0A0A' }}>{l.org}</div>
                  <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', color: '#A3A3A3', marginTop: 4 }}>
                    Last contribution: {l.last}
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.625rem', fontWeight: 700, color: '#0A0A0A' }}>
                    ${remaining.toLocaleString()}
                  </div>
                  <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', color: '#737373' }}>remaining</div>
                </div>
              </div>

              {/* Progress bar */}
              <div style={{ height: 8, background: '#F0F0F0', borderRadius: 4, overflow: 'hidden', marginBottom: 8 }}>
                <div style={{
                  height: '100%',
                  width: `${Math.min(pct, 100)}%`,
                  background: pct >= 80 ? 'linear-gradient(90deg, #404040 0%, #0A0A0A 100%)' : 'linear-gradient(90deg, #0A0A0A 0%, #404040 100%)',
                  borderRadius: 4,
                  transition: 'width 0.5s ease',
                }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 14 }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#737373' }}>
                  ${l.given.toLocaleString()} given
                </span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#A3A3A3' }}>
                  ${l.limit.toLocaleString()} limit
                </span>
              </div>

              {/* Status */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <s.Icon size={13} color={s.color} />
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: s.text, letterSpacing: '0.05em' }}>
                  {s.label}
                </span>
              </div>
            </div>
          )
        })}
      </div>

      {/* Unlimited */}
      <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', fontWeight: 600, color: '#A3A3A3', letterSpacing: '0.08em', textTransform: 'uppercase', margin: '0 0 14px' }}>
        No-Limit Accounts
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {unlimited.map((u, i) => (
          <div key={i} style={{ background: '#FAFAFA', border: '1px solid #E5E5E5', borderRadius: 8, padding: '18px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.9375rem', fontWeight: 500, color: '#0A0A0A' }}>{u.org}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 5 }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: '#737373', background: '#EBEBEB', padding: '2px 8px', borderRadius: 3 }}>{u.type}</span>
                <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', color: '#A3A3A3' }}>{u.note}</span>
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.9375rem', fontWeight: 600, color: '#0A0A0A' }}>${u.given.toLocaleString()}</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: '#A3A3A3', marginTop: 3, letterSpacing: '0.05em' }}>NO FEC LIMIT</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
