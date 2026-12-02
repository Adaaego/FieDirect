import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'

// Shared layout
import { SiteHeader } from './components/layout/site-header'
import { SiteFooter } from './components/layout/site-footer'
import { ScrollManager } from './components/shared/scroll-manager'

// Pages
import HomePage from './components/pages/home'
import ListingsPage from './components/pages/listings'
import ListingDetailsPage from './components/pages/listing-details'
import ListingPaymentPage from './components/pages/listing-payment'
import RoommatesPage from './components/pages/roommates'
import HowItWorksPage from './components/pages/how-it-works'
import AreasPage from './components/pages/areas'
import SavedPage from './components/pages/saved'
import NotFound from './components/pages/not-found'

function App() {
  const location = useLocation()
  const reduceMotion = useReducedMotion()

  return (
    <div className="flex min-h-dvh flex-col">

      {/* Accessibility */}

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-ink-foreground"
      >
        Skip to content
      </a>

      {/* Site header */}

      <SiteHeader />

      {/* Animated page routes */}

      <main id="main" className="flex-1">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={location.pathname}
            initial={{
              opacity: reduceMotion ? 1 : 0,
              y: reduceMotion ? 0 : 8,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            exit={{
              opacity: reduceMotion ? 1 : 0,
              y: reduceMotion ? 0 : -4,
            }}
            transition={{
              duration: reduceMotion ? 0 : 0.25,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {/* Page scroll management */}

            <ScrollManager location={location} />

            {/* Page routes */}

            <Routes location={location}>
              <Route path="/" element={<HomePage />} />

              <Route
                path="/listings"
                element={<ListingsPage />}
              />

              <Route
                path="/listings/:slug"
                element={<ListingDetailsPage />}
              />

              <Route
                path="/listings/:slug/pay"
                element={<ListingPaymentPage />}
              />

              <Route
                path="/roommates"
                element={<RoommatesPage />}
              />

              <Route
                path="/how-it-works"
                element={<HowItWorksPage />}
              />

              <Route
                path="/areas"
                element={<AreasPage />}
              />

              <Route
                path="/saved"
                element={<SavedPage />}
              />

              <Route path="*" element={<NotFound />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Site footer */}

      <SiteFooter />
    </div>
  )
}

export default App