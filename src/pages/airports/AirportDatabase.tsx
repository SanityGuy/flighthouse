import { useEffect, useState } from 'react'
import Papa from 'papaparse'
import {
  Search,
  Plane,
  MapPin,
  Database,
  LoaderCircle,
  ArrowUpDown
} from 'lucide-react'

type Airport = {
    id: string;
    ident: string;
    type: string;
    name: string;
    latitude_deg: string;
    longitude_deg: string;
    elevation_ft: string;
    continent: string;
    iso_country: string;
    iso_region: string;
    municipality: string;
    scheduled_service: string;
    icao_code: string;
    iata_code: string;
    gps_code: string;
    local_code: string;
    home_link: string;
    wikipedia_link: string;
    keywords: string;
};

const airportTypes = [
  { value: 'all', label: 'All airports' },
  { value: 'large_airport', label: 'Large airports' },
  { value: 'medium_airport', label: 'Medium airports' },
  { value: 'small_airport', label: 'Small airports' },
  { value: 'heliport', label: 'Heliports' },
  { value: 'seaplane_base', label: 'Seaplane bases' }
]

export default function AirportDatabase() {
  const [airports, setAirports] = useState<Airport[]>([])
  const [search, setSearch] = useState('')
  const [type, setType] = useState('all')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const hasInput = search.trim().length > 0;   

  
    useEffect(() => {
    async function loadAirports() {
        try {
        setLoading(true)
        setError('')

        const response = await fetch('/data/airports.csv')

        if (!response.ok) {
            throw new Error(
            `Failed to load airports.csv: HTTP ${response.status}`
            )
        }

        const csv = await response.text()

        const results = Papa.parse<Airport>(csv, {
            header: true,
            skipEmptyLines: true
        })

        if (results.errors.length > 0) {
            console.warn('CSV parsing warnings:', results.errors.slice(0, 5))
        }

        if (results.data.length === 0) {
            throw new Error('The airport dataset is empty.')
        }

        setAirports(results.data.filter(
            airport => airport.name && airport.ident
        ))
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


  const filteredAirports = airports.filter((airport) => {
    const query = search.toLowerCase();

    return [
        airport.name,
        airport.ident,
        airport.icao_code,
        airport.iata_code,
        airport.gps_code,
        airport.municipality,
        airport.iso_country
    ].some(value => value?.toLowerCase().includes(query));
});

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div className="space-y-3">

        <div>
          <h1 className="text-3xl font-bold">
            Airport Database
          </h1>
          <p className="text-text-muted mt-2">
            Explore airports and airfields from around the world.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          icon={<Database size={19} />}
          label="Total records"
          value={loading ? '...' : airports.length.toLocaleString()}
        />
        <StatCard
          icon={<Plane size={19} />}
          label="Search results"
          value={!hasInput ? 'None' : filteredAirports.length.toLocaleString()}
        />
        <StatCard
          icon={<MapPin size={19} />}
          label="Data source"
          value="OurAirports"
        />
      </div>

      <div className="bg-surface-alt border border-white/5 rounded-xl p-4 space-y-4">
        <div className="relative">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted"
          />
          <input
            value={search}
            onChange={event => setSearch(event.target.value)}
            placeholder="Search airport name, ICAO, IATA, city or country..."
            className="w-full bg-surface border border-white/10 rounded-lg pl-10 pr-4 py-3 outline-none focus:border-accent"
          />
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <select
            value={type}
            onChange={event => setType(event.target.value)}
            className="bg-surface border border-white/10 rounded-lg px-3 py-2.5 outline-none"
          >
            {airportTypes.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          <div className="text-sm text-text-muted flex items-center gap-2 sm:ml-auto">
            <ArrowUpDown size={15} />
            <p className="text-sm text-text-muted">
                Showing {Math.min(filteredAirports.length, 10)} of {filteredAirports.length} airports
            </p>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center items-center py-20 gap-3 text-text-muted">
          <LoaderCircle className="animate-spin" />
          Loading worldwide airport database...
        </div>
      ) : error ? (
        <div className="text-red-400 bg-red-400/5 border border-red-400/10 rounded-xl p-5">
          {error}
        </div>
      ) : filteredAirports.length === 0 ? (
        <div className="text-center py-20 text-text-muted">
          No airports found.
        </div>
      ) : (
        <div className="border border-white/5 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-surface-alt text-text-muted">
                <tr>
                  <th className="px-5 py-4 font-medium">Airport</th>
                  <th className="px-5 py-4 font-medium">ICAO</th>
                  <th className="px-5 py-4 font-medium">IATA</th>
                  <th className="px-5 py-4 font-medium">Location</th>
                  <th className="px-5 py-4 font-medium">Elevation</th>
                  <th className="px-5 py-4 font-medium">Type</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-white/5">
                {filteredAirports.slice(0, 10).map(airport => (
                  <tr
                    key={airport.id}
                    className="hover:bg-white/[0.025] transition-colors"
                  >
                    <td className="px-5 py-4 min-w-56">
                      <p className="font-medium text-text">
                        {airport.name}
                      </p>
                      <p className="text-xs text-text-muted mt-1">
                        {airport.ident}
                      </p>
                    </td>

                    <td className="px-5 py-4 font-mono">
                      {airport.icao_code || '—'}
                    </td>

                    <td className="px-5 py-4 font-mono">
                      {airport.iata_code || '—'}
                    </td>

                    <td className="px-5 py-4">
                      {airport.municipality || airport.iso_country || '—'}
                    </td>

                    <td className="px-5 py-4 tabular-nums">
                      {airport.elevation_ft
                        ? `${Number(airport.elevation_ft).toLocaleString()} ft`
                        : '—'}
                    </td>

                    <td className="px-5 py-4 capitalize whitespace-nowrap">
                      {airport.type.replaceAll('_', ' ')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <p className="text-xs text-text-muted">
        Data provided by OurAirports. Records may be incomplete or outdated.
        Not intended for operational flight planning.
      </p>
    </div>
  )
}

function StatCard({
  icon,
  label,
  value
}: {
  icon: React.ReactNode
  label: string
  value: string
}) {
  return (
    <div className="bg-surface-alt border border-white/5 rounded-xl p-5">
      <div className="text-accent mb-3">{icon}</div>
      <p className="text-sm text-text-muted">{label}</p>
      <p className="text-xl font-semibold mt-1">{value}</p>
    </div>
  )
}
