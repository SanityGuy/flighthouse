import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar'

export default function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-surface text-text">
      <Navbar />
      <main className="flex-1 p-6">
        <Outlet />
      </main>
      <footer className="border-t border-white/5 px-6 py-4 text-sm text-text-muted">
        SoyGroup &copy; 2026
      </footer>
    </div>
  )
}   