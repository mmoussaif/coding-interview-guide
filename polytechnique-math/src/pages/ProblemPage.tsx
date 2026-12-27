import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { moduleById, OLYMPIAD_MODULE, problemById, problemContext, problems, strategyById } from '../data'
import type { Problem } from '../data/types'
import { progress, useProgress } from '../lib/progress'
import { Rich } from '../components/Rich'
import ProblemCard from '../components/ProblemCard'
import { ArrowRight, CheckIcon, Difficulty, StarIcon } from '../components/ui'
import NotFound from './NotFound'

function formatTime(s: number) {
  const m = Math.floor(s / 60)
  return `${String(m).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`
}

function ThinkTimer() {
  const [running, setRunning] = useState(false)
  const [seconds, setSeconds] = useState(0)
  useEffect(() => {
    if (!running) return
    const t = setInterval(() => setSeconds((s) => s + 1), 1000)
    return () => clearInterval(t)
  }, [running])
  return (
    <div className="flex items-center gap-2 rounded-xl border border-ink-900/10 bg-white px-3 py-1.5">
      <span className="font-mono text-sm tabular-nums text-ink-950">{formatTime(seconds)}</span>
      <button onClick={() => setRunning((r) => !r)} className="text-xs font-semibold text-crimson hover:underline">
        {running ? 'Pause' : seconds ? 'Resume' : 'Start thinking timer'}
      </button>
      {seconds > 0 && !running && (
        <button onClick={() => setSeconds(0)} className="text-xs text-ink-700/60 hover:underline">
          Reset
        </button>
      )}
    </div>
  )
}

function ProblemView({ problem }: { problem: Problem }) {
  const p = useProgress()
  const [hintsShown, setHintsShown] = useState(0)
  const [showSolution, setShowSolution] = useState(false)
  const solved = p.problemsSolved.includes(problem.id)
  const starred = p.problemsStarred.includes(problem.id)
  const idx = problems.findIndex((x) => x.id === problem.id)
  const next = problems[(idx + 1) % problems.length]
  const mod = moduleById[problem.moduleId]
  const related = problems
    .filter((x) => x.id !== problem.id && (x.moduleId === problem.moduleId || x.strategies.some((s) => problem.strategies.includes(s))))
    .slice(0, 3)

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <nav className="text-sm text-ink-700/70">
        <Link to="/problems" className="hover:text-crimson">
          Problem Lab
        </Link>{' '}
        /{' '}
        {problem.moduleId === OLYMPIAD_MODULE ? (
          <Link to="/strategies" className="hover:text-crimson">
            Problem-solving track
          </Link>
        ) : (
          <Link to={`/module/${problem.moduleId}`} className="hover:text-crimson">
            {mod?.title}
          </Link>
        )}
      </nav>

      <header className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-semibold text-ink-950">{problem.title}</h1>
          <div className="mt-2 flex flex-wrap items-center gap-3">
            <Difficulty level={problem.difficulty} />
            {problem.strategies.map((s) => (
              <Link key={s} to={`/strategies#${s}`} className="chip border-crimson/20 bg-crimson/5 text-crimson hover:bg-crimson/10">
                {strategyById[s]?.name ?? s}
              </Link>
            ))}
          </div>
        </div>
        <div className="flex shrink-0 gap-2">
          <button onClick={() => progress.toggleStar(problem.id)} className="btn-ghost" aria-pressed={starred} title="Star for review">
            <StarIcon filled={starred} className={`h-4 w-4 ${starred ? 'text-gold' : ''}`} />
            {starred ? 'Starred' : 'Star'}
          </button>
          <button onClick={() => progress.toggleSolved(problem.id)} className={solved ? 'btn bg-emerald-600 text-white hover:bg-emerald-700' : 'btn-primary'}>
            <CheckIcon /> {solved ? 'Solved' : 'Mark solved'}
          </button>
        </div>
      </header>

      <section className="card mt-6 p-6">
        <div className="mb-3 flex items-center justify-between gap-3">
          <div className="text-xs font-semibold uppercase tracking-[0.18em] text-crimson">Problem</div>
          <ThinkTimer />
        </div>
        <Rich text={problem.statement} className="text-lg text-ink-950" />
      </section>

      <section className="mt-6">
        <label className="mb-2 block text-sm font-semibold text-ink-950" htmlFor="scratch">
          Your scratchpad <span className="font-normal text-ink-700/60">(ideas, attempts, what you noticed; saved in this browser)</span>
        </label>
        <textarea
          id="scratch"
          value={p.notes[problem.id] ?? ''}
          onChange={(e) => progress.setNote(problem.id, e.target.value)}
          rows={4}
          placeholder="Special cases I tried... an invariant I suspect... where I got stuck..."
          className="w-full rounded-2xl border border-ink-900/15 bg-white p-4 text-sm text-ink-950 shadow-sm outline-none transition focus:border-crimson/50 focus:ring-2 focus:ring-crimson/15"
        />
      </section>

      <section className="mt-6 space-y-3">
        {problem.hints.slice(0, hintsShown).map((h, i) => (
          <div key={i} className="fade-up rounded-2xl border border-gold/40 bg-gold/10 p-5">
            <div className="text-xs font-semibold uppercase tracking-wider text-ink-700/80">
              Hint {i + 1} of {problem.hints.length}
            </div>
            <Rich text={h} className="mt-1 text-ink-950" />
          </div>
        ))}
        <div className="flex flex-wrap gap-2">
          {hintsShown < problem.hints.length && (
            <button onClick={() => setHintsShown((n) => n + 1)} className="btn-ghost">
              {hintsShown === 0 ? 'I’m stuck: show a hint' : `Show hint ${hintsShown + 1}`}
            </button>
          )}
          {!showSolution && (
            <button onClick={() => setShowSolution(true)} className="btn text-ink-700 hover:bg-ink-900/5">
              Reveal full solution
            </button>
          )}
        </div>
        {!showSolution && hintsShown === 0 && (
          <p className="text-sm text-ink-700/70">Give it a real try first: struggling productively for 15 to 30 minutes is how problem-solving skill grows.</p>
        )}
      </section>

      {showSolution && (
        <section className="fade-up mt-6 space-y-4">
          <div className="card border-l-4 border-l-emerald-600 p-6">
            <div className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">Solution</div>
            <Rich text={problem.solution} className="mt-2 text-ink-950" />
          </div>
          <div className="rounded-2xl bg-ink-950 p-5 text-white">
            <div className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">Takeaway</div>
            <p className="mt-1 text-white/90">{problem.takeaway}</p>
          </div>
          {!solved && (
            <button onClick={() => progress.toggleSolved(problem.id)} className="btn-primary">
              <CheckIcon /> I understand it: mark as solved
            </button>
          )}
        </section>
      )}

      <div className="mt-10 flex flex-col gap-4 border-t border-ink-900/10 pt-6">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-semibold text-ink-950">Related problems</h2>
          <Link to={`/problems/${next.id}`} className="btn-ghost">
            Next problem <ArrowRight />
          </Link>
        </div>
        <div className="grid gap-3">
          {related.map((r) => (
            <ProblemCard key={r.id} problem={r} />
          ))}
        </div>
        <p className="text-xs text-ink-700/60">From: {problemContext(problem)}</p>
      </div>
    </div>
  )
}

export default function ProblemPage() {
  const { problemId = '' } = useParams()
  const problem = problemById[problemId]
  if (!problem) return <NotFound />
  return <ProblemView key={problem.id} problem={problem} />
}
