import { foundationsModules } from './modules/foundations'
import { prepa1Modules } from './modules/prepa1'
import { prepa2Modules } from './modules/prepa2'
import { x1Modules } from './modules/x1'
import { x2Modules } from './modules/x2'
import { x3Modules } from './modules/x3'
import { prepaProblems } from './problems-prepa'
import { xProblems } from './problems-x'
import { olympiadProblems, OLYMPIAD_MODULE } from './problems-olympiad'
import { stages, stageById } from './stages'
import { strategies, strategyById } from './strategies'
import type { Module, Problem } from './types'

export { stages, stageById, strategies, strategyById, OLYMPIAD_MODULE }

export const modules: Module[] = [
  ...foundationsModules,
  ...prepa1Modules,
  ...prepa2Modules,
  ...x1Modules,
  ...x2Modules,
  ...x3Modules,
]

export const moduleById = Object.fromEntries(modules.map((m) => [m.id, m])) as Record<string, Module>

export const problems: Problem[] = [...prepaProblems, ...xProblems, ...olympiadProblems]

export const problemById = Object.fromEntries(problems.map((p) => [p.id, p])) as Record<string, Problem>

export function modulesOfStage(stageId: string): Module[] {
  return modules.filter((m) => m.stageId === stageId)
}

export function problemsOfModule(moduleId: string): Problem[] {
  return problems.filter((p) => p.moduleId === moduleId)
}

export function problemsOfStrategy(strategyId: string): Problem[] {
  return problems.filter((p) => p.strategies.includes(strategyId))
}

export function stageOfProblem(p: Problem): string {
  if (p.moduleId === OLYMPIAD_MODULE) return OLYMPIAD_MODULE
  return moduleById[p.moduleId]?.stageId ?? OLYMPIAD_MODULE
}

export function problemContext(p: Problem): string {
  if (p.moduleId === OLYMPIAD_MODULE) return 'Problem-solving track'
  return moduleById[p.moduleId]?.title ?? ''
}

export const difficultyLabel: Record<number, string> = {
  1: 'Warm-up',
  2: 'Standard',
  3: 'Concours',
  4: 'Oral X-ENS',
  5: 'Olympiad',
}
