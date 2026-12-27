import { Link } from 'react-router-dom'
import type { Problem } from '../data/types'
import { problemContext, strategyById } from '../data'
import { useProgress } from '../lib/progress'
import { CheckIcon, Difficulty, StarIcon } from './ui'

export default function ProblemCard({ problem, showContext = true }: { problem: Problem; showContext?: boolean }) {
  const p = useProgress()
  const solved = p.problemsSolved.includes(problem.id)
  const starred = p.problemsStarred.includes(problem.id)
  return (
    <Link to={`/problems/${problem.id}`} className="card group flex items-start gap-3 p-4 transition hover:-translate-y-0.5 hover:shadow-md">
      <span
        className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border ${
          solved ? 'border-emerald-600 bg-emerald-600 text-white' : 'border-ink-900/20 text-transparent'
        }`}
        title={solved ? 'Solved' : 'Not solved yet'}
      >
        <CheckIcon className="h-3.5 w-3.5" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-2">
          <span className="font-semibold text-ink-950 group-hover:text-crimson">{problem.title}</span>
          {starred && <StarIcon filled className="h-3.5 w-3.5 text-gold" />}
        </span>
        {showContext && <span className="block text-xs text-ink-700/70">{problemContext(problem)}</span>}
        <span className="mt-2 flex flex-wrap items-center gap-2">
          <Difficulty level={problem.difficulty} />
          {problem.strategies.map((s) => (
            <span key={s} className="chip border-ink-900/10 bg-paper text-ink-700">
              {strategyById[s]?.name ?? s}
            </span>
          ))}
        </span>
      </span>
    </Link>
  )
}
