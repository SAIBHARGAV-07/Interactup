import { Suspense, useEffect, useLayoutEffect } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Outlet, useLocation } from 'react-router-dom'
import GlobalFooter from '../components/layout/GlobalFooter.jsx'
import GlobalNav from '../components/layout/GlobalNav.jsx'

function MainLayout() {
  const location = useLocation()
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    const previousRestoration = window.history.scrollRestoration
    window.history.scrollRestoration = 'manual'

    return () => {
      window.history.scrollRestoration = previousRestoration
    }
  }, [])

  useLayoutEffect(() => {
    const hash = location.hash
    let observer
    let timeoutId
    const frameId = window.requestAnimationFrame(() => {
      window.scrollTo(0, 0)
      const main = document.getElementById('main-content')
      if (!hash) {
        if (!main?.querySelector('.route-loading')) return

        observer = new MutationObserver(() => {
          if (main.querySelector('.route-loading')) return
          window.scrollTo(0, 0)
          observer.disconnect()
        })
        observer.observe(main, { childList: true, subtree: true })
        timeoutId = window.setTimeout(() => observer.disconnect(), 10000)
        return
      }

      const targetId = decodeURIComponent(hash.slice(1))
      const scrollToTarget = () => {
        const target = document.getElementById(targetId)
        if (!target) return false

        target.scrollIntoView({
          behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
            ? 'auto'
            : 'smooth',
          block: 'start',
        })
        return true
      }

      if (scrollToTarget()) return

      if (!main) return

      observer = new MutationObserver(() => {
        if (scrollToTarget()) observer.disconnect()
      })
      observer.observe(main, { childList: true, subtree: true })
      timeoutId = window.setTimeout(() => observer.disconnect(), 10000)
    })

    return () => {
      window.cancelAnimationFrame(frameId)
      observer?.disconnect()
      if (timeoutId) window.clearTimeout(timeoutId)
    }
  }, [location.key, location.hash])

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <GlobalNav />
      <div className="app-main-column">
        <main id="main-content">
          <Suspense fallback={<div className="route-loading" role="status">Loading page…</div>}>
            <motion.div
              animate={{ opacity: 1, y: 0 }}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              key={location.pathname}
              transition={{ duration: shouldReduceMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <Outlet />
            </motion.div>
          </Suspense>
        </main>
        <GlobalFooter />
      </div>
    </div>
  )
}

export default MainLayout
