import { Link, NavLink } from 'react-router-dom'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { SiGithub as Github } from '@icons-pack/react-simple-icons'
import { useState } from 'react'
import { motion } from 'motion/react'

const links = [
  { label: 'Home', to: '/' },
  { label: 'Airports', to: '/airports' },
  { label: 'Weather', to: '/weather' },
  { label: 'Calculations', to: '/calculations' },
  { label: 'Navigation', to: '/navigation' },
  { label: 'About', to: '/about' }
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/[0.07] bg-[#111113]/95 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="relative flex h-[76px] items-center justify-between">

          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-3 shrink-0"
          >
            <div className="flex size-10 items-center justify-center rounded-xl bg-accent text-white">
              <span className="text-sm font-bold tracking-tight">FH</span>
            </div>

            <span className="text-lg font-bold tracking-tight text-text">
              FlightHouse
            </span>
          </Link>

          <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 rounded-xl border border-white/[0.07] bg-white/[0.025] p-1 lg:flex">
            {links.map(link => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `relative isolate rounded-lg px-3 xl:px-4 py-2.5 text-sm transition-colors duration-200 ${
                    isActive
                      ? 'text-white font-medium'
                      : 'text-text-muted hover:text-white'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-tab"
                        className="absolute inset-0 -z-10 rounded-lg bg-accent/20"
                        transition={{
                          type: 'spring',
                          stiffness: 380,
                          damping: 32
                        }}
                      />
                    )}

                    <span className="relative">{link.label}</span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="hidden md:flex items-center">
            <a
              href="https://github.com/SanityGuy/flighthouse"
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-2.5 rounded-lg border border-white/10 px-4 py-2.5 text-sm font-medium text-text-muted transition-all duration-200 hover:border-accent/40 hover:text-white"
              aria-label="FlightHouse on GitHub"
            >
              <Github size={17} />
              GitHub
              <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden flex size-10 items-center justify-center rounded-lg border border-white/10 text-text-muted transition-colors hover:bg-white/[0.05] hover:text-white"
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

        </div>
      </div>

      <div
        id="mobile-navigation"
        className={`grid md:hidden transition-[grid-template-rows] duration-300 ease-in-out ${
          menuOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        }`}
      >
        <div className="overflow-hidden">
          <nav className="border-t border-white/[0.07] bg-[#111113] px-5 sm:px-8 py-4">
            <div className="max-w-7xl mx-auto space-y-1">

              {links.map(link => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center justify-between rounded-lg px-4 py-3.5 text-sm transition-colors ${
                      isActive
                        ? 'bg-white/[0.07] text-white font-medium'
                        : 'text-text-muted hover:bg-white/[0.04] hover:text-white'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}

              <a
                href="https://github.com/SanityGuy/flighthouse"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-lg px-4 py-3.5 text-sm text-text-muted transition-colors hover:bg-white/[0.04] hover:text-white"
              >
                <Github size={17} />
                GitHub
                <ArrowUpRight size={14} className="ml-auto" />
              </a>

            </div>
          </nav>
        </div>
      </div>
    </header>
  )
}
