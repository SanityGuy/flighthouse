import { useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import Papa from 'papaparse'
import {
  Search,
  Plane,
  MapPin,
  Database,
  LoaderCircle,
  ArrowUp,
  ArrowDown,
  X,
  Globe2
} from 'lucide-react'

type Airport = {
  id: string
  ident: string
  type: string
  name: string
  latitude_deg: string
  longitude_deg: string
  elevation_ft: string
  continent: string
  iso_country: string
  iso_region: string
  municipality: string
  scheduled_service: string
  icao_code: string
  iata_code: string
  gps_code: string
  local_code: string
  home_link: string
  wikipedia_link: string
  keywords: string
}

const airportTypes = [
  { value: 'all', label: 'All airport types' },
  { value: 'large_airport', label: 'Large airports' },
  { value: 'medium_airport', label: 'Medium airports' },
  { value: 'small_airport', label: 'Small airports' },
  { value: 'heliport', label: 'Heliports' },
  { value: 'seaplane_base', label: 'Seaplane bases' }
]

const formatType = (value: string) =>
  value.replaceAll('_', ' ').replace(/\b\w/g, char => char.toUpperCase())

export default function AirportDatabase() {
  const [airports, setAirports] = useState<Airport[]>([])
  const [search, setSearch] = useState('')
  const [type, setType] = useState('all')
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadAirports() {
      try {
        setLoading(true)
        setError('')

        const response = await fetch('/data/airports.csv')

        if (!response.ok) {
          throw new Error(`Failed to load airport database: HTTP ${response.status}`)
        }

        const csv = await response.text()

        const results = Papa.parse<Airport>(csv, {
          header: true,
          skipEmptyLines: true
        })

        if (results.errors.length > 0) {
          console.warn('CSV parsing warnings:', results.errors.slice(0, 5))
        }

        const validAirports = results.data.filter(
          airport => airport.name?.trim() && airport.ident?.trim()
        )

        if (validAirports.length === 0) {
          throw new Error('The airport database is empty.')
        }

        setAirports(validAirports)
      } catch (err) {
        console.error('Airport database error:', err)

        setError(
          err instanceof Error
            ? err.message
            : 'An unexpected error occurred.'
        )
      } finally {
        setLoading(false)
      }
    }

    loadAirports()
  }, [])

  const filteredAirports = useMemo(() => {
    const query = search.trim().toLowerCase()

    return airports
      .filter(airport => {
        const matchesType = type === 'all' || airport.type === type

        const matchesSearch = !query || [
          airport.name,
          airport.ident,
          airport.icao_code,
          airport.iata_code,
          airport.gps_code,
          airport.municipality,
          airport.iso_country,
          airport.iso_region
        ].some(value => value?.toLowerCase().includes(query))

        return matchesType && matchesSearch
      })
      .sort((a, b) => {
        const comparison = a.name.localeCompare(b.name)
        return sortOrder === 'asc' ? comparison : -comparison
      })
  }, [airports, search, type, sortOrder])

  const displayedAirports = filteredAirports.slice(0, 10)
  const hasFilters = search.trim().length > 0 || type !== 'all'

  function clearFilters() {
    setSearch('')
    setType('all')
  }

  function toggleSort() {
    setSortOrder(current => current === 'asc' ? 'desc' : 'asc')
  }

  return (
    <div className="w-full min-w-0 space-y-12 sm:space-y-16 pb-16">
      <section className="border-b border-white/[0.05]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
            <div className="max-w-3xl">

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-white">
                Airport database
              </h1>

              <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-text-muted">
                Explore airports and airfields around the world.
                Search by airport name, location, ICAO, or IATA identifier.
              </p>
            </div>

            <div className="flex items-center gap-3 text-sm text-text-muted">
              <Globe2 size={18} className="text-accent" />
              Worldwide coverage
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <StatCard
            icon={<Database size={19} />}
            label="Database records"
            value={loading ? '...' : airports.length.toLocaleString()}
          />

          <StatCard
            icon={<Plane size={19} />}
            label="Matching airports"
            value={loading ? '...' : filteredAirports.length.toLocaleString()}
          />

          <StatCard
            icon={<MapPin size={19} />}
            label="Data provider"
            value="OurAirports"
          />
        </div>

        <div className="rounded-xl border border-white/[0.07] bg-surface-alt p-4 sm:p-6 space-y-5">
          <div>
            <label htmlFor="airport-search" className="mb-2 block text-sm font-medium text-white">
              Search airports
            </label>

            <div className="relative">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted"
              />

              <input
                id="airport-search"
                type="search"
                value={search}
                onChange={event => setSearch(event.target.value)}
                placeholder="Airport name, ICAO, IATA, city or country..."
                className="w-full rounded-lg border border-white/10 bg-surface py-3.5 pl-11 pr-11 text-sm text-white outline-none transition-colors placeholder:text-text-muted/70 focus:border-accent"
              />

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-md text-text-muted transition-colors hover:bg-white/[0.06] hover:text-white"
                >
                  <X size={16} />
                </button>
              )}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <select
              value={type}
              onChange={event => setType(event.target.value)}
              aria-label="Filter by airport type"
              className="w-full sm:w-auto rounded-lg border border-white/10 bg-surface px-4 py-3 text-sm text-white outline-none transition-colors focus:border-accent"
            >
              {airportTypes.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>

            {hasFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex items-center justify-center gap-2 rounded-lg px-3 py-3 text-sm text-text-muted transition-colors hover:bg-white/[0.04] hover:text-white"
              >
                <X size={15} />
                Clear filters
              </button>
            )}

            <div className="sm:ml-auto text-sm text-text-muted">
              {loading ? 'Loading records...' : (
                <>
                  Showing <span className="font-medium text-white">{displayedAirports.length}</span>
                  {' '}of <span className="font-medium text-white">{filteredAirports.length.toLocaleString()}</span>
                </>
              )}
            </div>
          </div>
        </div>

        {loading ? (
          <div className="flex min-h-72 flex-col items-center justify-center gap-4 rounded-xl border border-white/[0.07] bg-surface-alt text-text-muted">
            <LoaderCircle size={28} className="animate-spin text-accent" />
            <p className="text-sm">Loading worldwide airport database...</p>
          </div>
        ) : error ? (
          <div className="rounded-xl border border-red-400/15 bg-red-400/[0.05] p-6">
            <h2 className="font-semibold text-red-300">Unable to load airports</h2>
            <p className="mt-2 text-sm text-red-300/70">{error}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-5 rounded-lg border border-red-400/20 px-4 py-2 text-sm text-red-200 transition-colors hover:bg-red-400/10"
            >
              Reload page
            </button>
          </div>
        ) : filteredAirports.length === 0 ? (
          <div className="flex min-h-72 flex-col items-center justify-center rounded-xl border border-white/[0.07] bg-surface-alt px-6 text-center">
            <div className="flex size-12 items-center justify-center rounded-xl bg-white/[0.04] text-text-muted">
              <Search size={22} />
            </div>
            <h2 className="mt-5 text-lg font-semibold text-white">No airports found</h2>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-text-muted">
              Try a different airport name, identifier, location, or filter.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-5 text-sm font-medium text-accent transition-colors hover:text-white"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          <div className="overflow-hidden rounded-xl border border-white/[0.07]">
            <div className="flex flex-col gap-3 border-b border-white/[0.07] bg-surface-alt px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="font-semibold text-white">Airport results</h2>
                <p className="mt-1 text-xs text-text-muted">
                  {hasFilters ? 'Filtered database results' : 'Browse the worldwide database'}
                </p>
              </div>

              <button
                type="button"
                onClick={toggleSort}
                className="inline-flex items-center gap-2 self-start rounded-lg border border-white/10 px-3 py-2 text-xs font-medium text-text-muted transition-colors hover:border-accent/40 hover:text-white sm:self-auto"
              >
                {sortOrder === 'asc' ? <ArrowUp size={14} /> : <ArrowDown size={14} />}
                Name: {sortOrder === 'asc' ? 'A to Z' : 'Z to A'}
              </button>
            </div>

            <div className="hidden overflow-x-auto md:block">
              <table className="w-full text-left text-sm">
                <thead className="bg-white/[0.025] text-xs uppercase tracking-wider text-text-muted">
                  <tr>
                    <th className="px-5 py-4 font-medium">Airport</th>
                    <th className="px-5 py-4 font-medium">ICAO</th>
                    <th className="px-5 py-4 font-medium">IATA</th>
                    <th className="px-5 py-4 font-medium">Location</th>
                    <th className="px-5 py-4 font-medium">Elevation</th>
                    <th className="px-5 py-4 font-medium">Type</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-white/[0.05]">
                  {displayedAirports.map(airport => (
                    <tr
                      key={airport.id}
                      className="transition-colors hover:bg-white/[0.025]"
                    >
                      <td className="min-w-56 px-5 py-4">
                        <p className="font-medium text-white">{airport.name}</p>
                        <p className="mt-1 font-mono text-xs text-text-muted">{airport.ident}</p>
                      </td>

                      <td className="px-5 py-4 font-mono text-text-muted">
                        {airport.icao_code || '—'}
                      </td>

                      <td className="px-5 py-4 font-mono text-text-muted">
                        {airport.iata_code || '—'}
                      </td>

                      <td className="px-5 py-4 text-text-muted">
                        {airport.municipality || airport.iso_country || '—'}
                      </td>

                      <td className="whitespace-nowrap px-5 py-4 tabular-nums text-text-muted">
                        {airport.elevation_ft
                          ? `${Number(airport.elevation_ft).toLocaleString()} ft`
                          : '—'}
                      </td>

                      <td className="whitespace-nowrap px-5 py-4">
                        <span className="rounded-md bg-white/[0.05] px-2.5 py-1.5 text-xs text-text-muted">
                          {formatType(airport.type)}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="divide-y divide-white/[0.05] md:hidden">
              {displayedAirports.map(airport => (
                <div key={airport.id} className="space-y-4 bg-surface-alt p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <h3 className="font-semibold leading-snug text-white">
                        {airport.name}
                      </h3>
                      <p className="mt-1 font-mono text-xs text-text-muted">
                        {airport.ident}
                      </p>
                    </div>

                    <span className="shrink-0 rounded-md bg-white/[0.05] px-2 py-1 text-[11px] text-text-muted">
                      {formatType(airport.type)}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-text-muted">ICAO</p>
                      <p className="mt-1 font-mono text-sm text-white">
                        {airport.icao_code || '—'}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-text-muted">IATA</p>
                      <p className="mt-1 font-mono text-sm text-white">
                        {airport.iata_code || '—'}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-text-muted">Location</p>
                      <p className="mt-1 text-sm text-white">
                        {airport.municipality || airport.iso_country || '—'}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-text-muted">Elevation</p>
                      <p className="mt-1 text-sm tabular-nums text-white">
                        {airport.elevation_ft
                          ? `${Number(airport.elevation_ft).toLocaleString()} ft`
                          : '—'}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-white/[0.07] bg-surface-alt px-5 py-4 text-center text-xs text-text-muted">
              Displaying up to 10 results. Refine your search to find more specific airports.
            </div>
          </div>
        )}

        <div className="flex flex-col gap-2 border-t border-white/[0.05] pt-5 text-xs leading-relaxed text-text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            Data provided by OurAirports. Records may be incomplete or outdated.
          </p>
          <p>
            Not intended for operational flight planning.
          </p>
        </div>
      </section>
    </div>
  )
}

function StatCard({
  icon,
  label,
  value
}: {
  icon: ReactNode
  label: string
  value: string
}) {
  return (
    <div className="rounded-xl border border-white/[0.07] bg-surface-alt p-5 transition-colors hover:border-white/[0.12]">
      <div className="mb-5 flex size-10 items-center justify-center rounded-lg bg-accent/10 text-accent">
        {icon}
      </div>

      <p className="text-sm text-text-muted">{label}</p>
      <p className="mt-1 text-2xl font-semibold tracking-tight text-white">
        {value}
      </p>
    </div>
  )
}
