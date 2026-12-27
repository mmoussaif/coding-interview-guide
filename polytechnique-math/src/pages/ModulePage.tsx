import { Link, useParams } from 'react-router-dom'
import { moduleById, modules, problemsOfModule, stageById } from '../data'
import { progress, useProgress } from '../lib/progress'
import { Rich } from '../components/Rich'
import ProblemCard from '../components/ProblemCard'
import { ArrowRight, CheckIcon } from '../components/ui'
import NotFound from './NotFound'

const sections = [
  ['overview', 'Overview'],
  ['ideas', 'Key ideas'],
  ['theorems', 'Core theorems'],
  ['lens', 'Problem-solver lens'],
  ['practice', 'Practice'],
  ['resources', 'Resources'],
] as const

export default function ModulePage() {
  const { moduleId = '' } = useParams()
  const p = useProgress()
  const m = moduleById[moduleId]
  if (!m) return <NotFound />

  const s = stageById[m.stageId]
  const done = p.modulesDone.includes(m.id)
  const probs = problemsOfModule(m.id)
  const idx = modules.findIndex((x) => x.id === m.id)
  const prev = modules[idx - 1]
  const next = modules[idx + 1]

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <nav className="text-sm text-ink-700/70">
        <Link to="/roadmap" className="hover:text-crimson">
          Roadmap
        </Link>{' '}
        /{' '}
        <Link to={`/stage/${s.id}`} className="hover:text-crimson">
          {s.short}
        </Link>
      </nav>

      <header className="mt-4 flex flex-col gap-6 border-b border-ink-900/10 pb-8 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: s.accent }}>
            Stage {s.order} · {m.hours} hours
          </div>
          <h1 className="mt-2 font-display text-3xl font-semibold text-ink-950 sm:text-4xl">{m.title}</h1>
          <p className="mt-2 text-lg text-ink-700/85">{m.tagline}</p>
        </div>
        <button onClick={() => progress.toggleModule(m.id)} className={done ? 'btn bg-emerald-600 text-white hover:bg-emerald-700' : 'btn-primary'}>
          <CheckIcon />
          {done ? 'Learned' : 'Mark as learned'}
        </button>
      </header>

      <div className="mt-8 grid gap-10 lg:grid-cols-[200px_1fr]">
        <aside className="hidden lg:block">
          <nav className="sticky top-24 space-y-1 text-sm">
            {sections.map(([id, label]) => (
              <a key={id} href={`#${id}`} onClick={(e) => { e.preventDefault(); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }} className="block rounded-lg px-3 py-1.5 text-ink-700/80 hover:bg-ink-900/5 hover:text-ink-950">
                {label}
              </a>
            ))}
          </nav>
        </aside>

        <article className="min-w-0 space-y-12">
          <section id="overview" className="scroll-mt-24">
            <p className="text-lg leading-relaxed text-ink-900">{m.overview}</p>
            <div className="mt-6 card p-5">
              <h2 className="font-semibold text-ink-950">What you will learn</h2>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {m.topics.map((t) => (
                  <li key={t} className="flex gap-2 text-sm text-ink-700/90">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: s.accent }} />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section id="ideas" className="scroll-mt-24">
            <h2 className="mb-4 font-display text-2xl font-semibold text-ink-950">Key ideas</h2>
            <div className="space-y-4">
              {m.keyIdeas.map((k, i) => (
                <div key={k.title} className="card p-5">
                  <div className="flex items-baseline gap-3">
                    <span className="font-display text-xl font-semibold" style={{ color: s.accent }}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <h3 className="font-semibold text-ink-950">{k.title}</h3>
                  </div>
                  <Rich text={k.body} className="mt-2 text-ink-900/90" />
                </div>
              ))}
            </div>
          </section>

          <section id="theorems" className="scroll-mt-24">
            <h2 className="mb-4 font-display text-2xl font-semibold text-ink-950">Core theorems</h2>
            <div className="space-y-3">
              {m.theorems.map((t) => (
                <div key={t.name} className="rounded-2xl border-l-4 bg-white p-5 shadow-sm" style={{ borderColor: s.accent }}>
                  <div className="text-xs font-semibold uppercase tracking-wider text-ink-700/70">Theorem</div>
                  <h3 className="font-display text-lg font-semibold text-ink-950">{t.name}</h3>
                  <Rich text={t.statement} className="mt-1 text-ink-900/90" />
                </div>
              ))}
            </div>
          </section>

          <section id="lens" className="scroll-mt-24">
            <div className="rounded-2xl bg-ink-950 p-6 text-white">
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">Problem-solver lens</div>
              <h2 className="mt-1 font-display text-2xl font-semibold">How this shows up in problems</h2>
              <ul className="mt-4 space-y-3">
                {m.solverLens.map((l) => (
                  <li key={l} className="flex gap-3 text-white/85">
                    <span className="mt-1 text-gold">▸</span>
                    {l}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section id="practice" className="scroll-mt-24">
            <h2 className="mb-4 font-display text-2xl font-semibold text-ink-950">Practice</h2>
            {probs.length ? (
              <div className="grid gap-3">
                {probs.map((pr) => (
                  <ProblemCard key={pr.id} problem={pr} showContext={false} />
                ))}
              </div>
            ) : (
              <p className="text-ink-700/80">This module has no exercises here yet: practise with the strategies and the Problem Lab.</p>
            )}
          </section>

          <section id="resources" className="scroll-mt-24">
            <h2 className="mb-4 font-display text-2xl font-semibold text-ink-950">Recommended resources</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {m.resources.map((r) => (
                <div key={r.title} className="card p-4">
                  <div className="font-semibold text-ink-950">{r.title}</div>
                  <div className="text-sm text-crimson">{r.author}</div>
                  <p className="mt-1 text-sm text-ink-700/85">{r.note}</p>
                </div>
              ))}
            </div>
          </section>

          <div className="flex flex-col gap-3 border-t border-ink-900/10 pt-6 sm:flex-row sm:justify-between">
            {prev ? (
              <Link to={`/module/${prev.id}`} className="btn-ghost">
                ← {prev.title}
              </Link>
            ) : (
              <span />
            )}
            {next && (
              <Link to={`/module/${next.id}`} className="btn-primary">
                {next.title} <ArrowRight />
              </Link>
            )}
          </div>
        </article>
      </div>
    </div>
  )
}
