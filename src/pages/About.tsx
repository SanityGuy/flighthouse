export default function About() {
  return (
    <div className="space-y-6 max-w-2xl">
      <h1 className="text-3xl font-bold text-text">About</h1>
      <p className="text-text-muted leading-relaxed">
        Placeholder paragraph. Write a brief overview of your project, team,
        or mission here.
      </p>
      <p className="text-text-muted leading-relaxed">
        Second paragraph for additional context. This is just filler text to
        demonstrate spacing and readability on a dark background.
      </p>

      <div className="bg-surface-alt rounded-lg p-5 border border-white/5">
        <h3 className="font-medium text-text mb-2">Quick Facts</h3>
        <ul className="text-sm text-text-muted space-y-1">
          <li>Built with React + Vite</li>
          <li>Styled with Tailwind CSS v4</li>
          <li>Routed with React Router</li>
        </ul>
      </div>
    </div>
  )
}   