import { useEffect, useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { problems, modules } from '../data'
import { useProgress } from '../lib/progress'

const nav = [
  { to: '/', label: 'Home', end: true },
  { to: '/roadmap', label: 'Roadmap' },
  { to: '/problems', label: 'Problem Lab' },
  { to: '/strategies', label: 'Strategies' },
  { to: '/plan', label: 'Study Plan' },
]

export default function Layout() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const p = useProgress()

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [pathname])

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-lg px-3 py-2 text-sm font-medium transition ${isActive ? 'bg-white/10 text-white' : 'text-white/70 hover:text-white hover:bg-white/5'}`

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-ink-950/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <NavLink to="/" className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-crimson font-display text-lg font-bold text-white shadow-lg shadow-crimson/30">X</span>
            <span className="leading-tight">
              <span className="block font-display text-base font-semibold text-white">Road to X</span>
              <span className="block text-[11px] uppercase tracking-[0.16em] text-white/50">Mathematics</span>
            </span>
          </NavLink>
          <nav className="hidden items-center gap-1 md:flex">
            {nav.map((n) => (
              <NavLink key={n.to} to={n.to} end={n.end} className={linkClass}>
                {n.label}
              </NavLink>
            ))}
          </nav>
          <div className="hidden items-center gap-3 text-xs text-white/60 md:flex">
            <span title="Modules completed">
              <b className="text-white">{p.modulesDone.length}</b>/{modules.length} modules
            </span>
            <span className="h-4 w-px bg-white/15" />
            <span title="Problems solved">
              <b className="text-white">{p.problemsSolved.length}</b>/{problems.length} solved
            </span>
          </div>
          <button className="rounded-lg p-2 text-white md:hidden" onClick={() => setOpen((o) => !o)} aria-label="Toggle menu">
            <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
              {open ? <path strokeLinecap="round" d="M6 6l12 12M18 6 6 18" /> : <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
        {open && (
          <nav className="flex flex-col gap-1 border-t border-white/10 px-4 py-3 md:hidden">
            {nav.map((n) => (
              <NavLink key={n.to} to={n.to} end={n.end} className={linkClass} onClick={() => setOpen(false)}>
                {n.label}
              </NavLink>
            ))}
          </nav>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-ink-900/10 bg-white/60">
        <div className="mx-auto max-w-6xl px-4 py-8 text-sm text-ink-700/80 sm:px-6">
          <p>
            <b className="text-ink-900">Road to X</b> is an independent study guide. The prépa content follows the official French CPGE MPSI/MP programmes; the
            École polytechnique stages describe the typical mathematical content of the engineering cycle. Course titles, codes and exam formats change from
            year to year: check the official École polytechnique catalogue and the concours X-ENS website for current details.
          </p>
          <p className="mt-2 text-xs">Your progress is stored only in this browser.</p>
        </div>
      </footer>
    </div>
  )
}
