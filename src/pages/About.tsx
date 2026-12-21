import { Globe, Heart, Plane } from 'lucide-react'
import { SiGithub as Github } from '@icons-pack/react-simple-icons'

export default function About() {
  return (
    <div className="max-w-3xl mx-auto py-12 space-y-10">
      <div className="text-center space-y-4">
        <div className="mx-auto size-14 rounded-xl bg-accent/10 text-accent flex items-center justify-center">
          <Plane size={27} />
        </div>

        <h1 className="text-4xl font-bold">About FlightHouse</h1>

        <p className="text-text-muted leading-relaxed max-w-xl mx-auto">
          An independent aviation platform dedicated to making
          aviation information, tools and resources accessible to everyone.
        </p>
      </div>

      <div className="bg-surface-alt border border-white/5 rounded-xl p-6 sm:p-8 space-y-4">
        <h2 className="text-xl font-semibold">Our purpose</h2>
        <p className="text-sm text-text-muted leading-relaxed">
          FlightHouse was created to bring useful aviation resources
          together in a single, accessible platform. Whether you're
          a professional, student, flight simmer or simply an aviation
          enthusiast, FlightHouse aims to provide something useful.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {[
          { icon: Globe, title: 'Accessible', description: 'Available to aviation enthusiasts around the world.' },
          { icon: Heart, title: 'Free forever', description: 'No subscriptions or premium feature restrictions.' },
          { icon: Github, title: 'Open source', description: 'Transparent development and community contributions.' },
          { icon: Plane, title: 'Aviation focused', description: 'Built around useful aviation information and tools.' }
        ].map(item => {
          const Icon = item.icon

          return (
            <div key={item.title} className="bg-surface-alt border border-white/5 rounded-xl p-5 space-y-3">
              <Icon size={21} className="text-accent" />
              <h3 className="font-semibold">{item.title}</h3>
              <p className="text-sm text-text-muted leading-relaxed">
                {item.description}
              </p>
            </div>
          )
        })}
      </div>

      <p className="text-center text-xs text-text-muted">
        Developed by SoyGroup · FlightHouse © 2026
      </p>
    </div>
  )
}
