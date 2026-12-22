import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Calculator,
  CloudSun,
  Database,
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
    description: 'Decode aviation weather reports, explore forecasts and understand meteorological conditions.',
    to: '/weather',
    status: 'Coming soon'
  },
  {
    icon: Calculator,
    title: 'Flight Calculations',
    description: 'Access useful aviation calculations, unit conversions and mathematical references.',
    to: '/calculations',
    status: 'Coming soon'
  },
  {
    icon: Wind,
    title: 'Navigation Tools',
    description: 'Explore bearings, distances, coordinates and fundamental navigation concepts.',
    to: '/navigation',
    status: 'Coming soon'
  }
]

export default function Home() {
  return (
    <div className="w-full min-w-0 space-y-20 sm:space-y-24 lg:space-y-28">

      <section className="relative w-full min-h-[460px] sm:min-h-[540px] lg:min-h-[640px] flex items-center justify-center overflow-hidden">

        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{ backgroundImage: "url('/images/hero.png')" }}
        />

        <div className="absolute inset-0 bg-[#080F19]/35" />
        <div className="absolute inset-x-0 top-0 h-44 sm:h-56 bg-gradient-to-b from-[#111113] to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-44 sm:h-60 bg-gradient-to-t from-[#111113] to-transparent" />

        <div className="relative z-10 w-full max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 py-24 text-center">

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-semibold tracking-tight leading-[1.08] text-white">
            Aviation, made accessible.
          </h1>

          <p className="mt-7 max-w-3xl mx-auto text-base sm:text-lg lg:text-xl leading-relaxed text-white/80">
            Aviation tools, information and resources, brought together in one place.
            Built for enthusiasts, students and aviation professionals.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row justify-center gap-3">
            <Link
              to="/airports"
              className="group inline-flex items-center justify-center gap-2 rounded-lg bg-[#5781AA] px-8 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#6894BD] hover:-translate-y-0.5"
            >
              Explore airports
              <ArrowRight size={17} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            <Link
              to="/about"
              className="inline-flex items-center justify-center rounded-lg border border-white/25 bg-black/20 px-8 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-white/10"
            >
              About FlightHouse
            </Link>
          </div>

        </div>
      </section>

      <section className="w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-9">

        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight">
              Aviation resources
            </h2>
            <p className="mt-3 text-sm sm:text-base text-text-muted">
              Useful tools and information for every part of aviation.
            </p>
          </div>

          <span className="text-sm text-text-muted">
            1 resource available
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-5">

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
                tabIndex={available ? 0 : -1}
                className={`group flex flex-col min-w-0 min-h-[260px] rounded-xl border p-6 lg:p-7 transition-all duration-300 ${
                  available
                    ? 'border-white/10 bg-surface-alt hover:border-accent/50 hover:-translate-y-1'
                    : 'border-white/5 bg-surface-alt/60 opacity-65 cursor-default'
                }`}
              >

                <div className="flex items-center justify-between gap-3">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
                    <Icon size={23} strokeWidth={1.8} />
                  </div>

                  <span className={`rounded-md px-2.5 py-1 text-xs font-medium ${
                    available
                      ? 'bg-green-500/10 text-green-400'
                      : 'bg-white/5 text-text-muted'
                  }`}>
                    {feature.status}
                  </span>
                </div>

                <h3 className="mt-7 text-lg lg:text-xl font-semibold tracking-tight">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-text-muted">
                  {feature.description}
                </p>

                {available && (
                  <div className="mt-auto pt-7 flex items-center gap-2 text-sm font-medium text-accent">
                    Explore resource
                    <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                )}

              </Link>
            )
          })}

        </div>
      </section>

      <section className="w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">

        <div className="rounded-2xl border border-white/10 bg-surface-alt px-6 py-12 sm:px-12 sm:py-16 lg:px-20">

          <div className="flex flex-col items-center text-center max-w-3xl mx-auto">

            <div className="flex size-16 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-accent">
              <Plane size={30} strokeWidth={1.6} />
            </div>

            <h2 className="mt-7 text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight">
              Aviation belongs to everyone.
            </h2>

            <p className="mt-5 text-sm sm:text-base lg:text-lg leading-relaxed text-text-muted">
              FlightHouse is a free and open-source project built to make
              aviation information and useful tools accessible to everyone.
              No subscriptions. No paywalls. Just aviation.
            </p>

            <Link
              to="/about"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors hover:text-[#80A6CC]"
            >
              Learn more about FlightHouse
              <ArrowRight size={16} />
            </Link>

          </div>
        </div>
      </section>

    </div>
  )
}
