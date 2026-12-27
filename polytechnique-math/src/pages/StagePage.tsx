import { Link, useParams } from 'react-router-dom'
import { modulesOfStage, problemsOfModule, stageById, stages } from '../data'
import { useProgress } from '../lib/progress'
import { ArrowRight, CheckIcon, ProgressBar } from '../components/ui'
import NotFound from './NotFound'

export default function StagePage() {
  const { stageId = '' } = useParams()
  const p = useProgress()
  const s = stageById[stageId]
  if (!s) return <NotFound />

  const mods = modulesOfStage(s.id)
  const done = mods.filter((m) => p.modulesDone.includes(m.id)).length
  const hours = mods.reduce((n, m) => n + m.hours, 0)
  const prev = stages.find((x) => x.order === s.order - 1)
  const next = stages.find((x) => x.order === s.order + 1)

  return (
    <div>
      <section className="relative overflow-hidden bg-ink-950 text-white">
        <div className="hero-grid absolute inset-0" />
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full blur-3xl" style={{ backgroundColor: `${s.accent}55` }} />
        <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <Link to="/roadmap" className="text-sm text-white/60 hover:text-white">
            ← Roadmap
          </Link>
          <div className="mt-4 text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: s.accent }}>
            Stage {s.order} · {s.period}
          </div>
          <h1 className="mt-2 max-w-3xl font-display text-3xl font-semibold sm:text-4xl">{s.title}</h1>
          <p className="mt-4 max-w-3xl text-white/75">{s.summary}</p>
          <div className="mt-6 flex flex-wrap gap-6 text-sm text-white/70">
            <span>
              <b className="text-white">{mods.length}</b> modules
            </span>
            <span>
              <b className="text-white">≈ {hours}</b> hours
            </span>
            <span>
              Where: <b className="text-white">{s.where}</b>
            </span>
          </div>
          <div className="mt-6 max-w-md">
            <div className="mb-1 flex justify-between text-xs text-white/60">
              <span>Your progress</span>
              <span>
                {done}/{mods.length} modules learned
              </span>
            </div>
            <ProgressBar value={mods.length ? done / mods.length : 0} color={s.accent} className="bg-white/10" />
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_320px]">
        <div>
          <h2 className="mb-4 font-display text-2xl font-semibold text-ink-950">Modules</h2>
          <div className="space-y-3">
            {mods.map((m, i) => {
              const isDone = p.modulesDone.includes(m.id)
              const probs = problemsOfModule(m.id)
              return (
                <Link key={m.id} to={`/module/${m.id}`} className="card group flex items-center gap-4 p-5 transition hover:shadow-md">
                  <span
                    className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl font-display text-lg font-semibold ${
                      isDone ? 'bg-emerald-600 text-white' : 'bg-ink-900/5 text-ink-900'
                    }`}
                  >
                    {isDone ? <CheckIcon className="h-5 w-5" /> : i + 1}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold text-ink-950 group-hover:text-crimson">{m.title}</span>
                    <span className="block text-sm text-ink-700/80">{m.tagline}</span>
                    <span className="mt-1 flex flex-wrap gap-1.5">
                      {m.topics.slice(0, 3).map((t) => (
                        <span key={t} className="chip border-ink-900/10 bg-paper text-ink-700">
                          {t.length > 42 ? `${t.slice(0, 40)}…` : t}
                        </span>
                      ))}
                    </span>
                  </span>
                  <span className="hidden shrink-0 text-right text-xs text-ink-700/60 sm:block">
                    {m.hours} h
                    <br />
                    {probs.length} problems
                  </span>
                </Link>
              )
            })}
          </div>
        </div>

        <aside className="space-y-4">
          <div className="card p-5">
            <h3 className="font-semibold text-ink-950">By the end of this stage you should</h3>
            <ul className="mt-3 space-y-2 text-sm text-ink-700/90">
              {s.goals.map((g) => (
                <li key={g} className="flex gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: s.accent }} />
                  {g}
                </li>
              ))}
            </ul>
          </div>
          <div className="card p-5" style={{ backgroundColor: `${s.accent}0d` }}>
            <div className="text-xs font-semibold uppercase tracking-wider text-ink-700/70">Milestone</div>
            <h3 className="mt-1 font-semibold text-ink-950">{s.milestone.title}</h3>
            <p className="mt-2 text-sm text-ink-700/90">{s.milestone.body}</p>
          </div>
          <div className="flex gap-2">
            {prev && (
              <Link to={`/stage/${prev.id}`} className="btn-ghost flex-1">
                ← {prev.short}
              </Link>
            )}
            {next && (
              <Link to={`/stage/${next.id}`} className="btn-primary flex-1">
                {next.short} <ArrowRight />
              </Link>
            )}
          </div>
        </aside>
      </div>
    </div>
  )
}
