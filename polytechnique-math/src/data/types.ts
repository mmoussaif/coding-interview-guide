export type Difficulty = 1 | 2 | 3 | 4 | 5

export interface Resource {
  title: string
  author: string
  note: string
}

export interface KeyIdea {
  title: string
  body: string
}

export interface Theorem {
  name: string
  statement: string
}

export interface Module {
  id: string
  stageId: string
  title: string
  tagline: string
  hours: number
  overview: string
  topics: string[]
  keyIdeas: KeyIdea[]
  theorems: Theorem[]
  solverLens: string[]
  resources: Resource[]
}

export interface Stage {
  id: string
  order: number
  short: string
  title: string
  period: string
  where: string
  summary: string
  goals: string[]
  milestone: { title: string; body: string }
  accent: string
}

export interface Problem {
  id: string
  title: string
  moduleId: string
  difficulty: Difficulty
  strategies: string[]
  statement: string
  hints: string[]
  solution: string
  takeaway: string
}

export interface Strategy {
  id: string
  name: string
  oneLiner: string
  idea: string
  signals: string[]
  example: { problem: string; solution: string }
}
