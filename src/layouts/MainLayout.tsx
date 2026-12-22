import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from '../components/Navbar'

export default function MainLayout() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="min-h-screen flex flex-col bg-surface text-text">
      <Navbar />

      <main className="w-full min-w-0 py-0">
        <Outlet />
      </main>

      <footer className="pt-14 sm:pt-28 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-text-muted">
          <p>© 2026 SoyGroup. FlightHouse.</p>
          <p>Free aviation tools for everyone.</p>
        </div>
      </footer>
    </div>
  )
}