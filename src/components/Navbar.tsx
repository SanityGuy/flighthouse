import { Link, NavLink } from 'react-router-dom'
import { Plane, Menu, X } from 'lucide-react'
import { SiGithub as Github } from '@icons-pack/react-simple-icons'
import { useState } from 'react'

const links = [
  { label: 'Home', to: '/' },
  { label: 'Airports', to: '/airports' },
  { label: 'About', to: '/about' }
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-surface/95 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="bg-accent rounded-lg p-2">
            <Plane size={19} className="text-white" />
          </div>
          <span className="font-bold text-lg tracking-tight">
            FlightHouse
          </span>
        </Link>

        <nav className="hidden sm:flex items-center gap-7">
          {links.map(link => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `text-sm transition-colors ${
                  isActive
                    ? 'text-text font-medium'
                    : 'text-text-muted hover:text-text'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden sm:flex items-center gap-4">
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="text-text-muted hover:text-text transition-colors"
          >
            <Github size={19} />
          </a>
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="sm:hidden text-text-muted p-2"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      {menuOpen && (
        <nav className="sm:hidden border-t border-white/5 px-5 py-3 space-y-1">
          {links.map(link => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `block rounded-lg px-3 py-2.5 text-sm ${
                  isActive
                    ? 'bg-surface-alt text-text'
                    : 'text-text-muted hover:bg-surface-alt'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  )
}
