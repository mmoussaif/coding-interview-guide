import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { problemsOfStrategy, strategies } from '../data'
import type { Strategy } from '../data/types'
import { Rich } from '../components/Rich'
import ProblemCard from '../components/ProblemCard'
import { SectionTitle } from '../components/ui'

function StrategyCard({ s, highlighted }: { s: Strategy; highlighted: boolean }) {
  const [showSolution, setShowSolution] = useState(false)
  const probs = problemsOfStrategy(s.id)
  return (
    <section id={s.id} className={`card scroll-mt-24 p-6 transition ${highlighted ? 'ring-2 ring-crimson/40' : ''}`}>
      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
        <h2 className="font-display text-2xl font-semibold text-ink-950">{s.name}</h2>
        <span className="text-sm italic text-crimson">{s.oneLiner}</span>
      </div>
      <Rich text={s.idea} className="mt-3 text-ink-900/90" />

      <div className="mt-4 flex flex-wrap gap-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-ink-700/70">Reach for it when:</span>
        {s.signals.map((sig) => (
          <span key={sig} className="chip border-gold/40 bg-gold/10 text-ink-900">
            {sig}
          </span>
        ))}
      </div>

      <div className="mt-5 rounded-2xl bg-paper p-5">
        <div className="text-xs font-semibold uppercase tracking-wider text-ink-700/70">Quick example</div>
        <Rich text={s.example.problem} className="mt-1 text-ink-950" />
        {showSolution ? (
          <div className="fade-up mt-3 border-t border-ink-900/10 pt-3">
            <Rich text={s.example.solution} className="text-ink-900/90" />
          </div>
        ) : (
          <button onClick={() => setShowSolution(true)} className="mt-3 text-sm font-semibold text-crimson hover:underline">
            Show solution
          </button>
        )}
      </div>

      {probs.length > 0 && (
        <div className="mt-5">
          <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-ink-700/70">Practise this strategy ({probs.length})</div>
          <div className="grid gap-3 md:grid-cols-2">
            {probs.slice(0, 4).map((pr) => (
              <ProblemCard key={pr.id} problem={pr} />
            ))}
          </div>
        </div>
      )}
    </section>
  )
}

export default function Strategies() {
  const { hash } = useLocation()
  const target = hash.replace('#', '')

  useEffect(() => {
    if (!target) return
    const t = setTimeout(() => document.getElementById(target)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50)
    return () => clearTimeout(t)
  }, [target])

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <SectionTitle eyebrow="Toolkit" title="Problem-solving strategies">
        Knowing theorems is not enough: problem solvers recognize patterns and know which tool to try first. These heuristics come from Pólya, Engel and
        Zeitz, and they work from olympiads to X-ENS oral exams to research.
      </SectionTitle>

      <div className="grid gap-8 lg:grid-cols-[220px_1fr]">
        <aside className="hidden lg:block">
          <nav className="sticky top-24 space-y-0.5 text-sm">
            {strategies.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                onClick={(e) => {
                  e.preventDefault()
                  document.getElementById(s.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                }}
                className={`block rounded-lg px-3 py-1.5 hover:bg-ink-900/5 ${target === s.id ? 'font-semibold text-crimson' : 'text-ink-700/80'}`}
              >
                {s.name}
              </a>
            ))}
          </nav>
        </aside>
        <div className="min-w-0 space-y-6">
          {strategies.map((s) => (
            <StrategyCard key={s.id} s={s} highlighted={target === s.id} />
          ))}
        </div>
      </div>
    </div>
  )
}
