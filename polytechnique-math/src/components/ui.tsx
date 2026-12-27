import type { ReactNode } from 'react'
import { difficultyLabel } from '../data'

export function ProgressBar({ value, color = '#c8102e', className = '' }: { value: number; color?: string; className?: string }) {
  const pct = Math.max(0, Math.min(100, Math.round(value * 100)))
  return (
    <div className={`h-2 w-full overflow-hidden rounded-full bg-ink-900/10 ${className}`} role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
      <div className="h-full rounded-full transition-all duration-500" style={{ width: `${pct}%`, backgroundColor: color }} />
    </div>
  )
}

export function Difficulty({ level, showLabel = true }: { level: number; showLabel?: boolean }) {
  return (
    <span className="inline-flex items-center gap-1.5" title={`Difficulty ${level}/5: ${difficultyLabel[level]}`}>
      <span className="flex gap-0.5">
        {[1, 2, 3, 4, 5].map((i) => (
          <span key={i} className={`h-2 w-2 rounded-full ${i <= level ? 'bg-crimson' : 'bg-ink-900/15'}`} />
        ))}
      </span>
      {showLabel && <span className="text-xs font-medium text-ink-700/80">{difficultyLabel[level]}</span>}
    </span>
  )
}

export function SectionTitle({ eyebrow, title, children }: { eyebrow?: string; title: string; children?: ReactNode }) {
  return (
    <div className="mb-6">
      {eyebrow && <div className="mb-1 text-xs font-semibold uppercase tracking-[0.18em] text-crimson">{eyebrow}</div>}
      <h2 className="font-display text-2xl font-semibold text-ink-950 sm:text-3xl">{title}</h2>
      {children && <p className="mt-2 max-w-3xl text-ink-700/90">{children}</p>}
    </div>
  )
}

export function CheckIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="currentColor" aria-hidden>
      <path fillRule="evenodd" d="M16.7 5.3a1 1 0 0 1 0 1.4l-7.5 7.5a1 1 0 0 1-1.4 0L3.3 9.7a1 1 0 1 1 1.4-1.4l3.8 3.8 6.8-6.8a1 1 0 0 1 1.4 0Z" clipRule="evenodd" />
    </svg>
  )
}

export function StarIcon({ filled, className = 'h-4 w-4' }: { filled: boolean; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth={1.8} aria-hidden>
      <path strokeLinejoin="round" d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z" />
    </svg>
  )
}

export function ArrowRight({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 10h12m-5-5 5 5-5 5" />
    </svg>
  )
}
