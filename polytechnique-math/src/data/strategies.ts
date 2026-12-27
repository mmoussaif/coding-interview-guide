import type { Strategy } from './types'

const r = String.raw

export const strategies: Strategy[] = [
  {
    id: 'specialize',
    name: 'Specialize: try small cases',
    oneLiner: 'Compute examples until the pattern speaks.',
    idea: r`Pólya’s first rule: if you cannot solve the problem, solve a simpler one. Try $n=1,2,3,4$, special values like $x=0$ or $x=y$, degenerate configurations. You will either see the pattern or see why it fails.`,
    signals: ['A statement “for all n”', 'A functional equation', 'You do not even know what the answer should be'],
    example: {
      problem: r`Let $f:\mathbb{R}\to\mathbb{R}$, not identically zero, satisfy $f(x+y)=f(x)f(y)$. What are $f(0)$ and the sign of $f$?`,
      solution: r`With $x=y=0$: $f(0)=f(0)^2$. If $f(0)=0$ then $f(x)=f(x)f(0)=0$ for all $x$, excluded; so $f(0)=1$. With $y=-x$: $f(x)f(-x)=1$, so $f$ never vanishes, and $f(x)=f(x/2)^2>0$. Special values reveal the structure before any heavy argument.`,
    },
  },
  {
    id: 'reformulate',
    name: 'Change the viewpoint',
    oneLiner: 'Translate the problem into a language where it is easy.',
    idea: r`The same problem can be algebraic, geometric, analytic or probabilistic. Trigonometry becomes complex exponentials, matrix identities become statements about kernels, sums become integrals, products become logarithms of sums. The most powerful move in mathematics is finding the right dictionary.`,
    signals: ['cos(kθ) in a sum', 'A matrix identity like A² = 0', 'A sum with n inside and outside', 'A product of random variables'],
    example: {
      problem: r`Compute $\sum_{k=0}^{n-1}\cos\left(\frac{2k\pi}n\right)$ for $n\ge2$.`,
      solution: r`It is the real part of $\sum_{k=0}^{n-1}\omega^k$ with $\omega=e^{2i\pi/n}\ne1$, which is $\frac{\omega^n-1}{\omega-1}=0$. So the sum is $0$.`,
    },
  },
  {
    id: 'invariants',
    name: 'Invariants and monovariants',
    oneLiner: 'Find what never changes (or only moves one way).',
    idea: r`When a process repeats moves, look for a quantity preserved by every move (parity, a sum, a colouring, the trace, a determinant) or one that strictly decreases (a monovariant), which forces termination. If start and target have different invariants, the target is unreachable.`,
    signals: ['Games and processes with repeated moves', '“Can we reach…?”', '“Prove the process terminates”'],
    example: {
      problem: r`You may replace two numbers $a,b$ on a board by $\frac{a+b}{\sqrt2}$ and $\frac{a-b}{\sqrt2}$. Starting from $(3,4,12)$, can you reach $(4,6,12)$?`,
      solution: r`$\left(\frac{a+b}{\sqrt2}\right)^2+\left(\frac{a-b}{\sqrt2}\right)^2=a^2+b^2$, so the sum of squares is invariant. It equals $169$ at the start and $196$ for the target: unreachable.`,
    },
  },
  {
    id: 'pigeonhole',
    name: 'Pigeonhole principle',
    oneLiner: 'n + 1 objects in n boxes: two share a box.',
    idea: r`If more than $kn$ objects are placed into $n$ boxes, some box contains at least $k+1$ objects. The art is choosing boxes so that "same box" means exactly what you want to prove.`,
    signals: ['“Among any … there exist two…”', 'Existence with no construction in sight', 'Approximation statements (Dirichlet)'],
    example: {
      problem: r`Show that among any $5$ points in a unit square, two are at distance at most $\frac{\sqrt2}{2}$.`,
      solution: r`Cut the square into $4$ squares of side $\frac12$. Two points fall in the same small square, whose diagonal is $\frac{\sqrt2}2$.`,
    },
  },
  {
    id: 'extremal',
    name: 'Extremal principle',
    oneLiner: 'Look at the biggest, smallest, first or last object.',
    idea: r`Choose an object that maximizes or minimizes something (a distance, a degree, a number of wins, a root modulus). Extremal objects have extra properties, and a counterexample often produces a "more extreme" object, contradicting the choice.`,
    signals: ['Finite configurations', 'Existence of a special element', 'Infinite descent arguments'],
    example: {
      problem: r`Show that $\sqrt2$ is irrational using the extremal principle.`,
      solution: r`If $\sqrt2=\frac pq$, choose the representation with $q\ge1$ minimal. Then $\sqrt2=\frac{2q-p}{p-q}$ with $0<p-q<q$ (since $1<\sqrt2<2$), contradicting minimality.`,
    },
  },
  {
    id: 'induction',
    name: 'Induction (and strengthening)',
    oneLiner: 'From n to n + 1, and prove more to assume more.',
    idea: r`Prove a base case and an inductive step. When the step fails, strengthen the statement: a stronger hypothesis gives more to work with. Strong induction (assume all smaller cases) is often more natural.`,
    signals: ['Statements indexed by n', 'Recursive structures', 'An inequality that fails to propagate'],
    example: {
      problem: r`Prove $\sum_{k=1}^n\frac1{k^2}<2$ for all $n$.`,
      solution: r`Direct induction fails (the bound $2$ does not leave room). Prove the stronger $\sum_{k=1}^n\frac1{k^2}\le2-\frac1n$: the step needs $2-\frac1n+\frac1{(n+1)^2}\le2-\frac1{n+1}$, i.e. $\frac{1}{(n+1)^2}\le\frac1{n(n+1)}$, which is true.`,
    },
  },
  {
    id: 'contradiction',
    name: 'Contradiction and contrapositive',
    oneLiner: 'Assume the opposite and push until something breaks.',
    idea: r`Assuming the negation gives you a concrete object to work with: a finite list of primes, a smallest counterexample, a rational representation. Push it to an impossibility.`,
    signals: ['Irrationality, infinitude, impossibility', 'Uniqueness statements', 'Negative statements (“there is no…”)'],
    example: {
      problem: r`Show there is no largest prime.`,
      solution: r`If $p_1,\dots,p_k$ were all the primes, $p_1\cdots p_k+1$ would have a prime factor not in the list.`,
    },
  },
  {
    id: 'double-counting',
    name: 'Count cleverly',
    oneLiner: 'Count the same thing twice; include, then exclude.',
    idea: r`Double counting: count a set in two ways and equate. Inclusion-exclusion: count "at least one property" by alternating sums over intersections. Bijections: show two sets have the same size by matching them.`,
    signals: ['Binomial identities', '“Nobody gets…” / “none of the events…”', 'Incidence structures (people and clubs, points and lines)'],
    example: {
      problem: r`Show that $\sum_{k=0}^n k\binom nk=n2^{n-1}$.`,
      solution: r`Count pairs (committee, president) in a group of $n$: choose the committee then the president ($\sum k\binom nk$), or the president then any subset of the others ($n2^{n-1}$).`,
    },
  },
  {
    id: 'modular',
    name: 'Work modulo n',
    oneLiner: 'Reduce mod small numbers to kill or guide equations.',
    idea: r`Looking at an equation modulo $2,3,4,8,9$ or a well-chosen prime often shows it has no solution, or restricts the possibilities. Squares mod $4$ are $0,1$; mod $8$ odd squares are $1$; cubes mod $9$ are $0,\pm1$.`,
    signals: ['Diophantine equations', 'Divisibility claims', 'Primes of a special form'],
    example: {
      problem: r`Show that $x^2+y^2=4z+3$ has no integer solution.`,
      solution: r`Squares are $0$ or $1$ mod $4$, so $x^2+y^2\in\{0,1,2\}\pmod4$, never $3$.`,
    },
  },
  {
    id: 'pairing',
    name: 'Pairing and symmetry',
    oneLiner: 'Match elements in pairs; only the fixed points remain.',
    idea: r`Group terms in pairs that simplify: $k$ with $n-k$, $x$ with $x^{-1}$, a permutation with its inverse. Unpaired elements (those equal to their partner) carry all the information. Symmetry also lets you assume WLOG an ordering.`,
    signals: ['Products or sums over a group', 'Symmetric expressions', 'Gauss-style sums 1 + 2 + … + n'],
    example: {
      problem: r`Compute $\int_0^{\pi/2}\frac{\sin x}{\sin x+\cos x}dx$.`,
      solution: r`With $x\mapsto\frac\pi2-x$, the integral $I$ equals $\int_0^{\pi/2}\frac{\cos x}{\sin x+\cos x}dx$. Adding: $2I=\frac\pi2$, so $I=\frac\pi4$.`,
    },
  },
  {
    id: 'auxiliary-function',
    name: 'Auxiliary function',
    oneLiner: 'Build the function whose zero you need.',
    idea: r`To prove existence of a point with a property, encode it as a zero of a continuous function $g$ and use the intermediate value theorem, or as a critical point and use Rolle. The creative step is choosing $g$.`,
    signals: ['“Show there exists c such that…”', 'Mean-value-type statements', 'Fixed points'],
    example: {
      problem: r`If $f:[0,1]\to[0,1]$ is continuous, show $f$ has a fixed point.`,
      solution: r`$g(x)=f(x)-x$ satisfies $g(0)\ge0\ge g(1)$; by the IVT, $g$ vanishes.`,
    },
  },
  {
    id: 'inequalities',
    name: 'Classical inequalities',
    oneLiner: 'AM-GM, Cauchy-Schwarz, Jensen, tangent lines.',
    idea: r`Find the equality case first: it tells you which inequality is tight. AM-GM for products vs sums, Cauchy-Schwarz (and its Engel form) for sums of fractions and squares, Jensen for convex functions, tangent-line tricks for sums of $f(x_i)$ under a constraint.`,
    signals: ['Symmetric inequalities', 'Constraints like a + b + c = 1', 'Error bounds in analysis'],
    example: {
      problem: r`For $x>0$, show $x+\frac1x\ge2$.`,
      solution: r`AM-GM: $\frac{x+1/x}{2}\ge\sqrt{x\cdot\frac1x}=1$. Equality at $x=1$.`,
    },
  },
  {
    id: 'density',
    name: 'Density and continuity',
    oneLiner: 'Prove it for nice objects, extend by continuity.',
    idea: r`If both sides of an identity depend continuously on the data, it suffices to prove it on a dense subset: invertible matrices, diagonalizable matrices, polynomials, smooth functions, rationals.`,
    signals: ['Matrix identities over C', 'Statements easy for invertible or diagonalizable matrices', 'Approximation theorems'],
    example: {
      problem: r`Show $\det(I+AB)=\det(I+BA)$ for $A,B\in M_n(\mathbb{C})$.`,
      solution: r`If $A$ is invertible, $I+BA=A^{-1}(I+AB)A$. Both sides are continuous in $A$ and $GL_n(\mathbb{C})$ is dense, so the identity holds for all $A$.`,
    },
  },
  {
    id: 'domination',
    name: 'Swap limits safely',
    oneLiner: 'Domination and uniformity justify every interchange.',
    idea: r`Limits, sums, integrals and derivatives can be interchanged only with justification: uniform convergence, dominated convergence, monotone convergence, Fubini-Tonelli, differentiation under the integral sign. The creative step is finding the integrable bound.`,
    signals: ['Limit of an integral depending on n', 'Integral with a parameter', 'Series of functions'],
    example: {
      problem: r`Compute $\lim_{n\to\infty}\int_0^1\frac{dx}{1+x^n}$.`,
      solution: r`The integrand tends to $1$ on $[0,1)$ and is bounded by $1$, which is integrable on $[0,1]$. By dominated convergence the limit is $\int_0^1 1\,dx=1$.`,
    },
  },
  {
    id: 'probabilistic',
    name: 'Probabilistic thinking',
    oneLiner: 'Linearity of expectation and random constructions.',
    idea: r`Write counts as sums of indicators and use linearity of expectation (no independence needed). The probabilistic method: if a random object satisfies a property on average, some object satisfies it.`,
    signals: ['Expected counts', 'Existence of large/small structures in graphs', 'Averaging arguments'],
    example: {
      problem: r`On average, how many fixed points does a uniform random permutation of $n$ elements have?`,
      solution: r`$\sum_{i=1}^nP(\sigma(i)=i)=n\cdot\frac1n=1$.`,
    },
  },
  {
    id: 'generating-functions',
    name: 'Generating functions',
    oneLiner: 'Encode a sequence as a power series and compute.',
    idea: r`Encode $(a_n)$ as $\sum a_nx^n$. Recurrences become algebraic equations, convolutions become products, and combinatorial choices become products of simple series.`,
    signals: ['Counting with constraints (partitions, coins)', 'Linear recurrences', 'Sums of independent integer random variables'],
    example: {
      problem: r`In how many ways can you pay $n$ euros with 1€ and 2€ coins?`,
      solution: r`The generating function is $\frac1{(1-x)(1-x^2)}$. Its coefficient of $x^n$ is $\lfloor n/2\rfloor+1$ (choose the number of 2€ coins).`,
    },
  },
  {
    id: 'linear-algebra-method',
    name: 'The linear algebra method',
    oneLiner: 'Encode objects as vectors; bound by dimension.',
    idea: r`Associate a vector (often over $\mathbb{F}_2$) or a polynomial to each combinatorial object. If these vectors are linearly independent, there are at most "dimension" of them. Rank arguments and eigenvalues of adjacency matrices are close cousins.`,
    signals: ['Bounds on families of sets with intersection conditions', 'Parity conditions', 'Graph problems with regularity'],
    example: {
      problem: r`Why are $n$ vectors $v_1,\dots,v_n$ with $v_i\cdot v_j=\delta_{ij}$ independent?`,
      solution: r`If $\sum\lambda_iv_i=0$, dot with $v_j$: $\lambda_j=0$. Orthonormality forces independence: this is the core of Oddtown-type arguments.`,
    },
  },
]

export const strategyById = Object.fromEntries(strategies.map((s) => [s.id, s])) as Record<string, Strategy>
