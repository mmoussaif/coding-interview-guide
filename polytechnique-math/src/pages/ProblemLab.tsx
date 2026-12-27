import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { difficultyLabel, OLYMPIAD_MODULE, problemContext, problems, stageOfProblem, stages, strategies, strategyById } from '../data'
import { useProgress } from '../lib/progress'
import ProblemCard from '../components/ProblemCard'
import { ProgressBar, SectionTitle } from '../components/ui'

type Status = 'all' | 'unsolved' | 'solved' | 'starred'

const selectClass =
  'rounded-xl border border-ink-900/15 bg-white px-3 py-2 text-sm text-ink-950 shadow-sm outline-none focus:border-crimson/50 focus:ring-2 focus:ring-crimson/15'

export default function ProblemLab() {
  const p = useProgress()
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [stage, setStage] = useState('all')
  const [difficulty, setDifficulty] = useState(0)
  const [strategy, setStrategy] = useState('all')
  const [status, setStatus] = useState<Status>('all')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return problems.filter((pr) => {
      if (stage !== 'all' && stageOfProblem(pr) !== stage) return false
      if (difficulty && pr.difficulty !== difficulty) return false
      if (strategy !== 'all' && !pr.strategies.includes(strategy)) return false
      if (status === 'solved' && !p.problemsSolved.includes(pr.id)) return false
      if (status === 'unsolved' && p.problemsSolved.includes(pr.id)) return false
      if (status === 'starred' && !p.problemsStarred.includes(pr.id)) return false
      if (q && !`${pr.title} ${problemContext(pr)} ${pr.statement} ${pr.strategies.map((id) => strategyById[id]?.name).join(' ')}`.toLowerCase().includes(q))
        return false
      return true
    })
  }, [query, stage, difficulty, strategy, status, p.problemsSolved, p.problemsStarred])

  const solvedCount = p.problemsSolved.filter((id) => problems.some((x) => x.id === id)).length

  const randomUnsolved = () => {
    const pool = filtered.filter((x) => !p.problemsSolved.includes(x.id))
    const list = pool.length ? pool : filtered
    if (list.length) navigate(`/problems/${list[Math.floor(Math.random() * list.length)].id}`)
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <SectionTitle eyebrow="Problem Lab" title="Practise like a problem solver">
        Every problem comes with a ladder of hints, a complete solution and the lesson to keep. Difficulty goes from warm-ups to X-ENS oral level and
        olympiad-style problems.
      </SectionTitle>

      <div className="card mb-6 grid gap-6 p-5 md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <div className="mb-1 flex justify-between text-sm">
            <span className="font-semibold text-ink-950">Overall progress</span>
            <span className="text-ink-700/70">
              {solvedCount}/{problems.length} solved · {p.problemsStarred.length} starred
            </span>
          </div>
          <ProgressBar value={solvedCount / problems.length} />
        </div>
        <button onClick={randomUnsolved} className="btn-accent">
          Random unsolved problem
        </button>
      </div>

      <div className="mb-6 flex flex-wrap gap-3">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search problems..."
          className={`${selectClass} min-w-[200px] flex-1`}
          aria-label="Search problems"
        />
        <select value={stage} onChange={(e) => setStage(e.target.value)} className={selectClass} aria-label="Stage">
          <option value="all">All stages</option>
          {stages.map((s) => (
            <option key={s.id} value={s.id}>
              {s.order}. {s.short}
            </option>
          ))}
          <option value={OLYMPIAD_MODULE}>Problem-solving track</option>
        </select>
        <select value={difficulty} onChange={(e) => setDifficulty(Number(e.target.value))} className={selectClass} aria-label="Difficulty">
          <option value={0}>Any difficulty</option>
          {[1, 2, 3, 4].map((d) => (
            <option key={d} value={d}>
              {d} · {difficultyLabel[d]}
            </option>
          ))}
        </select>
        <select value={strategy} onChange={(e) => setStrategy(e.target.value)} className={selectClass} aria-label="Strategy">
          <option value="all">Any strategy</option>
          {strategies.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>
        <div className="flex rounded-xl border border-ink-900/15 bg-white p-1 shadow-sm">
          {(['all', 'unsolved', 'solved', 'starred'] as Status[]).map((s) => (
            <button
              key={s}
              onClick={() => setStatus(s)}
              className={`rounded-lg px-3 py-1 text-sm font-medium capitalize transition ${status === s ? 'bg-ink-900 text-white' : 'text-ink-700 hover:bg-ink-900/5'}`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-3 text-sm text-ink-700/70">
        {filtered.length} problem{filtered.length === 1 ? '' : 's'}
      </div>
      {filtered.length ? (
        <div className="grid gap-3 md:grid-cols-2">
          {filtered.map((pr) => (
            <ProblemCard key={pr.id} problem={pr} />
          ))}
        </div>
      ) : (
        <div className="card p-10 text-center text-ink-700/80">No problem matches these filters.</div>
      )}
    </div>
  )
}
