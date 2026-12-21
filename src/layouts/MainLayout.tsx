import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar'

export default function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-surface text-text">
      <Navbar />

      <main className="w-full max-w-7xl mx-auto flex-1 px-5 sm:px-8 py-10">
        <Outlet />
      </main>

      <footer className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-text-muted">
          <p>© 2026 SoyGroup. FlightHouse.</p>
          <p>Free aviation tools for everyone.</p>
        </div>
      </footer>
    </div>
  )
}
