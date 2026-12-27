import type { Module } from '../types'

const r = String.raw

export const x3Modules: Module[] = [
  {
    id: 'pure-track',
    stageId: 'x3',
    title: 'Pure Mathematics Track',
    tagline: 'Geometry, algebra and analysis at research level',
    hours: 120,
    overview:
      'The pure mathematics specialization prepares for a Master 2 and a PhD. Typical subjects include algebraic geometry, algebraic topology, Riemann surfaces, Lie groups and Lie algebras, spectral theory, dynamical systems and ergodic theory. Exact course offerings vary by year.',
    topics: [
      'Algebraic topology: fundamental group, coverings, homology',
      'Riemann surfaces and complex geometry',
      'Lie groups and Lie algebras, representations',
      'Commutative algebra and algebraic geometry (varieties, schemes)',
      'Spectral theory, dynamical systems and ergodic theory',
    ],
    keyIdeas: [
      {
        title: 'Invariants distinguish spaces',
        body: r`The fundamental group $\pi_1$ and homology groups are algebraic invariants of spaces: $\pi_1(S^1)\cong\mathbb{Z}$ while $\pi_1(S^2)$ is trivial, so a circle and a sphere are not homeomorphic. Brouwer’s fixed point theorem in dimension 2 follows.`,
      },
      {
        title: 'Geometry ↔ algebra',
        body: r`Algebraic geometry translates geometric objects (zero sets of polynomials) into algebra (ideals, rings). Hilbert’s Nullstellensatz is the dictionary: over $\mathbb{C}$, points of $V(I)$ correspond to maximal ideals containing $I$.`,
      },
    ],
    theorems: [
      {
        name: 'Hilbert’s Nullstellensatz',
        statement: r`If $K$ is algebraically closed and $I\subset K[X_1,\dots,X_n]$ is an ideal, then the polynomials vanishing on $V(I)$ are exactly the radical $\sqrt I$.`,
      },
      {
        name: 'Riemann-Roch (for compact Riemann surfaces)',
        statement: r`For a divisor $D$ on a compact Riemann surface of genus $g$: $\ell(D)-\ell(K-D)=\deg D-g+1$.`,
      },
    ],
    solverLens: [
      'Research problems are rarely solved head-on: the art is finding the right invariant or the right category to work in.',
      'Reading a paper is problem solving: reconstruct every proof yourself before reading it.',
    ],
    resources: [
      { title: 'Algebraic Topology', author: 'Allen Hatcher', note: 'Freely available online; the standard text.' },
      { title: 'The Rising Sea: Foundations of Algebraic Geometry', author: 'Ravi Vakil', note: 'Freely available notes; modern and lively.' },
    ],
  },
  {
    id: 'applied-track',
    stageId: 'x3',
    title: 'Applied Mathematics Track',
    tagline: 'Stochastic calculus, control, learning, numerics',
    hours: 120,
    overview:
      'The applied mathematics specialization covers stochastic calculus and mathematical finance, optimal control, statistical learning, numerical methods for PDEs and Monte Carlo methods. It leads to research in applied mathematics, quantitative finance, data science and scientific computing.',
    topics: [
      'Brownian motion, Itô calculus, stochastic differential equations',
      'Mathematical finance: arbitrage, Black-Scholes',
      'Optimal control, dynamic programming, Hamilton-Jacobi-Bellman',
      'Statistical learning theory, high-dimensional statistics',
      'Finite elements, Monte Carlo and stochastic simulation',
    ],
    keyIdeas: [
      {
        title: 'Itô’s formula',
        body: r`For Brownian motion $W$ and $f\in C^2$: $df(W_t)=f'(W_t)\,dW_t+\frac12 f''(W_t)\,dt$. The extra term comes from $(dW_t)^2=dt$: Brownian paths are rough.`,
      },
      {
        title: 'Bias-variance trade-off',
        body: r`The error of a learned predictor splits into approximation error (model too simple) and estimation error (model too complex for the data). Learning theory quantifies this with complexity measures (VC dimension, Rademacher complexity).`,
      },
    ],
    theorems: [
      {
        name: 'Itô isometry',
        statement: r`For an adapted process $H$ with $E\int_0^t H_s^2\,ds<\infty$: $E\left[\left(\int_0^t H_s\,dW_s\right)^2\right]=E\int_0^t H_s^2\,ds$.`,
      },
      {
        name: 'Lax-Milgram',
        statement: r`If $a$ is a continuous coercive bilinear form on a Hilbert space $H$ and $\ell\in H'$, there is a unique $u\in H$ with $a(u,v)=\ell(v)$ for all $v\in H$. This is the foundation of the finite element method.`,
      },
    ],
    solverLens: [
      'Computing moments of stochastic processes: apply Itô’s formula, take expectations, solve the resulting ODE.',
      'Applied problems reward modeling skill: choose a mathematical framework simple enough to solve but rich enough to matter.',
    ],
    resources: [
      { title: 'Stochastic Differential Equations', author: 'Bernt Øksendal', note: 'The most readable introduction to SDEs.' },
      { title: 'Brownian Motion and Stochastic Calculus', author: 'Ioannis Karatzas & Steven Shreve', note: 'The rigorous reference.' },
    ],
  },
]
