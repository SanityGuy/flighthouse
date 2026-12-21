import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="flex flex-col items-center gap-4 py-24 text-center">
      <p className="text-7xl font-bold text-accent">404</p>
      <h1 className="text-xl font-medium text-text">Page not found</h1>
      <p className="text-text-muted max-w-sm">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Link
        to="/"
        className="mt-2 inline-flex items-center gap-2 text-accent hover:underline"
      >
        <ArrowLeft size={16} /> Back home
      </Link>
    </div>
  )
}   