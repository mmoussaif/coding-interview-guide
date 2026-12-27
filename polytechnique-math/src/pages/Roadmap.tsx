import { Link } from 'react-router-dom'
import { modulesOfStage, problemsOfModule, stages } from '../data'
import { useProgress } from '../lib/progress'
import { CheckIcon, SectionTitle } from '../components/ui'

export default function Roadmap() {
  const p = useProgress()
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <SectionTitle eyebrow="Roadmap" title="The full mathematics curriculum">
        From the last years of lycée to research. Every module is a page with an overview, key ideas, core theorems, a problem-solver’s perspective,
        recommended books and practice problems. Mark modules as learned to track your progress.
      </SectionTitle>

      <ol className="relative mt-10 border-l-2 border-ink-900/10 pl-6 sm:pl-10">
        {stages.map((s) => {
          const mods = modulesOfStage(s.id)
          const hours = mods.reduce((n, m) => n + m.hours, 0)
          return (
            <li key={s.id} className="relative mb-14 last:mb-0">
              <span
                className="absolute -left-[39px] top-0 grid h-9 w-9 place-items-center rounded-full font-display text-sm font-bold text-white ring-4 ring-paper sm:-left-[59px]"
                style={{ backgroundColor: s.accent }}
              >
                {s.order}
              </span>
              <div className="text-xs font-semibold uppercase tracking-wider" style={{ color: s.accent }}>
                {s.period}
              </div>
              <Link to={`/stage/${s.id}`} className="mt-1 block font-display text-2xl font-semibold text-ink-950 hover:text-crimson">
                {s.title}
              </Link>
              <p className="mt-2 max-w-3xl text-ink-700/90">{s.summary}</p>
              <div className="mt-1 text-xs text-ink-700/60">≈ {hours} hours of focused study</div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {mods.map((m) => {
                  const done = p.modulesDone.includes(m.id)
                  const probs = problemsOfModule(m.id)
                  const solved = probs.filter((x) => p.problemsSolved.includes(x.id)).length
                  return (
                    <Link
                      key={m.id}
                      to={`/module/${m.id}`}
                      className={`card group flex items-start gap-3 p-4 transition hover:-translate-y-0.5 hover:shadow-md ${done ? 'ring-1 ring-emerald-500/40' : ''}`}
                    >
                      <span
                        className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border ${
                          done ? 'border-emerald-600 bg-emerald-600 text-white' : 'border-ink-900/20 text-transparent'
                        }`}
                      >
                        <CheckIcon className="h-3.5 w-3.5" />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-semibold text-ink-950 group-hover:text-crimson">{m.title}</span>
                        <span className="block text-sm text-ink-700/80">{m.tagline}</span>
                        <span className="mt-1 block text-xs text-ink-700/60">
                          {m.hours} h · {probs.length ? `${solved}/${probs.length} problems solved` : 'reading module'}
                        </span>
                      </span>
                    </Link>
                  )
                })}
              </div>

              <div className="mt-5 rounded-2xl border border-dashed p-4" style={{ borderColor: `${s.accent}66`, backgroundColor: `${s.accent}0d` }}>
                <div className="text-xs font-semibold uppercase tracking-wider text-ink-700/70">Milestone</div>
                <div className="font-semibold text-ink-950">{s.milestone.title}</div>
                <p className="mt-1 text-sm text-ink-700/85">{s.milestone.body}</p>
              </div>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
