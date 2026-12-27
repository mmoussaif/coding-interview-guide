import type { Module } from '../types'

const r = String.raw

export const x1Modules: Module[] = [
  {
    id: 'measure-integration',
    stageId: 'x1',
    title: 'Measure Theory and Lebesgue Integration',
    tagline: 'The modern theory of integration',
    hours: 50,
    overview:
      'The Riemann integral cannot handle limits well. Lebesgue’s theory measures sets first, then integrates functions by slicing their range. The payoff: clean convergence theorems, Fubini, and the Lp spaces that underlie probability, Fourier analysis and PDEs.',
    topics: [
      'σ-algebras, measures, Lebesgue measure on R^d',
      'Measurable functions, simple functions, the Lebesgue integral',
      'Monotone convergence, Fatou’s lemma, dominated convergence',
      'Product measures, Fubini-Tonelli, change of variables',
      'Lp spaces, Hölder and Minkowski inequalities, completeness',
    ],
    keyIdeas: [
      {
        title: 'Integrate by slicing the range',
        body: r`Approximate $f\ge0$ from below by simple functions $\sum a_i\mathbf 1_{A_i}$ whose integral is $\sum a_i\mu(A_i)$. The integral is the supremum of these. This makes monotone convergence almost a tautology.`,
      },
      {
        title: '"Almost everywhere"',
        body: r`Sets of measure zero do not matter for integrals. $\mathbb{Q}$ has Lebesgue measure $0$, so $\mathbf 1_{\mathbb{Q}}$ (not Riemann integrable) has Lebesgue integral $0$.`,
      },
      {
        title: 'Tonelli for free, Fubini with care',
        body: r`For non-negative measurable functions, you can always swap the order of integration (Tonelli). For signed functions, check first that $\iint |f|<\infty$ (Fubini).`,
      },
    ],
    theorems: [
      {
        name: 'Monotone convergence theorem',
        statement: r`If $0\le f_n\uparrow f$ pointwise, then $\int f_n\,d\mu\uparrow\int f\,d\mu$.`,
      },
      {
        name: 'Dominated convergence theorem',
        statement: r`If $f_n\to f$ a.e. and $|f_n|\le g$ with $g\in L^1$, then $f\in L^1$ and $\int|f_n-f|\,d\mu\to0$.`,
      },
      {
        name: 'Riesz-Fischer',
        statement: r`For $1\le p\le\infty$, $L^p(\mu)$ is a Banach space; $L^2(\mu)$ is a Hilbert space.`,
      },
    ],
    solverLens: [
      'Markov’s inequality μ(f ≥ t) ≤ (1/t)∫f is the simplest bridge between integrals and sizes of sets.',
      'To show a series of functions converges a.e., show the integral of the sum of absolute values is finite.',
    ],
    resources: [
      { title: 'Measure Theory, Probability, and Stochastic Processes', author: 'Jean-François Le Gall', note: 'A complete, modern French-school treatment (English edition, Springer).' },
      { title: 'Real and Complex Analysis', author: 'Walter Rudin', note: 'The classic graduate text.' },
    ],
  },
  {
    id: 'probability-theory',
    stageId: 'x1',
    title: 'Probability Theory',
    tagline: 'Randomness on solid foundations',
    hours: 45,
    overview:
      'With measure theory, probability becomes a branch of analysis: random variables are measurable functions, expectations are integrals. You study laws, independence, the various modes of convergence, the strong law of large numbers and the central limit theorem.',
    topics: [
      'Probability spaces, random variables, laws, densities',
      'Independence, Borel-Cantelli lemmas',
      'Characteristic functions',
      'Convergence: almost sure, in probability, in Lp, in law',
      'Strong law of large numbers, central limit theorem',
      'Gaussian vectors, conditional expectation (introduction)',
    ],
    keyIdeas: [
      {
        title: 'Characteristic functions',
        body: r`$\varphi_X(t)=E[e^{itX}]$ determines the law of $X$; independence turns sums into products; and Lévy’s theorem says convergence in law is pointwise convergence of $\varphi$. This is the standard route to the CLT.`,
      },
      {
        title: 'Borel-Cantelli',
        body: r`If $\sum P(A_n)<\infty$, then almost surely only finitely many $A_n$ occur. It converts summable probabilities into almost-sure statements.`,
      },
    ],
    theorems: [
      {
        name: 'Strong law of large numbers',
        statement: r`If $(X_n)$ are i.i.d. and integrable with mean $m$, then $\frac{X_1+\dots+X_n}{n}\to m$ almost surely.`,
      },
      {
        name: 'Central limit theorem',
        statement: r`If $(X_n)$ are i.i.d. with mean $m$ and variance $\sigma^2\in(0,\infty)$, then $\frac{X_1+\dots+X_n-nm}{\sigma\sqrt n}$ converges in law to $\mathcal N(0,1)$.`,
      },
    ],
    solverLens: [
      'To study a product of random variables, take logarithms and use the law of large numbers.',
      'A probabilistic interpretation can prove analytic results (e.g. Bernstein polynomials prove Weierstrass’s approximation theorem).',
    ],
    resources: [
      { title: 'Aléatoire', author: 'Sylvie Méléard', note: 'Textbook from the École polytechnique probability course (Éditions de l’École polytechnique).' },
      { title: 'Probability with Martingales', author: 'David Williams', note: 'Short, lively, rigorous.' },
    ],
  },
  {
    id: 'complex-analysis',
    stageId: 'x1',
    title: 'Complex Analysis',
    tagline: 'Holomorphic functions and residues',
    hours: 35,
    overview:
      'A function that is complex-differentiable once is automatically infinitely differentiable and analytic. This rigidity produces some of the most elegant theorems in mathematics, and the residue theorem becomes a powerful machine to compute real integrals and sums.',
    topics: [
      'Holomorphic functions, Cauchy-Riemann equations',
      'Cauchy’s integral theorem and formula',
      'Analyticity, isolated zeros, maximum principle',
      'Liouville’s theorem, open mapping theorem',
      'Laurent series, singularities, residue theorem',
    ],
    keyIdeas: [
      {
        title: 'Cauchy’s integral formula',
        body: r`If $f$ is holomorphic on a neighborhood of a closed disc $\bar D$, then for $z\in D$: $f(z)=\frac{1}{2i\pi}\oint_{\partial D}\frac{f(w)}{w-z}\,dw$. Values inside are determined by values on the boundary.`,
      },
      {
        title: 'Residues compute real integrals',
        body: r`Close the real line with a large semicircle, show the arc contributes nothing in the limit, then sum residues: $\oint f=2i\pi\sum\operatorname{Res}(f,a_k)$.`,
      },
    ],
    theorems: [
      {
        name: 'Liouville’s theorem',
        statement: r`A bounded entire function is constant. (Corollary: the fundamental theorem of algebra.)`,
      },
      {
        name: 'Residue theorem',
        statement: r`If $f$ is holomorphic on a simply connected open set except at isolated points $a_k$, and $\gamma$ is a simple closed positively oriented curve avoiding them, then $\oint_\gamma f=2i\pi\sum_{a_k\text{ inside }\gamma}\operatorname{Res}(f,a_k)$.`,
      },
    ],
    solverLens: [
      'Rational integrals over R, trigonometric integrals over [0, 2π], and some series sums are residue computations.',
      'Uniqueness via isolated zeros: two holomorphic functions agreeing on a set with an accumulation point are equal.',
    ],
    resources: [
      { title: 'Complex Analysis', author: 'Elias M. Stein & Rami Shakarchi', note: 'Princeton Lectures in Analysis, vol. II.' },
      { title: 'Complex Analysis', author: 'Lars Ahlfors', note: 'The timeless classic.' },
    ],
  },
  {
    id: 'functional-analysis',
    stageId: 'x1',
    title: 'Functional Analysis and Hilbert Spaces',
    tagline: 'Linear algebra in infinite dimension',
    hours: 40,
    overview:
      'Spaces of functions are infinite-dimensional vector spaces. Hilbert spaces keep the geometry of Euclidean spaces (projections, orthonormal bases), while Banach spaces need new tools (Baire, Hahn-Banach). This is the language of quantum mechanics, PDEs and optimization.',
    topics: [
      'Banach spaces, bounded linear operators, dual spaces',
      'Hilbert spaces, projection onto closed convex sets',
      'Riesz representation theorem, Hilbert bases, Parseval',
      'Baire’s theorem, Banach-Steinhaus, open mapping theorem',
      'Compact operators and the spectral theorem (introduction)',
    ],
    keyIdeas: [
      {
        title: 'Projection on a closed convex set',
        body: r`In a Hilbert space $H$, for every closed convex non-empty $C$ and $x\in H$ there is a unique $p\in C$ minimizing $\|x-p\|$, characterized by $\langle x-p,\,y-p\rangle\le0$ for all $y\in C$.`,
      },
      {
        title: 'Infinite dimension breaks compactness',
        body: r`The closed unit ball of a normed space is compact iff the space is finite-dimensional (Riesz). Compactness must be replaced by weaker notions (weak topologies, compact operators).`,
      },
    ],
    theorems: [
      {
        name: 'Riesz representation theorem',
        statement: r`For every continuous linear form $\ell$ on a Hilbert space $H$, there is a unique $a\in H$ with $\ell(x)=\langle a,x\rangle$ for all $x$.`,
      },
      {
        name: 'Banach-Steinhaus (uniform boundedness)',
        statement: r`If a family of bounded operators on a Banach space is pointwise bounded, it is uniformly bounded in operator norm.`,
      },
    ],
    solverLens: [
      'Existence in infinite dimension: minimize a functional over a closed convex set of a Hilbert space.',
      'Fourier series are just expansions in a Hilbert basis of L²: Parseval gives identities for numerical series.',
    ],
    resources: [
      { title: 'Functional Analysis, Sobolev Spaces and Partial Differential Equations', author: 'Haïm Brezis', note: 'The reference, from the French school.' },
    ],
  },
  {
    id: 'algebra-groups',
    stageId: 'x1',
    title: 'Algebra: Groups and Group Actions',
    tagline: 'Symmetry as a mathematical object',
    hours: 35,
    overview:
      'Groups acting on sets explain symmetry everywhere. Orbits, stabilizers and the class equation give structure theorems about finite groups (Sylow), and representations of groups appear as the bridge to physics and number theory.',
    topics: [
      'Group actions, orbits and stabilizers, Burnside’s formula',
      'Quotient groups, isomorphism theorems',
      'Class equation, p-groups, Sylow theorems',
      'Finite abelian groups',
      'Introduction to linear representations of finite groups',
    ],
    keyIdeas: [
      {
        title: 'Orbit-stabilizer',
        body: r`For a finite group $G$ acting on $X$: $|G\cdot x|=\frac{|G|}{|\operatorname{Stab}(x)|}$. Counting orbits is counting with symmetry.`,
      },
      {
        title: 'The class equation',
        body: r`$|G|=|Z(G)|+\sum_i [G:C_G(x_i)]$, summing over non-central conjugacy classes. For a $p$-group, every term in the sum is divisible by $p$, so the center is non-trivial.`,
      },
    ],
    theorems: [
      {
        name: 'Sylow theorems',
        statement: r`If $|G|=p^a m$ with $p\nmid m$, then $G$ has subgroups of order $p^a$, they are all conjugate, and their number $n_p$ divides $m$ and satisfies $n_p\equiv1\pmod p$.`,
      },
      {
        name: 'Burnside’s lemma',
        statement: r`The number of orbits of a finite group $G$ acting on $X$ is $\frac{1}{|G|}\sum_{g\in G}|\operatorname{Fix}(g)|$.`,
      },
    ],
    solverLens: [
      'Counting colorings up to symmetry: Burnside’s lemma.',
      'Divisibility statements about group orders often follow from counting orbits of a clever action.',
    ],
    resources: [
      { title: 'Cours d’algèbre', author: 'Daniel Perrin', note: 'Groups chapters are excellent.' },
      { title: 'Algebra', author: 'Michael Artin', note: 'Group actions and symmetry chapters.' },
    ],
  },
  {
    id: 'numerical-optimization',
    stageId: 'x1',
    title: 'Numerical Analysis and Optimization',
    tagline: 'Computing and optimizing, with guarantees',
    hours: 35,
    overview:
      'Applied mathematics at X starts with the question: how do we actually compute? Numerical linear algebra, approximation of ODEs and PDEs, and optimization (convexity, optimality conditions, gradient methods) come with proofs of convergence and error bounds.',
    topics: [
      'Conditioning, direct and iterative methods for linear systems',
      'Root finding: fixed point and Newton’s methods',
      'Numerical schemes for ODEs: consistency, stability, convergence',
      'Finite differences for simple PDEs',
      'Convex optimization, Lagrange multipliers, KKT conditions, gradient descent',
    ],
    keyIdeas: [
      {
        title: 'Quadratic convergence of Newton’s method',
        body: r`Near a simple root, $x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)}$ satisfies $|x_{n+1}-x^*|\le C|x_n-x^*|^2$: the number of correct digits roughly doubles at each step.`,
      },
      {
        title: 'Convexity makes local global',
        body: r`For a convex differentiable function, $\nabla f(x^*)=0$ implies $x^*$ is a global minimizer. Strong convexity gives uniqueness and linear convergence of gradient descent.`,
      },
    ],
    theorems: [
      {
        name: 'Lax equivalence principle',
        statement: r`For a consistent linear scheme approximating a well-posed linear problem, stability is equivalent to convergence.`,
      },
      {
        name: 'Lagrange multipliers',
        statement: r`If $x^*$ minimizes $f$ under constraints $g_i(x)=0$ with linearly independent $\nabla g_i(x^*)$, then $\nabla f(x^*)=\sum\lambda_i\nabla g_i(x^*)$ for some $\lambda_i$.`,
      },
    ],
    solverLens: [
      'Error analysis is inequality manipulation: bound the error at step n+1 in terms of step n.',
      'Constrained extremum problems in competitions are often Lagrange multipliers or a convexity argument.',
    ],
    resources: [
      { title: 'Numerical Analysis and Optimization', author: 'Grégoire Allaire', note: 'From the École polytechnique course (Oxford University Press / Éditions de l’X).' },
      { title: 'Convex Optimization', author: 'Stephen Boyd & Lieven Vandenberghe', note: 'Freely available online.' },
    ],
  },
]
