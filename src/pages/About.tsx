import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Globe2,
  Heart,
  Code2,
  Database,
  ShieldCheck
} from 'lucide-react'
import { SiGithub as Github } from '@icons-pack/react-simple-icons'

const principles = [
  {
    icon: Globe2,
    title: 'Open to everyone',
    description: 'Aviation resources should be accessible regardless of experience, background, or location.'
  },
  {
    icon: Heart,
    title: 'Free to use',
    description: 'FlightHouse is built to provide useful aviation resources without subscription barriers.'
  },
  {
    icon: Code2,
    title: 'Open source',
    description: 'Development is transparent, with an open approach to contributions and improvements.'
  },
  {
    icon: ShieldCheck,
    title: 'Built with purpose',
    description: 'Information and tools are designed with clarity, usability, and responsible use in mind.'
  }
]

const resources = [
  {
    icon: Database,
    title: 'Airport database',
    description: 'Explore airport information, identifiers, locations, and other available details.',
    to: '/airports',
    action: 'Explore airports'
  },
  {
    icon: Globe2,
    title: 'Aviation tools',
    description: 'A growing collection of tools designed to make aviation information easier to work with.',
    to: '/weather',
    action: 'Explore tools'
  }
]

export default function About() {
  return (
    <div className="w-full min-w-0 space-y-20 sm:space-y-24 lg:space-y-28 pb-16">
      <section className="relative w-full min-h-[460px] sm:min-h-[540px] lg:min-h-[620px] flex items-center justify-center overflow-hidden border-b border-white/[0.05]">

        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{ backgroundImage: "url('/images/heroabout.jpg')" }}
        />

        <div className="absolute inset-0 bg-[#080F19]/45" />

        <div className="absolute inset-x-0 top-0 h-44 sm:h-56 bg-gradient-to-b from-[#111113] to-transparent" />

        <div className="absolute inset-x-0 bottom-0 h-44 sm:h-60 bg-gradient-to-t from-[#111113] to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-24 text-center">
          <div className="max-w-4xl mx-auto">

            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-semibold tracking-tight leading-[1.08] text-white">
              Aviation resources,
              <span className="block text-accent mt-2">without boundaries.</span>
            </h1>

            <p className="mx-auto mt-7 max-w-2xl text-base sm:text-lg leading-relaxed text-white/80">
              FlightHouse is an independent aviation platform bringing
              information, tools, and resources together in one accessible place.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row justify-center gap-3">
              <a
                href="#section"
                className="group inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#6894BD] hover:-translate-y-0.5"
              >
                Read More
                <ArrowRight size={17} className="transition-transform duration-300 group-hover:translate-x-1" />
              </a>

              <a
                href="https://github.com/SanityGuy/flighthouse"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/[0.09]"
              >
                <Github size={17} />
                View on GitHub
              </a>
            </div>

          </div>
        </div>
      </section>

      <section id="section" className="scroll-mt-24 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-20 items-start">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">
              The idea
            </p>
            <h2 className="mt-4 text-3xl sm:text-4xl font-semibold tracking-tight text-white">
              Made for people who love aviation.
            </h2>
          </div>

          <div className="space-y-5 text-text-muted leading-relaxed">
            <p>
              Aviation involves a huge amount of information, from airport
              identifiers and weather reports to calculations and navigation.
              Finding the right resources shouldn't be unnecessarily difficult.
            </p>
            <p>
              FlightHouse aims to bring useful aviation resources into a
              straightforward, accessible platform. Whether you're a pilot,
              student, flight simmer, aviation professional, or enthusiast,
              there's room for you here.
            </p>
            <p>
              The platform is developed by SoyGroup with a focus on practical
              tools, clear presentation, and continuous improvement.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="mb-9 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">
            What we believe
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-white">
            The principles behind FlightHouse.
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {principles.map(item => {
            const Icon = item.icon

            return (
              <div
                key={item.title}
                className="group rounded-xl border border-white/[0.07] bg-surface-alt p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/30"
              >
                <div className="mb-7 flex size-11 items-center justify-center rounded-lg bg-accent/10 text-accent">
                  <Icon size={21} />
                </div>

                <h3 className="text-lg font-semibold text-white">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-text-muted">
                  {item.description}
                </p>
              </div>
            )
          })}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="mb-9 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">
            Explore
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-white">
            Discover what's available.
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {resources.map(item => {
            const Icon = item.icon

            return (
              <Link
                key={item.title}
                to={item.to}
                className="group flex flex-col justify-between min-h-56 rounded-xl border border-white/[0.07] bg-surface-alt p-7 transition-all duration-300 hover:-translate-y-1 hover:border-accent/30"
              >
                <div>
                  <div className="flex size-11 items-center justify-center rounded-lg bg-accent/10 text-accent">
                    <Icon size={21} />
                  </div>

                  <h3 className="mt-6 text-xl font-semibold text-white">
                    {item.title}
                  </h3>

                  <p className="mt-2 max-w-md text-sm leading-relaxed text-text-muted">
                    {item.description}
                  </p>
                </div>

                <div className="mt-7 flex items-center gap-2 text-sm font-medium text-accent">
                  {item.action}
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            )
          })}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="rounded-2xl border border-white/[0.07] bg-surface-alt p-8 sm:p-12 lg:p-14">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                Built in the open. Made for aviation.
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-text-muted">
                FlightHouse is an evolving project. Explore the source code,
                follow development, and help shape what comes next.
              </p>
            </div>

            <a
              href="https://github.com/SanityGuy/flighthouse"
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-white/10 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-accent/40 hover:bg-white/[0.04]"
            >
              <Github size={18} />
              Visit GitHub
              <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>

      <p className="px-5 text-center text-xs text-text-muted">
        Developed by SoyGroup · FlightHouse © 2026
      </p>
    </div>
  )
}
