import { useSyncExternalStore } from 'react'

export interface ProgressState {
  modulesDone: string[]
  problemsSolved: string[]
  problemsStarred: string[]
  notes: Record<string, string>
  hoursPerWeek: number
  activity: string[]
}

const KEY = 'xmath-progress-v1'

const initial: ProgressState = {
  modulesDone: [],
  problemsSolved: [],
  problemsStarred: [],
  notes: {},
  hoursPerWeek: 10,
  activity: [],
}

function load(): ProgressState {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return initial
    return { ...initial, ...JSON.parse(raw) }
  } catch {
    return initial
  }
}

let state: ProgressState = typeof window === 'undefined' ? initial : load()
const listeners = new Set<() => void>()

function emit() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    // storage may be unavailable (private mode); progress then lives in memory only
  }
  listeners.forEach((l) => l())
}

export function todayKey(d = new Date()): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

function withActivity(s: ProgressState): ProgressState {
  const t = todayKey()
  return s.activity.includes(t) ? s : { ...s, activity: [...s.activity, t] }
}

function toggle(list: string[], id: string): string[] {
  return list.includes(id) ? list.filter((x) => x !== id) : [...list, id]
}

export const progress = {
  toggleModule(id: string) {
    state = withActivity({ ...state, modulesDone: toggle(state.modulesDone, id) })
    emit()
  },
  toggleSolved(id: string) {
    state = withActivity({ ...state, problemsSolved: toggle(state.problemsSolved, id) })
    emit()
  },
  toggleStar(id: string) {
    state = { ...state, problemsStarred: toggle(state.problemsStarred, id) }
    emit()
  },
  setNote(id: string, note: string) {
    state = { ...state, notes: { ...state.notes, [id]: note } }
    emit()
  },
  setHours(h: number) {
    state = { ...state, hoursPerWeek: h }
    emit()
  },
  reset() {
    state = initial
    emit()
  },
}

function subscribe(cb: () => void) {
  listeners.add(cb)
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      state = load()
      cb()
    }
  }
  window.addEventListener('storage', onStorage)
  return () => {
    listeners.delete(cb)
    window.removeEventListener('storage', onStorage)
  }
}

export function useProgress(): ProgressState {
  return useSyncExternalStore(subscribe, () => state, () => initial)
}

export function streak(activity: string[]): number {
  const set = new Set(activity)
  const d = new Date()
  if (!set.has(todayKey(d))) d.setDate(d.getDate() - 1)
  let n = 0
  while (set.has(todayKey(d))) {
    n++
    d.setDate(d.getDate() - 1)
  }
  return n
}
