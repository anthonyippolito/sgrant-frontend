import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Layout from './components/layout/Layout'

// Marketing pages
import ComingSoon from './pages/ComingSoon'
import Home from './pages/Home'
import Platform from './pages/Platform'
import Donors from './pages/Donors'
import HowItWorks from './pages/HowItWorks'
import Pricing from './pages/Pricing'
import RequestAccess from './pages/RequestAccess'

// Donor app pages
import AppLayout from './pages/app/AppLayout'
import AppDashboard from './pages/app/AppDashboard'
import AppPortfolio from './pages/app/AppPortfolio'
import AppLimits from './pages/app/AppLimits'
import AppHistory from './pages/app/AppHistory'
import AppSettings from './pages/app/AppSettings'
import AppDonate from './pages/app/AppDonate'

// Lazy-load the demo dashboard (charts are heavy)
const Dashboard = lazy(() => import('./pages/Dashboard'))

function AppRoot() {
  const location = useLocation()

  // Donor app — own layout, no marketing nav/footer, no AnimatePresence
  if (location.pathname.startsWith('/app')) {
    return (
      <Routes>
        <Route path="/app" element={<AppLayout />}>
          <Route index element={<Navigate to="/app/dashboard" replace />} />
          <Route path="dashboard" element={<AppDashboard />} />
          <Route path="donate" element={<AppDonate />} />
          <Route path="portfolio" element={<AppPortfolio />} />
          <Route path="limits" element={<AppLimits />} />
          <Route path="history" element={<AppHistory />} />
          <Route path="settings" element={<AppSettings />} />
        </Route>
      </Routes>
    )
  }

  // Marketing site — animated page transitions
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<ComingSoon />} />
        <Route path="/home-old" element={<Layout><Home /></Layout>} />
        <Route path="/platform" element={<Layout><Platform /></Layout>} />
        <Route path="/donors" element={<Layout><Donors /></Layout>} />
        <Route path="/how-it-works" element={<Layout><HowItWorks /></Layout>} />
        <Route path="/pricing" element={<Layout><Pricing /></Layout>} />
        <Route path="/request-access" element={<Layout><RequestAccess /></Layout>} />
        <Route
          path="/dashboard"
          element={
            <Layout>
              <Suspense fallback={
                <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: 'var(--navy)' }}>
                  <div style={{ fontFamily: 'var(--font-mono)', color: 'var(--gold)', fontSize: '0.875rem' }}>Loading dashboard...</div>
                </div>
              }>
                <Dashboard />
              </Suspense>
            </Layout>
          }
        />
      </Routes>
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoot />
    </BrowserRouter>
  )
}
import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Layout from './components/layout/Layout'

// Marketing pages
import Home from './pages/Home'
import Platform from './pages/Platform'
import Donors from './pages/Donors'
import HowItWorks from './pages/HowItWorks'
import Pricing from './pages/Pricing'
import RequestAccess from './pages/RequestAccess'

// Donor app pages
import AppLayout from './pages/app/AppLayout'
import AppDashboard from './pages/app/AppDashboard'
import AppPortfolio from './pages/app/AppPortfolio'
import AppLimits from './pages/app/AppLimits'
import AppHistory from './pages/app/AppHistory'
import AppSettings from './pages/app/AppSettings'
import AppDonate from './pages/app/AppDonate'

// Lazy-load the demo dashboard (charts are heavy)
const Dashboard = lazy(() => import('./pages/Dashboard'))

function AppRoot() {
  const location = useLocation()

  // Donor app — own layout, no marketing nav/footer, no AnimatePresence
  if (location.pathname.startsWith('/app')) {
    return (
      <Routes>
        <Route path="/app" element={<AppLayout />}>
          <Route index element={<Navigate to="/app/dashboard" replace />} />
          <Route path="dashboard" element={<AppDashboard />} />
          <Route path="donate" element={<AppDonate />} />
          <Route path="portfolio" element={<AppPortfolio />} />
          <Route path="limits" element={<AppLimits />} />
          <Route path="history" element={<AppHistory />} />
          <Route path="settings" element={<AppSettings />} />
        </Route>
      </Routes>
    )
  }

  // Marketing site — animated page transitions
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Layout><Home /></Layout>} />
        <Route path="/platform" element={<Layout><Platform /></Layout>} />
        <Route path="/donors" element={<Layout><Donors /></Layout>} />
        <Route path="/how-it-works" element={<Layout><HowItWorks /></Layout>} />
        <Route path="/pricing" element={<Layout><Pricing /></Layout>} />
        <Route path="/request-access" element={<Layout><RequestAccess /></Layout>} />
        <Route
          path="/dashboard"
          element={
            <Layout>
              <Suspense fallback={
                <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: 'var(--navy)' }}>
                  <div style={{ fontFamily: 'var(--font-mono)', color: 'var(--gold)', fontSize: '0.875rem' }}>Loading dashboard...</div>
                </div>
              }>
                <Dashboard />
              </Suspense>
            </Layout>
          }
        />
      </Routes>
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoot />
    </BrowserRouter>
  )
}
