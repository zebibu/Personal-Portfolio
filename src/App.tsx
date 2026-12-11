import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { Route, Routes, useLocation } from 'react-router'
import { BackToTop } from '@/components/layout/BackToTop'
import { Footer } from '@/components/layout/Footer'
import { Navbar } from '@/components/layout/Navbar'
import { ScrollProgress } from '@/components/layout/ScrollProgress'
import { usePageMeta } from '@/lib/usePageMeta'
import { RouteScrollManager, SmoothScrollProvider } from '@/lib/scroll'
import { CaseStudy } from '@/pages/CaseStudy'
import { Home } from '@/pages/Home'
import { NotFound } from '@/pages/NotFound'

function Page({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}

function AppRoutes() {
  const location = useLocation()
  usePageMeta()
  return (
    <>
      <RouteScrollManager />
      <AnimatePresence mode="wait" initial={false}>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Page><Home /></Page>} />
          <Route path="/projects/:slug" element={<Page><CaseStudy /></Page>} />
          <Route path="*" element={<Page><NotFound /></Page>} />
        </Routes>
      </AnimatePresence>
    </>
  )
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScrollProvider>
        <div id="top" />
        <ScrollProgress />
        <Navbar />
        <main id="main" tabIndex={-1} className="outline-none">
          <AppRoutes />
        </main>
        <Footer />
        <BackToTop />
      </SmoothScrollProvider>
    </MotionConfig>
  )
}
