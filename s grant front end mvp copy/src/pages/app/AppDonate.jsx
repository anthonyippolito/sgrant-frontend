import { useState, useMemo } from 'react'
import { Search, X, CheckCircle, Lock, ChevronDown, AlertCircle } from 'lucide-react'

// ─── Mock org data ────────────────────────────────────────────────────────────
const ORGS = [
  {
    id: 1,
    name: 'Americans for Progress PAC',
    type: 'PAC',
    party: 'Democratic',
    state: 'DC',
    description: 'Supports federal candidates advancing working-family economic policy and affordable healthcare.',
    limit: 5000,
    given: 3200,
    verified: true,
  },
  {
    id: 2,
    name: 'Leadership Action Committee',
    type: 'PAC',
    party: 'Republican',
    state: 'TX',
    description: 'Promotes fiscal conservatism and limited government through federal candidate support.',
    limit: 5000,
    given: 1800,
    verified: true,
  },
  {
    id: 3,
    name: 'National Policy Alliance',
    type: 'Super PAC',
    party: 'Republican',
    state: 'VA',
    description: 'Independent expenditure committee focused on national security and foreign policy.',
    limit: null,
    given: 23000,
    verified: true,
  },
  {
    id: 4,
    name: 'Citizens Reform Foundation',
    type: '501(c)(4)',
    party: 'Bipartisan',
    state: 'DC',
    description: 'Nonpartisan advocacy for electoral integrity and campaign finance transparency.',
    limit: null,
    given: 25000,
    verified: true,
  },
  {
    id: 5,
    name: 'Future Forward America',
    type: 'Super PAC',
    party: 'Democratic',
    state: 'CA',
    description: 'Independent expenditure committee advancing climate infrastructure and clean energy investment.',
    limit: null,
    given: 0,
    verified: true,
  },
  {
    id: 6,
    name: 'Liberty Alliance Fund',
    type: '527',
    party: 'Republican',
    state: 'FL',
    description: 'Voter mobilization and get-out-the-vote operations across battleground states.',
    limit: null,
    given: 0,
    verified: true,
  },
  {
    id: 7,
    name: 'Civic Engagement Network',
    type: '501(c)(4)',
    party: 'Bipartisan',
    state: 'OH',
    description: 'Nonpartisan voter education and civic participation programs in underserved communities.',
    limit: null,
    given: 0,
    verified: true,
  },
  {
    id: 8,
    name: 'Progressive Infrastructure PAC',
    type: 'PAC',
    party: 'Democratic',
    state: 'NY',
    description: 'Supports candidates committed to domestic manufacturing, labor protections, and union rights.',
    limit: 5000,
    given: 0,
    verified: true,
  },
  {
    id: 9,
    name: 'American Renewal Project',
    type: '527',
    party: 'Republican',
    state: 'GA',
    description: 'Issue advocacy organization focused on economic growth, tax reform, and regulatory relief.',
    limit: null,
    given: 0,
    verified: true,
  },
  {
    id: 10,
    name: 'United Democracy Fund',
    type: 'Super PAC',
    party: 'Democratic',
    state: 'IL',
    description: 'Independent expenditure committee protecting voting rights and democratic institutions.',
    limit: null,
    given: 0,
    verified: true,
  },
  {
    id: 11,
    name: 'Heartland Values PAC',
    type: 'PAC',
    party: 'Republican',
    state: 'IA',
    description: 'Champions agricultural policy, rural infrastructure, and energy independence for midwest communities.',
    limit: 5000,
    given: 0,
    verified: true,
  },
  {
    id: 12,
    name: 'Reform Now Coalition',
    type: '501(c)(4)',
    party: 'Independent',
    state: 'CO',
    description: 'Cross-partisan coalition advocating for government accountability and institutional reform.',
    limit: null,
    given: 0,
    verified: true,
  },
]

const TYPES = ['All Types', 'PAC', 'Super PAC', '501(c)(4)', '527']
const PARTIES = ['All Parties', 'Democratic', 'Republican', 'Bipartisan', 'Independent']
const STATES = ['All States', 'CA', 'CO', 'DC', 'FL', 'GA', 'IA', 'IL', 'NY', 'OH', 'TX', 'VA']

const PARTY_DOT = {
  Democratic: '#1a1a1a',
  Republican: '#1a1a1a',
  Bipartisan: '#737373',
  Independent: '#737373',
}

const QUICK_AMOUNTS = [250, 500, 1000, 2500]

// ─── Donation panel ────────────────────────────────────────────────────────────
function DonationPanel({ org, onClose, privacyMode }) {
  const [amount, setAmount] = useState('')
  const [customActive, setCustomActive] = useState(false)
  const [stage, setStage] = useState('form') // form | processing | success
  const [receiptHash] = useState(() => '0x' + Math.random().toString(16).slice(2, 10) + '...' + Math.random().toString(16).slice(2, 6))

  const remaining = org.limit ? org.limit - org.given : null
  const numAmount = parseFloat(amount) || 0
  const overLimit = remaining !== null && numAmount > remaining
  const valid = numAmount >= 1 && !overLimit

  function handleConfirm() {
    if (!valid) return
    setStage('processing')
    setTimeout(() => setStage('success'), 1800)
  }

  return (
    <div style={{
      position: 'fixed', bottom: 0, left: 256, right: 0, zIndex: 50,
      background: '#0A0A0A',
      borderTop: '1px solid rgba(255,255,255,0.1)',
      transform: 'translateY(0)',
      transition: 'transform 0.25s ease',
      maxHeight: '480px',
      overflowY: 'auto',
    }}>
      {stage === 'success' ? (
        <div style={{ padding: '36px 48px', display: 'flex', alignItems: 'center', gap: 28 }}>
          <div style={{ width: 48, height: 48, borderRadius: '50%', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <CheckCircle size={24} color="#FFFFFF" />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 700, color: '#FFFFFF' }}>
              Donation confirmed
            </div>
            <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: 'rgba(255,255,255,0.55)', marginTop: 4 }}>
              ${numAmount.toLocaleString()} → {org.name}
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'rgba(255,255,255,0.35)', marginTop: 8 }}>
              Receipt: {receiptHash}
            </div>
          </div>
          <button
            onClick={onClose}
            style={{ background: '#FFFFFF', color: '#0A0A0A', border: 'none', padding: '9px 22px', borderRadius: 5, fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '0.875rem', cursor: 'pointer', flexShrink: 0 }}
          >
            Done
          </button>
        </div>
      ) : stage === 'processing' ? (
        <div style={{ padding: '36px 48px', display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ width: 18, height: 18, border: '2px solid rgba(255,255,255,0.2)', borderTopColor: '#FFFFFF', borderRadius: '50%', animation: 'spin 0.7s linear infinite', flexShrink: 0 }} />
          <div>
            <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.9375rem', fontWeight: 500, color: '#FFFFFF' }}>
              Processing attestation check...
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)', marginTop: 4 }}>
              Verifying identity · Checking FEC limits · Executing contract
            </div>
          </div>
        </div>
      ) : (
        <div style={{ padding: '28px 48px' }}>
          {/* Header */}
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 22 }}>
            <div>
              <div style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', fontWeight: 600, color: '#FFFFFF' }}>
                {org.name}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 5 }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: 'rgba(255,255,255,0.5)', background: 'rgba(255,255,255,0.08)', padding: '2px 8px', borderRadius: 3 }}>{org.type}</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: 'rgba(255,255,255,0.5)', background: 'rgba(255,255,255,0.08)', padding: '2px 8px', borderRadius: 3 }}>{org.party}</span>
                {privacyMode && (
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: 'rgba(255,255,255,0.5)', letterSpacing: '0.05em' }}>
                    <Lock size={11} /> ZK PRIVACY ACTIVE
                  </span>
                )}
              </div>
            </div>
            <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.4)', cursor: 'pointer', padding: 4 }}>
              <X size={18} />
            </button>
          </div>

          <div style={{ display: 'flex', gap: 32, alignItems: 'flex-start', flexWrap: 'wrap' }}>
            {/* Quick amounts */}
            <div>
              <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.6875rem', fontWeight: 600, color: 'rgba(255,255,255,0.4)', letterSpacing: '0.07em', textTransform: 'uppercase', marginBottom: 10 }}>
                Select Amount
              </div>
              <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
                {QUICK_AMOUNTS.map(a => (
                  <button
                    key={a}
                    onClick={() => { setAmount(String(a)); setCustomActive(false) }}
                    style={{
                      padding: '8px 16px', borderRadius: 5, border: '1px solid',
                      borderColor: amount === String(a) && !customActive ? '#FFFFFF' : 'rgba(255,255,255,0.18)',
                      background: amount === String(a) && !customActive ? '#FFFFFF' : 'transparent',
                      color: amount === String(a) && !customActive ? '#0A0A0A' : 'rgba(255,255,255,0.7)',
                      fontFamily: 'var(--font-body)', fontSize: '0.875rem', fontWeight: 500, cursor: 'pointer',
                      transition: 'all 0.12s',
                    }}
                  >
                    ${a.toLocaleString()}
                  </button>
                ))}
                <button
                  onClick={() => { setCustomActive(true); setAmount('') }}
                  style={{
                    padding: '8px 16px', borderRadius: 5, border: '1px solid',
                    borderColor: customActive ? '#FFFFFF' : 'rgba(255,255,255,0.18)',
                    background: customActive ? '#FFFFFF' : 'transparent',
                    color: customActive ? '#0A0A0A' : 'rgba(255,255,255,0.7)',
                    fontFamily: 'var(--font-body)', fontSize: '0.875rem', cursor: 'pointer',
                    transition: 'all 0.12s',
                  }}
                >
                  Custom
                </button>
              </div>

              {/* Custom input */}
              {customActive && (
                <div style={{ position: 'relative', width: 200, marginBottom: 4 }}>
                  <span style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', fontFamily: 'var(--font-body)', color: 'rgba(255,255,255,0.5)', fontSize: '0.9375rem' }}>$</span>
                  <input
                    autoFocus
                    type="number"
                    min="1"
                    placeholder="0"
                    value={amount}
                    onChange={e => setAmount(e.target.value)}
                    style={{ width: '100%', padding: '9px 12px 9px 24px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 5, fontFamily: 'var(--font-body)', fontSize: '0.9375rem', color: '#FFFFFF', outline: 'none', boxSizing: 'border-box' }}
                  />
                </div>
              )}

              {/* Limit warning */}
              {overLimit && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 8 }}>
                  <AlertCircle size={13} color='rgba(255,255,255,0.6)' />
                  <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', color: 'rgba(255,255,255,0.6)' }}>
                    Exceeds your remaining ${remaining?.toLocaleString()} annual limit
                  </span>
                </div>
              )}
            </div>

            {/* Limit status + confirm */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {remaining !== null && (
                <div style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 6, padding: '12px 16px' }}>
                  <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.6875rem', fontWeight: 600, color: 'rgba(255,255,255,0.4)', letterSpacing: '0.07em', textTransform: 'uppercase', marginBottom: 6 }}>Your Remaining Limit</div>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.375rem', fontWeight: 700, color: '#FFFFFF' }}>${remaining.toLocaleString()}</div>
                  <div style={{ height: 4, background: 'rgba(255,255,255,0.1)', borderRadius: 2, marginTop: 8 }}>
                    <div style={{ height: '100%', width: `${Math.min((org.given / org.limit) * 100, 100)}%`, background: '#FFFFFF', borderRadius: 2 }} />
                  </div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: 'rgba(255,255,255,0.35)', marginTop: 5 }}>
                    ${org.given.toLocaleString()} of ${org.limit.toLocaleString()} used
                  </div>
                </div>
              )}
              <button
                onClick={handleConfirm}
                disabled={!valid}
                style={{
                  background: valid ? '#FFFFFF' : 'rgba(255,255,255,0.12)',
                  color: valid ? '#0A0A0A' : 'rgba(255,255,255,0.3)',
                  border: 'none', padding: '11px 32px', borderRadius: 5,
                  fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '0.9375rem',
                  cursor: valid ? 'pointer' : 'not-allowed',
                  transition: 'all 0.12s',
                  whiteSpace: 'nowrap',
                }}
                onMouseEnter={e => { if (valid) e.currentTarget.style.background = '#E5E5E5' }}
                onMouseLeave={e => { if (valid) e.currentTarget.style.background = '#FFFFFF' }}
              >
                {numAmount >= 1 ? `Confirm $${numAmount.toLocaleString()} →` : 'Enter Amount →'}
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}

// ─── Filter pill ───────────────────────────────────────────────────────────────
function Pill({ label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: '6px 14px', borderRadius: 20, border: '1px solid',
        borderColor: active ? '#0A0A0A' : '#D4D4D4',
        background: active ? '#0A0A0A' : '#FFFFFF',
        color: active ? '#FFFFFF' : '#404040',
        fontFamily: 'var(--font-body)', fontSize: '0.8125rem', fontWeight: active ? 500 : 400,
        cursor: 'pointer', transition: 'all 0.12s', whiteSpace: 'nowrap',
      }}
    >
      {label}
    </button>
  )
}

// ─── Select dropdown wrapper ───────────────────────────────────────────────────
function FilterSelect({ value, onChange, options }) {
  return (
    <div style={{ position: 'relative', flexShrink: 0 }}>
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        style={{
          appearance: 'none', padding: '6px 32px 6px 14px',
          border: '1px solid', borderColor: value !== options[0] ? '#0A0A0A' : '#D4D4D4',
          background: value !== options[0] ? '#0A0A0A' : '#FFFFFF',
          color: value !== options[0] ? '#FFFFFF' : '#404040',
          borderRadius: 20, fontFamily: 'var(--font-body)', fontSize: '0.8125rem',
          fontWeight: value !== options[0] ? 500 : 400,
          cursor: 'pointer', outline: 'none',
        }}
      >
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
      <ChevronDown size={12} style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: value !== options[0] ? '#FFFFFF' : '#737373' }} />
    </div>
  )
}

// ─── Main page ─────────────────────────────────────────────────────────────────
export default function AppDonate() {
  const [query, setQuery] = useState('')
  const [typeFilter, setTypeFilter] = useState('All Types')
  const [partyFilter, setPartyFilter] = useState('All Parties')
  const [stateFilter, setStateFilter] = useState('All States')
  const [selectedOrg, setSelectedOrg] = useState(null)
  const [privacyMode] = useState(true)

  const results = useMemo(() => {
    return ORGS.filter(o => {
      const q = query.toLowerCase()
      const matchQuery = !q || o.name.toLowerCase().includes(q) || o.description.toLowerCase().includes(q) || o.type.toLowerCase().includes(q)
      const matchType = typeFilter === 'All Types' || o.type === typeFilter
      const matchParty = partyFilter === 'All Parties' || o.party === partyFilter
      const matchState = stateFilter === 'All States' || o.state === stateFilter
      return matchQuery && matchType && matchParty && matchState
    })
  }, [query, typeFilter, partyFilter, stateFilter])

  const activeFilterCount = [typeFilter !== 'All Types', partyFilter !== 'All Parties', stateFilter !== 'All States'].filter(Boolean).length

  function clearFilters() {
    setTypeFilter('All Types')
    setPartyFilter('All Parties')
    setStateFilter('All States')
  }

  return (
    <div style={{ padding: '44px 48px', maxWidth: 1060, paddingBottom: selectedOrg ? 260 : 44 }}>
      {/* Header */}
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 700, color: '#0A0A0A', margin: 0, letterSpacing: '-0.02em' }}>
          Make a Donation
        </h1>
        <p style={{ fontFamily: 'var(--font-body)', color: '#737373', fontSize: '0.9rem', margin: '7px 0 0' }}>
          Search verified PACs, Super PACs, 501(c)(4)s, and 527s
        </p>
      </div>

      {/* Search */}
      <div style={{ position: 'relative', marginBottom: 16 }}>
        <Search size={15} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#A3A3A3', pointerEvents: 'none' }} />
        <input
          type="text"
          placeholder="Search organizations by name, issue, or type..."
          value={query}
          onChange={e => setQuery(e.target.value)}
          style={{ width: '100%', padding: '12px 16px 12px 40px', border: '1px solid #E5E5E5', borderRadius: 8, fontFamily: 'var(--font-body)', fontSize: '0.9375rem', color: '#0A0A0A', background: '#FFFFFF', outline: 'none', boxSizing: 'border-box', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}
          onFocus={e => e.currentTarget.style.borderColor = '#A3A3A3'}
          onBlur={e => e.currentTarget.style.borderColor = '#E5E5E5'}
        />
        {query && (
          <button onClick={() => setQuery('')} style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#A3A3A3', padding: 0 }}>
            <X size={15} />
          </button>
        )}
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 22 }}>
        {/* Type pills */}
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {TYPES.map(t => (
            <Pill key={t} label={t} active={typeFilter === t} onClick={() => setTypeFilter(t)} />
          ))}
        </div>

        {/* Divider */}
        <div style={{ width: 1, height: 28, background: '#E5E5E5', margin: '0 4px' }} />

        {/* Party select */}
        <FilterSelect value={partyFilter} onChange={setPartyFilter} options={PARTIES} />

        {/* State select */}
        <FilterSelect value={stateFilter} onChange={setStateFilter} options={STATES} />

        {/* Clear filters */}
        {activeFilterCount > 0 && (
          <button
            onClick={clearFilters}
            style={{ display: 'flex', alignItems: 'center', gap: 5, fontFamily: 'var(--font-body)', fontSize: '0.8125rem', color: '#737373', background: 'none', border: 'none', cursor: 'pointer', padding: '4px 6px' }}
          >
            <X size={13} /> Clear {activeFilterCount > 1 ? `${activeFilterCount} filters` : 'filter'}
          </button>
        )}
      </div>

      {/* Results count */}
      <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.8125rem', color: '#A3A3A3', marginBottom: 18 }}>
        {results.length} {results.length === 1 ? 'organization' : 'organizations'} found
      </div>

      {/* Results grid */}
      {results.length === 0 ? (
        <div style={{ background: '#FFFFFF', border: '1px solid #E5E5E5', borderRadius: 8, padding: '60px 40px', textAlign: 'center' }}>
          <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.9375rem', color: '#A3A3A3' }}>
            No organizations match your search.
          </div>
          <button onClick={() => { setQuery(''); clearFilters() }} style={{ marginTop: 12, fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: '#0A0A0A', background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'underline' }}>
            Clear all filters
          </button>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 14 }}>
          {results.map(org => {
            const isSelected = selectedOrg?.id === org.id
            const remaining = org.limit ? org.limit - org.given : null
            const atLimit = remaining !== null && remaining <= 0

            return (
              <div
                key={org.id}
                style={{
                  background: '#FFFFFF',
                  border: '1px solid',
                  borderColor: isSelected ? '#0A0A0A' : '#E5E5E5',
                  borderRadius: 8,
                  padding: '22px 24px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 0,
                  transition: 'border-color 0.12s, box-shadow 0.12s',
                  boxShadow: isSelected ? '0 0 0 2px rgba(10,10,10,0.08)' : 'none',
                }}
              >
                {/* Org header */}
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 10 }}>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.9375rem', fontWeight: 600, color: '#0A0A0A', marginBottom: 6 }}>
                      {org.name}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: '#737373', background: '#F5F5F5', padding: '2px 8px', borderRadius: 3 }}>
                        {org.type}
                      </span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: '#737373', background: '#F5F5F5', padding: '2px 8px', borderRadius: 3 }}>
                        <span style={{ width: 6, height: 6, borderRadius: '50%', background: PARTY_DOT[org.party], flexShrink: 0 }} />
                        {org.party}
                      </span>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: '#A3A3A3' }}>
                        {org.state}
                      </span>
                    </div>
                  </div>
                  {org.verified && (
                    <CheckCircle size={15} color="#0A0A0A" style={{ flexShrink: 0, marginLeft: 10, marginTop: 2 }} />
                  )}
                </div>

                {/* Description */}
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.8125rem', color: '#737373', margin: '0 0 16px', lineHeight: 1.65 }}>
                  {org.description}
                </p>

                {/* Limit bar (PACs only) */}
                {remaining !== null && (
                  <div style={{ marginBottom: 16 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: '#A3A3A3' }}>Your limit</span>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: atLimit ? '#0A0A0A' : '#737373', fontWeight: atLimit ? 600 : 400 }}>
                        {atLimit ? 'AT LIMIT' : `$${remaining.toLocaleString()} remaining`}
                      </span>
                    </div>
                    <div style={{ height: 3, background: '#F0F0F0', borderRadius: 2 }}>
                      <div style={{ height: '100%', width: `${Math.min((org.given / org.limit) * 100, 100)}%`, background: '#0A0A0A', borderRadius: 2 }} />
                    </div>
                  </div>
                )}

                {/* Donate button */}
                <div style={{ marginTop: 'auto' }}>
                  {atLimit ? (
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#A3A3A3', letterSpacing: '0.05em' }}>
                      ANNUAL LIMIT REACHED
                    </div>
                  ) : (
                    <button
                      onClick={() => setSelectedOrg(isSelected ? null : org)}
                      style={{
                        width: '100%',
                        padding: '9px',
                        borderRadius: 5,
                        border: '1px solid',
                        borderColor: isSelected ? '#0A0A0A' : '#D4D4D4',
                        background: isSelected ? '#0A0A0A' : 'transparent',
                        color: isSelected ? '#FFFFFF' : '#0A0A0A',
                        fontFamily: 'var(--font-body)', fontSize: '0.875rem', fontWeight: 500,
                        cursor: 'pointer', transition: 'all 0.12s',
                      }}
                      onMouseEnter={e => { if (!isSelected) { e.currentTarget.style.background = '#0A0A0A'; e.currentTarget.style.color = '#FFFFFF'; e.currentTarget.style.borderColor = '#0A0A0A' } }}
                      onMouseLeave={e => { if (!isSelected) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#0A0A0A'; e.currentTarget.style.borderColor = '#D4D4D4' } }}
                    >
                      {isSelected ? 'Cancel' : 'Donate →'}
                    </button>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* Donation panel */}
      {selectedOrg && (
        <DonationPanel
          org={selectedOrg}
          privacyMode={privacyMode}
          onClose={() => setSelectedOrg(null)}
        />
      )}
    </div>
  )
}
