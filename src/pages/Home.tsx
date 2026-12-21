import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Calculator,
  CloudSun,
  Database,
  Globe2,
  Plane,
  Wind
} from 'lucide-react'

const features = [
  {
    icon: Database,
    title: 'Airport Database',
    description: 'Explore airports worldwide, including identifiers, locations, elevations and runway information.',
    to: '/airports',
    status: 'Available'
  },
  {
    icon: CloudSun,
    title: 'Weather & METAR',
    description: 'Understand aviation weather reports, forecasts and meteorological information.',
    to: '/weather',
    status: 'Coming soon'
  },
  {
    icon: Calculator,
    title: 'Flight Calculations',
    description: 'Useful aviation calculations, conversions and mathematical references.',
    to: '/calculations',
    status: 'Coming soon'
  },
  {
    icon: Wind,
    title: 'Navigation Tools',
    description: 'Explore navigation concepts, bearings, distances and coordinate conversions.',
    to: '/navigation',
    status: 'Coming soon'
  }
]

export default function Home() {
  return (
    <div className="max-w-5xl mx-auto space-y-16">
      <section className="text-center py-12 sm:py-20 space-y-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/10 px-3 py-1.5 text-xs text-accent font-medium">
          <Globe2 size={14} />
          FREE & OPEN SOURCE AVIATION PLATFORM
        </div>

        <div className="space-y-4">
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight">
            Aviation, made{' '}
            <span className="text-accent">accessible.</span>
          </h1>

          <p className="max-w-2xl mx-auto text-text-muted leading-relaxed text-base sm:text-lg">
            FlightHouse brings together aviation tools, information
            and resources in one place. Built for pilots, students,
            flight simmers and aviation enthusiasts.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
          <Link
            to="/airports"
            className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent/90 text-white rounded-lg px-5 py-3 text-sm font-medium transition-colors"
          >
            Explore airports
            <ArrowRight size={17} />
          </Link>

          <Link
            to="/about"
            className="inline-flex items-center justify-center border border-white/10 hover:bg-white/5 rounded-lg px-5 py-3 text-sm font-medium transition-colors"
          >
            About FlightHouse
          </Link>
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs text-accent font-semibold tracking-wider uppercase mb-2">
              Explore the platform
            </p>
            <h2 className="text-2xl font-semibold">
              Aviation resources
            </h2>
          </div>

          <span className="text-xs text-text-muted hidden sm:block">
            More tools coming soon
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {features.map(feature => {
            const Icon = feature.icon
            const available = feature.status === 'Available'

            return (
              <Link
                key={feature.title}
                to={available ? feature.to : '#'}
                onClick={event => {
                  if (!available) event.preventDefault()
                }}
                aria-disabled={!available}
                className={`group border border-white/5 bg-surface-alt rounded-xl p-6 transition-all ${
                  available
                    ? 'hover:border-accent/40 hover:bg-white/[0.025]'
                    : 'opacity-70 cursor-default'
                }`}
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="bg-accent/10 text-accent rounded-lg p-2.5">
                    <Icon size={21} />
                  </div>

                  <span className={`text-xs px-2.5 py-1 rounded-full ${
                    available
                      ? 'bg-green-500/10 text-green-400'
                      : 'bg-white/5 text-text-muted'
                  }`}>
                    {feature.status}
                  </span>
                </div>

                <h3 className="font-semibold text-lg mb-2">
                  {feature.title}
                </h3>

                <p className="text-sm text-text-muted leading-relaxed">
                  {feature.description}
                </p>

                {available && (
                  <div className="flex items-center gap-2 text-accent text-sm mt-5 font-medium">
                    Explore
                    <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                )}
              </Link>
            )
          })}
        </div>
      </section>

      <section className="border border-white/5 bg-surface-alt rounded-xl p-7 sm:p-9 text-center space-y-4">
        <div className="mx-auto bg-accent/10 text-accent rounded-full size-12 flex items-center justify-center">
          <Plane size={23} />
        </div>

        <h2 className="text-xl font-semibold">
          Built for everyone who loves aviation.
        </h2>

        <p className="text-sm text-text-muted max-w-xl mx-auto leading-relaxed">
          FlightHouse is a free and open-source project.
          No subscriptions, no paywalls. Just useful aviation resources
          accessible to everyone.
        </p>
      </section>
    </div>
  )
}
