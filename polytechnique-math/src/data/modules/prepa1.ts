import type { Module } from '../types'

const r = String.raw

export const prepa1Modules: Module[] = [
  {
    id: 'real-sequences',
    stageId: 'prepa1',
    title: 'Real Numbers and Sequences',
    tagline: 'Epsilon arguments, completeness, asymptotics',
    hours: 40,
    overview:
      'Prépa starts by building the real numbers properly: the supremum property is the axiom that makes analysis work. Sequences are the first place where you write genuine epsilon arguments and compare growth rates.',
    topics: [
      'Supremum and infimum, the least upper bound property',
      'Convergence, monotone sequences, adjacent sequences',
      'Bolzano-Weierstrass theorem, Cauchy sequences',
      'Recurrent sequences u(n+1) = f(u(n))',
      'Comparison: o, O and equivalents (~)',
    ],
    keyIdeas: [
      {
        title: 'The definition of convergence',
        body: r`$u_n\to\ell$ means $\forall\varepsilon>0,\ \exists N,\ \forall n\ge N,\ |u_n-\ell|\le\varepsilon$. Every limit theorem is a manipulation of this sentence.`,
      },
      {
        title: 'Monotone and bounded implies convergent',
        body: r`An increasing sequence bounded above converges to its supremum. This is the workhorse for recurrent sequences: show monotonicity, show a bound, then identify the limit with a fixed point of $f$.`,
      },
      {
        title: 'Cesàro’s lemma',
        body: r`If $u_n\to\ell$ then $\frac{u_1+\dots+u_n}{n}\to\ell$. Combined with the trick "find $\alpha$ such that $u_{n+1}^\alpha-u_n^\alpha$ converges", it gives equivalents of recurrent sequences.`,
      },
    ],
    theorems: [
      {
        name: 'Bolzano-Weierstrass',
        statement: r`Every bounded real sequence has a convergent subsequence.`,
      },
      {
        name: 'Adjacent sequences',
        statement: r`If $(u_n)$ increases, $(v_n)$ decreases and $v_n-u_n\to0$, then both converge to the same limit.`,
      },
    ],
    solverLens: [
      'For u(n+1) = f(u(n)): draw the cobweb diagram first. It shows monotonicity and the limit before you prove anything.',
      'To find an equivalent of a sequence going to 0, look for a power α such that the increments of u(n)^α converge.',
    ],
    resources: [
      { title: 'Les maths en tête: Analyse', author: 'Xavier Gourdon', note: 'The reference for prépa analysis exercises.' },
      { title: 'Principles of Mathematical Analysis', author: 'Walter Rudin', note: '"Baby Rudin": concise and rigorous.' },
    ],
  },
  {
    id: 'real-analysis',
    stageId: 'prepa1',
    title: 'Continuity, Differentiability and Taylor',
    tagline: 'Functions of one real variable, rigorously',
    hours: 45,
    overview:
      'Continuity and differentiability are now defined with quantifiers, and the big theorems (intermediate values, extreme values, Rolle, mean value) become tools. Taylor expansions are the single most used computational tool of the whole curriculum.',
    topics: [
      'Limits and continuity, uniform continuity, Heine’s theorem',
      'Intermediate value and extreme value theorems',
      'Rolle and mean value theorems, Lipschitz maps',
      'Convex functions',
      'Taylor formulas (Young, Lagrange, integral remainder)',
      'Asymptotic expansions (développements limités)',
    ],
    keyIdeas: [
      {
        title: 'Taylor-Young expansions',
        body: r`If $f$ is $C^n$ near $a$: $f(a+h)=\sum_{k=0}^{n}\frac{f^{(k)}(a)}{k!}h^k+o(h^n)$. Memorize the standard ones: $e^x$, $\ln(1+x)$, $(1+x)^\alpha$, $\sin$, $\cos$, $\arctan$.`,
      },
      {
        title: 'Mean value inequality',
        body: r`If $|f'|\le M$ on an interval, then $|f(x)-f(y)|\le M|x-y|$. This turns derivative bounds into global control.`,
      },
      {
        title: 'Compactness in disguise',
        body: r`A continuous function on a closed bounded interval $[a,b]$ is bounded and attains its bounds, and is uniformly continuous (Heine). These are the first instances of compactness arguments.`,
      },
    ],
    theorems: [
      {
        name: 'Rolle’s theorem',
        statement: r`If $f$ is continuous on $[a,b]$, differentiable on $(a,b)$ and $f(a)=f(b)$, there exists $c\in(a,b)$ with $f'(c)=0$.`,
      },
      {
        name: 'Taylor-Lagrange inequality',
        statement: r`If $f$ is $C^{n+1}$ on $[a,b]$ with $|f^{(n+1)}|\le M$, then $\left|f(b)-\sum_{k=0}^{n}\frac{f^{(k)}(a)}{k!}(b-a)^k\right|\le \frac{M|b-a|^{n+1}}{(n+1)!}$.`,
      },
    ],
    solverLens: [
      'Existence problems ("show there is x such that...") are usually IVT or Rolle applied to a cleverly chosen auxiliary function.',
      'Inequalities between f, f′ and f″ often come from writing Taylor’s formula at two points and combining them.',
    ],
    resources: [
      { title: 'Les maths en tête: Analyse', author: 'Xavier Gourdon', note: 'Chapters 1 to 4.' },
      { title: 'Calculus', author: 'Michael Spivak', note: 'Superb problems on continuity and derivatives.' },
    ],
  },
  {
    id: 'integration-ode',
    stageId: 'prepa1',
    title: 'Integration and Differential Equations',
    tagline: 'Riemann integrals, Riemann sums, linear ODEs',
    hours: 35,
    overview:
      'The integral is defined on a segment, first for step functions and then for continuous (piecewise continuous) functions. Riemann sums connect discrete sums to integrals. Linear differential equations of order 1 and 2 complete the toolkit.',
    topics: [
      'Integral of step and piecewise continuous functions',
      'Riemann sums',
      'Integration by parts, change of variables',
      'Linear ODEs of order 1: variation of constants',
      'Linear ODEs of order 2 with constant coefficients',
    ],
    keyIdeas: [
      {
        title: 'Riemann sums',
        body: r`If $f$ is continuous on $[0,1]$: $\frac1n\sum_{k=1}^{n} f\!\left(\frac kn\right)\xrightarrow[n\to\infty]{}\int_0^1 f(x)\,dx$. Recognize a sum as a Riemann sum by factoring out $\frac1n$.`,
      },
      {
        title: 'Variation of constants',
        body: r`For $y'+a(x)y=b(x)$: the homogeneous solutions are $Ce^{-A(x)}$ with $A'=a$; look for a particular solution $C(x)e^{-A(x)}$, which gives $C'(x)=b(x)e^{A(x)}$.`,
      },
    ],
    theorems: [
      {
        name: 'Cauchy-Lipschitz (linear case)',
        statement: r`For continuous $a,b$ on $I$ and $(x_0,y_0)\in I\times\mathbb{R}$, the problem $y'=a(x)y+b(x)$, $y(x_0)=y_0$ has a unique solution on all of $I$.`,
      },
      {
        name: 'Positivity of the integral',
        statement: r`If $f$ is continuous, non-negative on $[a,b]$ ($a<b$) and $\int_a^b f=0$, then $f=0$.`,
      },
    ],
    solverLens: [
      'A limit of a sum with n in both the summand and the bounds is often a Riemann sum.',
      'Functional equations with derivatives often reduce to a linear ODE.',
    ],
    resources: [
      { title: 'Mathématiques MPSI (exercices)', author: 'Jean-Marie Monier', note: 'Huge collection of graded exercises with solutions.' },
    ],
  },
  {
    id: 'arithmetic-polynomials',
    stageId: 'prepa1',
    title: 'Arithmetic, Groups and Polynomials',
    tagline: 'First algebraic structures',
    hours: 40,
    overview:
      'Arithmetic in Z is revisited with structure in mind, groups appear (permutations, Z/nZ), and polynomials become algebraic objects with their own arithmetic: division, gcd, roots and factorization.',
    topics: [
      'Arithmetic in Z: gcd, Bézout, Gauss, primes, congruences',
      'Groups, subgroups, morphisms; the symmetric group',
      'Rings and fields: first definitions',
      'Polynomials K[X]: division, roots, multiplicity',
      'Factorization in C[X] and R[X]; relations between roots and coefficients',
      'Lagrange interpolation; rational fractions and partial fractions',
    ],
    keyIdeas: [
      {
        title: 'A polynomial of degree n has at most n roots',
        body: r`This simple fact is extremely strong: two polynomials of degree $\le n$ that agree at $n+1$ points are equal. Many identities are proven by checking them on enough points.`,
      },
      {
        title: 'Roots and coefficients',
        body: r`If $P=\prod_{k=1}^n (X-x_k)$ then $\sum x_k = -a_{n-1}$ and $\prod x_k=(-1)^n a_0$. Symmetric expressions of roots can be computed without knowing the roots.`,
      },
      {
        title: 'Signature of a permutation',
        body: r`Every permutation is a product of transpositions, and the parity of the number of transpositions is well defined: $\varepsilon:S_n\to\{\pm1\}$ is a group morphism.`,
      },
    ],
    theorems: [
      {
        name: 'Lagrange’s theorem',
        statement: r`If $H$ is a subgroup of a finite group $G$, then $|H|$ divides $|G|$. In particular $x^{|G|}=e$ for every $x\in G$.`,
      },
      {
        name: 'd’Alembert-Gauss',
        statement: r`Every non-constant polynomial in $\mathbb{C}[X]$ has a root in $\mathbb{C}$. Hence it splits into linear factors.`,
      },
    ],
    solverLens: [
      'Functional equations on polynomials: study the roots (what happens to a root under the equation?).',
      'Fermat’s little theorem is just Lagrange’s theorem in the group (Z/pZ)*.',
    ],
    resources: [
      { title: 'Les maths en tête: Algèbre et probabilités', author: 'Xavier Gourdon', note: 'The algebra companion to Gourdon’s analysis book.' },
      { title: 'Algebra', author: 'Michael Artin', note: 'Excellent for building intuition about groups.' },
    ],
  },
  {
    id: 'linear-algebra-1',
    stageId: 'prepa1',
    title: 'Linear Algebra I',
    tagline: 'Vector spaces, linear maps, matrices, determinants',
    hours: 50,
    overview:
      'Linear algebra is the most used theory in all of mathematics. The prépa approach is geometric: think of linear maps, kernels and images first, and use matrices as coordinates. The determinant is defined as an alternating multilinear form.',
    topics: [
      'Vector spaces, subspaces, sums and direct sums',
      'Linear independence, bases, dimension',
      'Linear maps, kernel, image, rank-nullity theorem',
      'Matrices, change of basis, similarity',
      'Rank of a matrix, systems of linear equations',
      'Determinants: multilinear alternating forms, computation, invertibility',
    ],
    keyIdeas: [
      {
        title: 'Rank-nullity',
        body: r`For linear $u:E\to F$ with $E$ finite-dimensional, $\dim E=\dim\ker u+\operatorname{rk} u$. In finite dimension $n$, for an endomorphism: injective $\iff$ surjective $\iff$ bijective.`,
      },
      {
        title: 'Think in maps, compute in matrices',
        body: r`A matrix is a linear map written in a basis. Similar matrices $B=P^{-1}AP$ represent the same map in two bases, so they share rank, trace, determinant, and characteristic polynomial.`,
      },
      {
        title: 'Trace is cyclic',
        body: r`$\operatorname{tr}(AB)=\operatorname{tr}(BA)$. A surprising number of impossibility results follow from this single identity.`,
      },
    ],
    theorems: [
      {
        name: 'Rank-nullity theorem',
        statement: r`$\dim E = \dim \ker u + \dim \operatorname{Im} u$ for every linear map $u$ defined on a finite-dimensional space $E$.`,
      },
      {
        name: 'Determinant criterion',
        statement: r`$A\in M_n(K)$ is invertible iff $\det A\ne0$, and $\det(AB)=\det A\det B$.`,
      },
    ],
    solverLens: [
      'Matrix equations like A² = 0 are statements about kernels and images: Im A ⊂ Ker A.',
      'Use the trace and determinant as invariants to rule out impossible situations.',
    ],
    resources: [
      { title: 'Linear Algebra Done Right', author: 'Sheldon Axler', note: 'The map-first viewpoint, beautifully explained.' },
      { title: 'Les maths en tête: Algèbre et probabilités', author: 'Xavier Gourdon', note: 'Linear algebra chapters.' },
    ],
  },
  {
    id: 'finite-probability',
    stageId: 'prepa1',
    title: 'Probability on Finite Sets',
    tagline: 'Counting, conditioning, random variables',
    hours: 25,
    overview:
      'Probability starts on finite universes: events, conditional probability, independence and random variables with finitely many values. It is combinatorics with a new vocabulary, and it introduces expectation, the most useful single number in probability.',
    topics: [
      'Probability spaces on finite sets, events',
      'Conditional probability, total probability, Bayes',
      'Independence',
      'Random variables, expectation, variance',
      'Binomial and uniform laws; Markov and Bienaymé-Chebyshev inequalities',
    ],
    keyIdeas: [
      {
        title: 'Linearity of expectation',
        body: r`$E[X+Y]=E[X]+E[Y]$ always, even without independence. Write a complicated count as a sum of indicator variables: $E\left[\sum \mathbf 1_{A_i}\right]=\sum P(A_i)$.`,
      },
      {
        title: 'Inclusion-exclusion',
        body: r`$P\left(\bigcup_{i=1}^n A_i\right)=\sum_{k=1}^{n}(-1)^{k+1}\sum_{i_1<\dots<i_k}P(A_{i_1}\cap\dots\cap A_{i_k})$.`,
      },
    ],
    theorems: [
      {
        name: 'Bienaymé-Chebyshev inequality',
        statement: r`For a random variable $X$ with finite variance and $a>0$: $P(|X-E[X]|\ge a)\le \frac{V(X)}{a^2}$.`,
      },
      {
        name: 'Bayes’ formula',
        statement: r`$P(A\mid B)=\frac{P(B\mid A)P(A)}{P(B)}$.`,
      },
    ],
    solverLens: [
      'Linearity of expectation with indicators solves many counting problems that look hopeless.',
      'The probabilistic method: if a random object has the property on average, some object has it.',
    ],
    resources: [
      { title: 'Probability and Random Processes', author: 'Grimmett & Stirzaker', note: 'Clear and full of exercises (with a companion problem book).' },
    ],
  },
]
