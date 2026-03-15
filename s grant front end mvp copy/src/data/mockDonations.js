// Mock donation records for org dashboard table
export const mockDonations = [
  { id: 1, donor: 'D. Smith',    amount: 5000,  date: '2026-03-10', attestation: 'Verified', limitRemaining: 0 },
  { id: 2, donor: 'R. Johnson',  amount: 2500,  date: '2026-03-09', attestation: 'Verified', limitRemaining: 2500 },
  { id: 3, donor: 'A. Williams', amount: 1000,  date: '2026-03-08', attestation: 'Verified', limitRemaining: 4000 },
  { id: 4, donor: 'M. Davis',    amount: 500,   date: '2026-03-07', attestation: 'Verified', limitRemaining: 4500 },
  { id: 5, donor: 'J. Martinez', amount: 3500,  date: '2026-03-06', attestation: 'Verified', limitRemaining: 1500 },
  { id: 6, donor: 'L. Thompson', amount: 250,   date: '2026-03-05', attestation: 'Verified', limitRemaining: 4750 },
  { id: 7, donor: 'K. Anderson', amount: 4000,  date: '2026-03-04', attestation: 'Verified', limitRemaining: 1000 },
  { id: 8, donor: 'P. Garcia',   amount: 750,   date: '2026-03-03', attestation: 'Verified', limitRemaining: 4250 },
]

// Mock contribution history for donor dashboard
export const mockContributionHistory = [
  { id: 1, org: 'Americans for Progress PAC', amount: 5000, date: '2026-03-10', hash: '0x4a7f3c...e28b91', receipt: 'FEC-2026-03-001' },
  { id: 2, org: 'National Opportunity Fund',  amount: 2500, date: '2026-02-22', hash: '0x9b3d1e...f47c02', receipt: 'FEC-2026-02-047' },
  { id: 3, org: 'Civic Leadership 527',       amount: 1500, date: '2026-02-14', hash: '0x2c8e5a...a93f18', receipt: 'FEC-2026-02-031' },
  { id: 4, org: 'Enterprise Policy Coalition', amount: 4200, date: '2026-01-30', hash: '0x7f1b9d...d61e45', receipt: 'FEC-2026-01-088' },
  { id: 5, org: 'Infrastructure First PAC',   amount: 800,  date: '2026-01-15', hash: '0xab4c2f...8b7e09', receipt: 'FEC-2026-01-021' },
]
