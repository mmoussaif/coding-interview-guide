import type { Module } from '../types'

const r = String.raw

export const x2Modules: Module[] = [
  {
    id: 'fourier-pde',
    stageId: 'x2',
    title: 'Distributions, Fourier Analysis and PDEs',
    tagline: 'Generalized functions and waves',
    hours: 50,
    overview:
      'Distributions let you differentiate anything (even the Dirac mass), and the Fourier transform turns derivatives into multiplications. Together they are the standard tools to solve the heat, wave and Laplace equations, and the gateway to modern PDE theory.',
    topics: [
      'Fourier series: Dirichlet, Fejér, Parseval',
      'Fourier transform on L¹ and L², Plancherel',
      'Test functions, distributions, derivatives of distributions',
      'Convolution, fundamental solutions',
      'Heat, wave and Laplace equations; Sobolev spaces (introduction)',
    ],
    keyIdeas: [
      {
        title: 'Derivatives become multiplications',
        body: r`With $\hat f(\xi)=\int f(x)e^{-ix\xi}\,dx$: $\widehat{f'}(\xi)=i\xi\hat f(\xi)$. The heat equation $\partial_t u=\partial_x^2u$ becomes $\partial_t\hat u=-\xi^2\hat u$, an ODE in $t$ for each $\xi$.`,
      },
      {
        title: 'Everything is differentiable as a distribution',
        body: r`A distribution is a continuous linear form on test functions. Its derivative is defined by $\langle T',\varphi\rangle=-\langle T,\varphi'\rangle$. The Heaviside function has derivative $\delta_0$.`,
      },
    ],
    theorems: [
      {
        name: 'Parseval (Fourier series)',
        statement: r`For $f\in L^2(0,2\pi)$ with coefficients $c_n=\frac1{2\pi}\int_0^{2\pi}f(t)e^{-int}dt$: $\frac{1}{2\pi}\int_0^{2\pi}|f|^2=\sum_{n\in\mathbb{Z}}|c_n|^2$.`,
      },
      {
        name: 'Plancherel',
        statement: r`The Fourier transform extends to a bijection of $L^2(\mathbb{R})$ with $\|\hat f\|_2^2=2\pi\|f\|_2^2$ (with the convention above).`,
      },
    ],
    solverLens: [
      'Parseval applied to a well-chosen function computes numerical series like Σ 1/n² and Σ 1/n⁴.',
      'Linear PDE with constant coefficients on R or a torus? Apply the Fourier transform.',
    ],
    resources: [
      { title: 'Fourier Analysis: An Introduction', author: 'Elias M. Stein & Rami Shakarchi', note: 'Princeton Lectures in Analysis, vol. I.' },
      { title: 'Cours d’analyse: théorie des distributions et analyse de Fourier', author: 'Jean-Michel Bony', note: 'From the École polytechnique course.' },
    ],
  },
  {
    id: 'galois-theory',
    stageId: 'x2',
    title: 'Galois Theory',
    tagline: 'Symmetries of roots',
    hours: 40,
    overview:
      'Galois theory associates a group to a polynomial: the group of symmetries of its roots that respect all algebraic relations. Field extensions correspond to subgroups, which explains ruler-and-compass constructions and the insolvability of the general quintic.',
    topics: [
      'Field extensions, degree, tower law',
      'Algebraic elements, minimal polynomials',
      'Splitting fields, normal and separable extensions, finite fields',
      'Galois correspondence',
      'Solvability by radicals; constructible numbers',
    ],
    keyIdeas: [
      {
        title: 'Tower law',
        body: r`For $K\subset L\subset M$: $[M:K]=[M:L][L:K]$. A number constructible with ruler and compass has degree a power of $2$ over $\mathbb{Q}$, so $\sqrt[3]{2}$ (degree 3) is not constructible: you cannot double the cube.`,
      },
      {
        title: 'The Galois correspondence',
        body: r`For a finite Galois extension $L/K$ with group $G$, intermediate fields $K\subset F\subset L$ correspond bijectively to subgroups $H\subset G$, via $F\mapsto\operatorname{Gal}(L/F)$ and $H\mapsto L^H$.`,
      },
    ],
    theorems: [
      {
        name: 'Fundamental theorem of Galois theory',
        statement: r`If $L/K$ is finite Galois, then $|\operatorname{Gal}(L/K)|=[L:K]$ and $H\mapsto L^H$ is an inclusion-reversing bijection between subgroups and intermediate fields; normal subgroups correspond to Galois sub-extensions.`,
      },
      {
        name: 'Abel-Ruffini (Galois form)',
        statement: r`A polynomial over $\mathbb{Q}$ is solvable by radicals iff its Galois group is solvable. Since $S_5$ is not solvable, some quintics are not solvable by radicals.`,
      },
    ],
    solverLens: [
      'To show a number is irrational or of a given degree, find its minimal polynomial and use the tower law.',
      'Symmetric functions of conjugates are rational: a recurring trick in competition algebra.',
    ],
    resources: [
      { title: 'Galois Theory', author: 'Ian Stewart', note: 'Historical and very readable.' },
      { title: 'Algèbre corporelle', author: 'Antoine Chambert-Loir', note: 'Éditions de l’École polytechnique.' },
    ],
  },
  {
    id: 'number-theory',
    stageId: 'x2',
    title: 'Number Theory',
    tagline: 'From congruences to algebraic integers',
    hours: 40,
    overview:
      'Number theory at X goes from quadratic reciprocity to rings of integers in number fields and analytic tools such as Dirichlet series. It is the most direct continuation of olympiad number theory into research mathematics.',
    topics: [
      'Finite fields, structure of (Z/nZ)*',
      'Quadratic residues, Legendre symbol, quadratic reciprocity',
      'Gaussian integers and sums of two squares',
      'Rings of integers, ideals, introduction to algebraic number theory',
      'Dirichlet series, primes in arithmetic progressions (introduction)',
    ],
    keyIdeas: [
      {
        title: 'Factor in a bigger ring',
        body: r`$a^2+b^2=(a+bi)(a-bi)$ in $\mathbb{Z}[i]$. Since $\mathbb{Z}[i]$ is a principal ideal domain (it is Euclidean for the norm $N(a+bi)=a^2+b^2$), arithmetic there answers questions about sums of squares in $\mathbb{Z}$.`,
      },
      {
        title: 'Euler’s criterion',
        body: r`For an odd prime $p$ and $p\nmid a$: $a^{(p-1)/2}\equiv\left(\frac ap\right)\pmod p$. In particular $-1$ is a square mod $p$ iff $p\equiv1\pmod4$.`,
      },
    ],
    theorems: [
      {
        name: 'Quadratic reciprocity',
        statement: r`For distinct odd primes $p,q$: $\left(\frac pq\right)\left(\frac qp\right)=(-1)^{\frac{p-1}2\cdot\frac{q-1}2}$.`,
      },
      {
        name: 'Fermat’s two squares theorem',
        statement: r`An odd prime $p$ is a sum of two squares iff $p\equiv1\pmod4$.`,
      },
    ],
    solverLens: [
      'Quadratic residues are the main obstruction tool: show an equation has no solution modulo a well-chosen prime.',
      'Diophantine equations often become simpler in Z[i], Z[ω] or Z[√2].',
    ],
    resources: [
      { title: 'A Classical Introduction to Modern Number Theory', author: 'Kenneth Ireland & Michael Rosen', note: 'The standard bridge from elementary to modern number theory.' },
      { title: 'A Course in Arithmetic', author: 'Jean-Pierre Serre', note: 'Quadratic forms and Dirichlet’s theorem.' },
    ],
  },
  {
    id: 'differential-geometry',
    stageId: 'x2',
    title: 'Differential Geometry',
    tagline: 'Manifolds, curves and surfaces',
    hours: 40,
    overview:
      'Differential geometry studies smooth spaces that locally look like R^n. Starting from submanifolds of R^n defined by equations, you learn tangent spaces, vector fields, differential forms and curvature: the language of general relativity and of modern geometry.',
    topics: [
      'Inverse and implicit function theorems',
      'Submanifolds of R^n, tangent spaces, regular values',
      'Abstract manifolds, smooth maps, vector fields and flows',
      'Differential forms, exterior derivative, Stokes’ theorem',
      'Curves and surfaces: curvature, Gauss’s Theorema Egregium',
    ],
    keyIdeas: [
      {
        title: 'Regular value theorem',
        body: r`If $f:\mathbb{R}^{n}\to\mathbb{R}^p$ is smooth and $df_x$ is surjective for every $x\in f^{-1}(c)$, then $f^{-1}(c)$ is a submanifold of dimension $n-p$, with tangent space $\ker df_x$.`,
      },
      {
        title: 'Stokes unifies calculus',
        body: r`$\int_M d\omega=\int_{\partial M}\omega$ contains the fundamental theorem of calculus, Green’s theorem, the divergence theorem and Kelvin-Stokes as special cases.`,
      },
    ],
    theorems: [
      {
        name: 'Inverse function theorem',
        statement: r`If $f$ is $C^1$ near $a$ and $df_a$ is invertible, then $f$ is a $C^1$ diffeomorphism from a neighborhood of $a$ onto a neighborhood of $f(a)$.`,
      },
      {
        name: 'Stokes’ theorem',
        statement: r`For a compact oriented manifold with boundary $M$ of dimension $n$ and a smooth $(n-1)$-form $\omega$: $\int_M d\omega=\int_{\partial M}\omega$.`,
      },
    ],
    solverLens: [
      'Constrained optimization on a submanifold: at an extremum, ∇f is orthogonal to the tangent space (Lagrange multipliers, geometrically).',
      'Local invertibility questions: compute the differential and check it is invertible.',
    ],
    resources: [
      { title: 'An Introduction to Differential Manifolds', author: 'Jacques Lafontaine', note: 'French-school approach, very clear.' },
      { title: 'Introduction to Smooth Manifolds', author: 'John M. Lee', note: 'The comprehensive standard reference.' },
    ],
  },
  {
    id: 'stochastic-processes',
    stageId: 'x2',
    title: 'Stochastic Processes',
    tagline: 'Markov chains and martingales',
    hours: 40,
    overview:
      'Randomness evolving in time: Markov chains (memoryless evolution) and martingales (fair games). These are the building blocks of applied probability, statistical physics, queueing theory and mathematical finance, and the step before Brownian motion.',
    topics: [
      'Conditional expectation',
      'Markov chains: transition matrices, recurrence and transience, invariant measures',
      'Convergence to equilibrium, ergodic theorem for Markov chains',
      'Discrete-time martingales, stopping times, optional stopping',
      'Martingale convergence theorems; introduction to Brownian motion',
    ],
    keyIdeas: [
      {
        title: 'Martingales are fair games',
        body: r`$(M_n)$ is a martingale if $E[M_{n+1}\mid\mathcal F_n]=M_n$. Under suitable conditions, stopping a martingale at a stopping time $T$ does not change its mean: $E[M_T]=E[M_0]$.`,
      },
      {
        title: 'First-step analysis',
        body: r`For a Markov chain, condition on the first step to get linear equations for hitting probabilities and expected hitting times.`,
      },
    ],
    theorems: [
      {
        name: 'Optional stopping theorem',
        statement: r`If $(M_n)$ is a martingale and $T$ a stopping time such that $T$ is bounded, or $(M_{n\wedge T})$ is bounded and $T<\infty$ a.s., then $E[M_T]=E[M_0]$.`,
      },
      {
        name: 'Ergodic theorem for Markov chains',
        statement: r`For an irreducible positive recurrent chain with invariant law $\pi$, the fraction of time spent in state $x$ converges a.s. to $\pi(x)$.`,
      },
    ],
    solverLens: [
      'Gambler’s ruin and many hitting problems: find the right martingale, then apply optional stopping.',
      'Random walks on graphs: first-step analysis turns probability into linear algebra.',
    ],
    resources: [
      { title: 'Probability with Martingales', author: 'David Williams', note: 'The classic introduction to martingales.' },
      { title: 'Markov Chains', author: 'James R. Norris', note: 'Concise and rigorous.' },
    ],
  },
]
