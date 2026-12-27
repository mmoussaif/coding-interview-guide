import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { modules, modulesOfStage, problems, stages } from '../data'
import type { Resource } from '../data/types'
import { progress, streak, useProgress } from '../lib/progress'
import { ProgressBar, SectionTitle } from '../components/ui'

const solverBooks: Resource[] = [
  { title: 'How to Solve It', author: 'George Pólya', note: 'The four phases of problem solving and the heuristics dictionary.' },
  { title: 'The Art and Craft of Problem Solving', author: 'Paul Zeitz', note: 'Strategies, tactics and tools, with hundreds of problems.' },
  { title: 'Problem-Solving Strategies', author: 'Arthur Engel', note: 'Olympiad training classic, organized by strategy.' },
  { title: 'Problem-Solving Through Problems', author: 'Loren C. Larson', note: 'Heuristics illustrated with university-level problems.' },
  { title: 'Putnam and Beyond', author: 'Răzvan Gelca & Titu Andreescu', note: 'University competition problems across all areas.' },
  { title: 'Oraux X-ENS (Analyse, Algèbre)', author: 'Francinou, Gianella, Nicolas', note: 'The reference for X-ENS oral preparation.' },
  { title: 'Revue de la filière Mathématiques (RMS)', author: 'Vuibert', note: 'Publishes oral exam problems from the concours every year.' },
]

const routine = [
  { t: 'Warm-up', d: '15 min', b: 'Redo from memory the proof of one theorem from yesterday.' },
  { t: 'Theory', d: '45-60 min', b: 'Read one section of the current module. Close the book and rewrite the key proofs.' },
  { t: 'Problems', d: '60-90 min', b: 'Attack one or two problems. Use the timer; reveal hints only after real effort.' },
  { t: 'Look back', d: '15 min', b: 'Write the takeaway in your own words. Which strategy worked? Where else would it work?' },
]

export default function Plan() {
  const p = useProgress()
  const firstIncomplete = stages.find((s) => modulesOfStage(s.id).some((m) => !p.modulesDone.includes(m.id)))?.id ?? stages[0].id
  const [start, setStart] = useState(firstIncomplete)
  const hpw = p.hoursPerWeek

  const plan = useMemo(() => {
    const startOrder = stages.find((s) => s.id === start)?.order ?? 1
    let cursor = 0
    return stages
      .filter((s) => s.order >= startOrder)
      .map((s) => {
        const remaining = modulesOfStage(s.id)
          .filter((m) => !p.modulesDone.includes(m.id))
          .reduce((n, m) => n + m.hours, 0)
        const weeks = Math.ceil(remaining / Math.max(1, hpw))
        const from = cursor
        cursor += weeks
        return { s, remaining, weeks, from, to: cursor }
      })
  }, [start, hpw, p.modulesDone])

  const totalWeeks = plan.reduce((n, x) => n + x.weeks, 0)

  const library = useMemo(() => {
    const seen = new Map<string, Resource & { modules: string[] }>()
    for (const m of modules) {
      for (const r of m.resources) {
        const e = seen.get(r.title)
        if (e) e.modules.push(m.title)
        else seen.set(r.title, { ...r, modules: [m.title] })
      }
    }
    return [...seen.values()]
  }, [])

  const modulesPct = p.modulesDone.length / modules.length
  const problemsPct = p.problemsSolved.length / problems.length

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <SectionTitle eyebrow="Study plan" title="Plan your path">
        Choose how many hours per week you can study. The plan estimates how long each remaining stage takes, based on the modules you have not marked as
        learned yet. These are self-study estimates for deep understanding, not prépa class hours.
      </SectionTitle>

      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        <div className="card p-6">
          <div className="grid gap-6 sm:grid-cols-2">
            <label className="block">
              <span className="text-sm font-semibold text-ink-950">Hours per week: {hpw}</span>
              <input
                type="range"
                min={2}
                max={60}
                value={hpw}
                onChange={(e) => progress.setHours(Number(e.target.value))}
                className="mt-3 w-full accent-[#c8102e]"
              />
              <span className="flex justify-between text-xs text-ink-700/60">
                <span>2 h (hobby)</span>
                <span>60 h (prépa pace)</span>
              </span>
            </label>
            <label className="block">
              <span className="text-sm font-semibold text-ink-950">Start from</span>
              <select
                value={start}
                onChange={(e) => setStart(e.target.value)}
                className="mt-2 w-full rounded-xl border border-ink-900/15 bg-white px-3 py-2 text-sm shadow-sm outline-none focus:border-crimson/50"
              >
                {stages.map((s) => (
                  <option key={s.id} value={s.id}>
                    Stage {s.order}: {s.short}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="mt-8 space-y-3">
            {plan.map(({ s, remaining, weeks, from, to }) => (
              <div key={s.id} className="flex items-center gap-4">
                <Link to={`/stage/${s.id}`} className="w-28 shrink-0 text-sm font-semibold text-ink-950 hover:text-crimson">
                  {s.short}
                </Link>
                <div className="relative h-8 flex-1 rounded-lg bg-ink-900/5">
                  {weeks > 0 && totalWeeks > 0 && (
                    <div
                      className="absolute inset-y-0 flex items-center rounded-lg px-2 text-xs font-semibold text-white"
                      style={{ left: `${(from / totalWeeks) * 100}%`, width: `${Math.max(((to - from) / totalWeeks) * 100, 4)}%`, backgroundColor: s.accent }}
                    >
                      {weeks}w
                    </div>
                  )}
                </div>
                <span className="w-24 shrink-0 text-right text-xs text-ink-700/70">{remaining ? `${remaining} h left` : 'done ✓'}</span>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-ink-700/85">
            At <b>{hpw} h/week</b>, the remaining curriculum takes about <b>{totalWeeks} weeks</b>
            {totalWeeks > 52 ? ` (≈ ${(totalWeeks / 52).toFixed(1)} years)` : ''}. Spend roughly half of each week on problems: understanding comes from
            using theorems, not only reading them.
          </p>
        </div>

        <div className="space-y-4">
          <div className="card p-5">
            <h3 className="font-semibold text-ink-950">Your progress</h3>
            <div className="mt-4 space-y-4 text-sm">
              <div>
                <div className="mb-1 flex justify-between">
                  <span>Modules learned</span>
                  <span className="text-ink-700/70">
                    {p.modulesDone.length}/{modules.length}
                  </span>
                </div>
                <ProgressBar value={modulesPct} color="#6366f1" />
              </div>
              <div>
                <div className="mb-1 flex justify-between">
                  <span>Problems solved</span>
                  <span className="text-ink-700/70">
                    {p.problemsSolved.length}/{problems.length}
                  </span>
                </div>
                <ProgressBar value={problemsPct} />
              </div>
              <div className="flex justify-between rounded-xl bg-paper px-3 py-2">
                <span>Current streak</span>
                <b>{streak(p.activity)} day(s)</b>
              </div>
            </div>
            <button
              onClick={() => {
                if (window.confirm('Reset all progress, notes and stars stored in this browser?')) progress.reset()
              }}
              className="mt-4 text-xs text-ink-700/60 hover:text-crimson hover:underline"
            >
              Reset progress
            </button>
          </div>
        </div>
      </div>

      <section className="mt-12">
        <h2 className="mb-4 font-display text-2xl font-semibold text-ink-950">A daily routine for problem solvers</h2>
        <div className="grid gap-4 md:grid-cols-4">
          {routine.map((r, i) => (
            <div key={r.t} className="card p-5">
              <div className="flex items-baseline justify-between">
                <span className="font-display text-2xl font-semibold text-crimson">{i + 1}</span>
                <span className="text-xs font-medium text-ink-700/60">{r.d}</span>
              </div>
              <div className="mt-1 font-semibold text-ink-950">{r.t}</div>
              <p className="mt-1 text-sm text-ink-700/85">{r.b}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="mb-1 font-display text-2xl font-semibold text-ink-950">Library</h2>
        <p className="mb-4 text-ink-700/80">Problem-solving classics first, then the books recommended across the curriculum.</p>
        <h3 className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-crimson">Problem solving</h3>
        <div className="mb-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {solverBooks.map((b) => (
            <div key={b.title} className="card p-4">
              <div className="font-semibold text-ink-950">{b.title}</div>
              <div className="text-sm text-crimson">{b.author}</div>
              <p className="mt-1 text-sm text-ink-700/85">{b.note}</p>
            </div>
          ))}
        </div>
        <h3 className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-crimson">Curriculum</h3>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {library.map((b) => (
            <div key={b.title} className="card p-4">
              <div className="font-semibold text-ink-950">{b.title}</div>
              <div className="text-sm text-crimson">{b.author}</div>
              <p className="mt-1 text-sm text-ink-700/85">{b.note}</p>
              <p className="mt-2 text-xs text-ink-700/60">Used in: {b.modules.join(', ')}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
