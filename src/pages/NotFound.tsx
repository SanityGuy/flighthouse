import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="w-full min-w-0 space-y-20 sm:space-y-24 lg:space-y-28">
      <section className="relative w-full min-h-[550px] sm:min-h-[650px] flex items-center justify-center overflow-hidden">

        <div
          className="absolute inset-0 bg-cover bg-center opacity-60"
          style={{ backgroundImage: "url('/images/hero404.jpg')" }}
        />

        <div className="absolute inset-0 bg-[#080F19]/35" />
        <div className="absolute inset-x-0 top-0 h-44 sm:h-56 bg-gradient-to-b from-[#111113] to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-44 sm:h-60 bg-gradient-to-t from-[#111113] to-transparent" />

        <div className="relative z-10 w-full max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 py-24 text-center">

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-semibold tracking-tight leading-[1.08] text-white">
            404 | Page not found
          </h1>

          <p className="mt-7 max-w-3xl mx-auto text-base sm:text-lg lg:text-xl leading-relaxed text-white/80">
            The page you're looking for doesn't exist or has been moved to a different location. Please check the URL or return to the homepage.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row justify-center gap-3">
            <Link
              to="/"
              className="group inline-flex items-center justify-center gap-2 rounded-lg bg-[#5781AA] px-8 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#6894BD] hover:-translate-y-0.5"
            >
              Return to Homepage
              <ArrowRight size={17} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>

        </div>
      </section>
    </div>
  )
}   