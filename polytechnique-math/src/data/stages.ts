import type { Stage } from './types'

export const stages: Stage[] = [
  {
    id: 'foundations',
    order: 1,
    short: 'Foundations',
    title: 'Foundations: proof, algebra and calculus',
    period: 'Lycée (Terminale, spécialité maths + maths expertes)',
    where: 'High school, or self-study before prépa',
    summary:
      'Everything at École polytechnique rests on being fluent with proofs, algebraic manipulation, complex numbers and single-variable calculus. This stage turns "doing exercises" into "writing arguments".',
    goals: [
      'Write rigorous proofs: direct, by contradiction, by induction',
      'Manipulate sums, products, inequalities and complex numbers without hesitation',
      'Master limits, derivatives and integrals of one real variable',
      'Know the basics of divisibility, congruences and counting',
    ],
    milestone: {
      title: 'Admission to a classe préparatoire (MPSI / MP2I)',
      body: 'Selective prépas look for strong maths grades plus "maths expertes". The real goal is to arrive comfortable with proof writing, since the first weeks of prépa move fast.',
    },
    accent: '#0ea5e9',
  },
  {
    id: 'prepa1',
    order: 2,
    short: 'Prépa year 1',
    title: 'Classe préparatoire, year 1 (MPSI / MP2I)',
    period: 'First year of CPGE, about 12 hours of maths per week',
    where: 'Lycée with CPGE (e.g. Louis-le-Grand, Henri-IV, Sainte-Geneviève, Hoche, Le Parc, Thiers...)',
    summary:
      'The first year rebuilds analysis and algebra from axioms: real numbers, sequences, continuity, differentiability, Riemann integration, arithmetic, polynomials, linear algebra and finite probability. Weekly "colles" (oral exams) train you to solve problems live in front of an examiner.',
    goals: [
      'Construct epsilon-delta arguments fluently',
      'Think of linear algebra in terms of maps, kernels, images and bases, not just matrices',
      'Handle polynomials, arithmetic in Z, and group axioms',
      'Solve a fresh problem at the board in 50 minutes (colles)',
    ],
    milestone: {
      title: 'Admission to MP* (or MPI*)',
      body: 'Students who will realistically aim for X go to a "star" class in year 2. Ranking is based on homework, tests (DS) and colles throughout year 1.',
    },
    accent: '#6366f1',
  },
  {
    id: 'prepa2',
    order: 3,
    short: 'Prépa year 2',
    title: 'Classe préparatoire, year 2 (MP / MP*) and the X-ENS exam',
    period: 'Second (sometimes "5/2" third) year of CPGE',
    where: 'MP* class, ending with the concours X-ENS',
    summary:
      'Year 2 is where the X-level material lives: algebraic structures, reduction of endomorphisms, Euclidean spaces, topology of normed spaces, series and power series, integration on arbitrary intervals, discrete probability and multivariable calculus. The concours X-ENS rewards depth, creativity and speed.',
    goals: [
      'Diagonalize and trigonalize, and know when it is impossible',
      'Use compactness, completeness and connectedness as tools',
      'Swap limits, sums and integrals with the right theorem every time',
      'Solve long, multi-part problems (4-hour written papers) and unseen oral problems',
    ],
    milestone: {
      title: 'Concours X-ENS (filière MP or MPI)',
      body: 'Written papers (two 4-hour mathematics papers plus physics, computer science, French and languages) select the "admissibles". Then come oral exams, including a demanding mathematics oral where you face an unseen problem and must think aloud with the examiner. Past papers are published on the concours website.',
    },
    accent: '#8b5cf6',
  },
  {
    id: 'x1',
    order: 4,
    short: 'X year 1',
    title: 'École polytechnique, year 1: the mathematical core',
    period: 'Cycle ingénieur, 1st year (after the military and civic training period)',
    where: 'Palaiseau campus, Department of Mathematics (CMAP and CMLS labs)',
    summary:
      'The first year at X replaces prépa techniques with modern frameworks: Lebesgue integration, rigorous probability theory, complex analysis, functional analysis and Hilbert spaces, algebra, and numerical analysis. The emphasis shifts from computation to structure.',
    goals: [
      'Use measure theory: monotone and dominated convergence, Fubini, Lp spaces',
      'Model randomness rigorously: laws, independence, LLN and CLT',
      'Compute with residues and understand holomorphic rigidity',
      'Work in infinite-dimensional spaces (Hilbert, Banach)',
    ],
    milestone: {
      title: 'Choosing your mathematical direction',
      body: 'By the end of year 1, students choose second-year courses that point either toward pure mathematics, applied mathematics, or a mix. Exact course titles and codes change from year to year: always check the official X course catalogue.',
    },
    accent: '#d946ef',
  },
  {
    id: 'x2',
    order: 5,
    short: 'X year 2',
    title: 'École polytechnique, year 2: deepening',
    period: 'Cycle ingénieur, 2nd year',
    where: 'Advanced mathematics courses and small-group seminars',
    summary:
      'Year 2 offers the classic graduate-level pillars: distributions, Fourier analysis and PDEs; Galois theory; number theory; differential geometry; and stochastic processes. This is where you meet the language of research mathematics.',
    goals: [
      'Solve PDEs with distributions and the Fourier transform',
      'Understand field extensions and why the quintic is not solvable by radicals',
      'Work with manifolds, tangent spaces and differential forms',
      'Analyze Markov chains and martingales',
    ],
    milestone: {
      title: 'Programme d’approfondissement (PA)',
      body: 'Students apply to a third-year specialization program, for example in Mathematics or Applied Mathematics. A research project or internship ("stage de recherche") is often decisive.',
    },
    accent: '#f43f5e',
  },
  {
    id: 'x3',
    order: 6,
    short: 'X years 3-4',
    title: 'Specialization and research (years 3-4, Master, PhD)',
    period: 'Programme d’approfondissement, then a Master (M2) or graduate program',
    where: 'X, IP Paris, Paris-Saclay, ENS, Sorbonne, or abroad',
    summary:
      'Years 3 and 4 specialize: pure mathematics (algebraic geometry, Lie groups, spectral theory, ergodic theory) or applied mathematics (stochastic calculus, optimal control, statistical learning, numerical PDEs). Many students continue into a Master 2 and a PhD.',
    goals: [
      'Read research papers in your area',
      'Complete a research internship and write a thesis-style report',
      'Choose between academic research, quantitative finance, data science, or engineering R&D',
    ],
    milestone: {
      title: 'Becoming a research-level problem solver',
      body: 'The end goal: you can take an open-ended problem, find the right framework, and push it to a result. That is what the whole curriculum is training.',
    },
    accent: '#f97316',
  },
]

export const stageById = Object.fromEntries(stages.map((s) => [s.id, s])) as Record<string, Stage>
