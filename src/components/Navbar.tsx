import { Link, NavLink } from 'react-router-dom'
import { Home } from 'lucide-react'
import { SiGithub } from '@icons-pack/react-simple-icons'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
]

export default function Navbar() {
  return (
    <header className="border-b border-white/5 px-6 py-4 flex items-center gap-6">
      <Link to="/" className="flex items-center gap-2 text-text">
        <Home size={20} className="text-accent" />
        <span className="font-semibold">My App</span>
      </Link>

      <nav className="flex gap-4">
        {links.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              isActive
                ? 'text-accent font-medium'
                : 'text-text-muted hover:text-text'
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="ml-auto flex items-center gap-3 text-text-muted">
        <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-text">
          <SiGithub size={20} />
        </a>
      </div>
    </header>
  )
}   