import { ArrowRight } from 'lucide-react'

export default function Home() {
  return (
    <div className="space-y-8 max-w-2xl">
      <h1 className="text-4xl font-bold text-text">
        Welcome to <span className="text-accent">FlightHouse</span>
      </h1>
      <p className="text-text-muted leading-relaxed">
        This is a placeholder home page. Replace this content with your actual
        landing copy, hero section, or feature grid.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-surface-alt rounded-lg p-5 border border-white/5">
          <h3 className="font-medium text-text mb-1">Feature One</h3>
          <p className="text-sm text-text-muted">
            Short description goes here.
          </p>
        </div>
        <div className="bg-surface-alt rounded-lg p-5 border border-white/5">
          <h3 className="font-medium text-text mb-1">Feature Two</h3>
          <p className="text-sm text-text-muted">
            Short description goes here.
          </p>
        </div>
      </div>

      <a href="#" className="inline-flex items-center gap-2 text-accent hover:underline">
        Get started <ArrowRight size={16} />
      </a>
    </div>
  )
}   