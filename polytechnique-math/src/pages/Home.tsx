import { useState } from 'react'
import { Link } from 'react-router-dom'
import { modulesOfStage, problemContext, problems, stageById, stages } from '../data'
import { streak, todayKey, useProgress } from '../lib/progress'
import { Rich } from '../components/Rich'
import { ArrowRight, CheckIcon, Difficulty, ProgressBar, SectionTitle } from '../components/ui'

const selfCheck: { q: string; stage: string }[] = [
  { q: 'I can write a proof by induction and negate a statement with quantifiers.', stage: 'foundations' },
  { q: 'I compute limits, derivatives and integrals of usual functions comfortably.', stage: 'foundations' },
  { q: 'I can write epsilon-delta proofs and I know the rank-nullity theorem.', stage: 'prepa1' },
  { q: 'I can diagonalize matrices and justify swapping limits and integrals.', stage: 'prepa2' },
  { q: 'I know Lebesgue integration, residues and the central limit theorem.', stage: 'x1' },
  { q: 'I am comfortable with distributions, Galois theory or martingales.', stage: 'x2' },
]

function problemOfTheDay() {
  const key = todayKey()
  let h = 0
  for (const c of key) h = (h * 31 + c.charCodeAt(0)) >>> 0
  return problems[h % problems.length]
}

const polya = [
  { n: '1', title: 'Understand', body: 'What is unknown? What is given? Draw a figure, introduce notation, restate the problem in your own words.' },
  { n: '2', title: 'Devise a plan', body: 'Have you seen a related problem? Try special cases, work backwards, look for an invariant, generalize.' },
  { n: '3', title: 'Carry it out', body: 'Execute carefully and check each step. If the plan fails, go back to step 2 with what you learned.' },
  { n: '4', title: 'Look back', body: 'Check the result, find a second proof, ask what else the method solves. This is where skill is built.' },
]

export default function Home() {
  const p = useProgress()
  const potd = problemOfTheDay()
  const [answers, setAnswers] = useState<(boolean | null)[]>(selfCheck.map(() => null))
  const allAnswered = answers.every((a) => a !== null)
  const firstNo = answers.findIndex((a) => a === false)
  const recommended = firstNo === -1 ? stages[stages.length - 1] : stageById[selfCheck[firstNo].stage]
  const days = streak(p.activity)

  return (
    <div>
      <section className="relative overflow-hidden bg-ink-950 text-white">
        <div className="hero-grid absolute inset-0" />
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-crimson/30 blur-3xl" />
        <div className="absolute -bottom-40 left-1/3 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl" />
        <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.3fr_1fr] lg:py-24">
          <div className="fade-up">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-white/80">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" /> From lycée to École polytechnique and beyond
            </div>
            <h1 className="font-display text-4xl font-semibold leading-tight sm:text-5xl">
              Become a mathematical <span className="text-gold">problem solver</span>.
            </h1>
            <p className="mt-5 max-w-xl text-lg text-white/75">
              The complete mathematics curriculum behind École polytechnique, explained stage by stage: what you learn, why it matters, and how to turn
              every theorem into a weapon for solving problems.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/roadmap" className="btn-accent">
                Explore the roadmap <ArrowRight />
              </Link>
              <Link to={`/problems/${potd.id}`} className="btn border border-white/20 text-white hover:bg-white/10">
                Solve today’s problem
              </Link>
            </div>
            <div className="mt-10 grid max-w-lg grid-cols-3 gap-4 text-center">
              {[
                [String(stages.length), 'stages'],
                [String(stages.reduce((n, s) => n + modulesOfStage(s.id).length, 0)), 'modules'],
                [String(problems.length), 'solved problems'],
              ].map(([v, l]) => (
                <div key={l} className="rounded-xl border border-white/10 bg-white/5 py-3">
                  <div className="font-display text-2xl font-semibold">{v}</div>
                  <div className="text-xs text-white/60">{l}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="fade-up rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur" style={{ animationDelay: '80ms' }}>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-lg font-semibold">Your journey</h2>
              <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-xs text-white/80">
                {days > 0 ? `${days}-day streak` : 'Start your streak today'}
              </span>
            </div>
            <ol className="space-y-3">
              {stages.map((s) => {
                const mods = modulesOfStage(s.id)
                const done = mods.filter((m) => p.modulesDone.includes(m.id)).length
                return (
                  <li key={s.id}>
                    <Link to={`/stage/${s.id}`} className="group block rounded-xl p-2 transition hover:bg-white/5">
                      <div className="mb-1.5 flex items-center justify-between text-sm">
                        <span className="flex items-center gap-2">
                          <span className="grid h-6 w-6 place-items-center rounded-full text-[11px] font-bold" style={{ backgroundColor: s.accent }}>
                            {s.order}
                          </span>
                          <span className="font-medium text-white/90 group-hover:text-white">{s.short}</span>
                        </span>
                        <span className="text-xs text-white/50">
                          {done}/{mods.length}
                        </span>
                      </div>
                      <ProgressBar value={mods.length ? done / mods.length : 0} color={s.accent} className="bg-white/10" />
                    </Link>
                  </li>
                )
              })}
            </ol>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <SectionTitle eyebrow="The path" title="Six stages, one direction">
          The French route to École polytechnique goes through two (sometimes three) years of classes préparatoires and the concours X-ENS, then four years at
          X where mathematics becomes graduate-level. Each stage below lists its modules, key theorems and problems.
        </SectionTitle>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {stages.map((s) => {
            const mods = modulesOfStage(s.id)
            return (
              <Link key={s.id} to={`/stage/${s.id}`} className="card group relative overflow-hidden p-5 transition hover:-translate-y-0.5 hover:shadow-lg">
                <div className="absolute inset-x-0 top-0 h-1" style={{ backgroundColor: s.accent }} />
                <div className="mb-2 text-xs font-semibold uppercase tracking-wider" style={{ color: s.accent }}>
                  Stage {s.order} · {s.short}
                </div>
                <h3 className="font-display text-lg font-semibold leading-snug text-ink-950">{s.title}</h3>
                <p className="mt-2 line-clamp-3 text-sm text-ink-700/85">{s.summary}</p>
                <div className="mt-4 flex items-center justify-between text-xs text-ink-700/70">
                  <span>{mods.length} modules</span>
                  <span className="flex items-center gap-1 font-semibold text-ink-900 group-hover:text-crimson">
                    Open <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            )
          })}
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-4 pb-14 sm:px-6 lg:grid-cols-2">
        <div className="card flex flex-col p-6">
          <div className="mb-1 text-xs font-semibold uppercase tracking-[0.18em] text-crimson">Problem of the day</div>
          <h3 className="font-display text-xl font-semibold text-ink-950">{potd.title}</h3>
          <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-ink-700/70">
            <span>{problemContext(potd)}</span>
            <Difficulty level={potd.difficulty} />
          </div>
          <Rich text={potd.statement} className="mt-4 text-ink-900" />
          <div className="mt-auto pt-6">
            <Link to={`/problems/${potd.id}`} className="btn-primary">
              {p.problemsSolved.includes(potd.id) ? 'Review it' : 'Try it'} <ArrowRight />
            </Link>
          </div>
        </div>

        <div className="card p-6">
          <div className="mb-1 text-xs font-semibold uppercase tracking-[0.18em] text-crimson">Placement</div>
          <h3 className="font-display text-xl font-semibold text-ink-950">Where should I start?</h3>
          <p className="mt-1 text-sm text-ink-700/80">Answer honestly. The first “not yet” tells you which stage to start with.</p>
          <ul className="mt-4 space-y-2">
            {selfCheck.map(({ q }, i) => (
              <li key={i} className="flex items-center justify-between gap-3 rounded-xl border border-ink-900/10 px-3 py-2 text-sm">
                <span className="text-ink-900">{q}</span>
                <span className="flex shrink-0 gap-1">
                  {[true, false].map((v) => (
                    <button
                      key={String(v)}
                      onClick={() => setAnswers((a) => a.map((x, j) => (j === i ? v : x)))}
                      className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                        answers[i] === v ? (v ? 'bg-emerald-600 text-white' : 'bg-crimson text-white') : 'bg-ink-900/5 text-ink-700 hover:bg-ink-900/10'
                      }`}
                    >
                      {v ? 'Yes' : 'Not yet'}
                    </button>
                  ))}
                </span>
              </li>
            ))}
          </ul>
          {(firstNo !== -1 || allAnswered) && (
            <div className="fade-up mt-4 flex items-center justify-between gap-3 rounded-xl p-3" style={{ backgroundColor: `${recommended.accent}14` }}>
              <div className="text-sm">
                <div className="font-semibold text-ink-950">Start with stage {recommended.order}: {recommended.short}</div>
                <div className="text-ink-700/80">{recommended.period}</div>
              </div>
              <Link to={`/stage/${recommended.id}`} className="btn-primary shrink-0">
                Go
              </Link>
            </div>
          )}
        </div>
      </section>

      <section className="border-y border-ink-900/10 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <SectionTitle eyebrow="Method" title="How a problem solver thinks">
            George Pólya’s four phases, from <i>How to Solve It</i>, are the backbone of every problem page here: you get the statement, then hints one at a
            time, then the full solution and the lesson to keep.
          </SectionTitle>
          <div className="grid gap-4 md:grid-cols-4">
            {polya.map((s) => (
              <div key={s.n} className="rounded-2xl border border-ink-900/10 p-5">
                <div className="font-display text-3xl font-semibold text-crimson">{s.n}</div>
                <div className="mt-1 font-semibold text-ink-950">{s.title}</div>
                <p className="mt-1 text-sm text-ink-700/85">{s.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              { to: '/roadmap', t: 'Learn the theory', d: 'Each module explains the key ideas and theorems, and how they are used in problems.' },
              { to: '/problems', t: 'Practise with hints', d: 'Hints are revealed one at a time so that you do as much of the work as possible.' },
              { to: '/strategies', t: 'Train your heuristics', d: 'Invariants, the extremal principle, pigeonhole, density arguments... each with examples.' },
            ].map((c) => (
              <Link key={c.to} to={c.to} className="group flex items-start gap-3 rounded-2xl bg-paper p-5 transition hover:bg-ink-900/[0.04]">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-ink-900 text-white">
                  <CheckIcon className="h-3.5 w-3.5" />
                </span>
                <span>
                  <span className="block font-semibold text-ink-950 group-hover:text-crimson">{c.t}</span>
                  <span className="block text-sm text-ink-700/85">{c.d}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
