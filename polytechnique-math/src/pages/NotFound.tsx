import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <div className="font-display text-6xl font-semibold text-crimson">∅</div>
      <h1 className="mt-4 font-display text-2xl font-semibold text-ink-950">This page is the empty set</h1>
      <p className="mt-2 text-ink-700/80">It contains no elements. Let’s go back somewhere with more structure.</p>
      <Link to="/" className="btn-primary mt-6">
        Back home
      </Link>
    </div>
  )
}
