import type { Module } from '../types'

const r = String.raw

export const foundationsModules: Module[] = [
  {
    id: 'logic-proof',
    stageId: 'foundations',
    title: 'Logic, Sets and Proof',
    tagline: 'The grammar of mathematics',
    hours: 30,
    overview:
      'Before any theorem, you need a language. Quantifiers, implications, sets and maps are how mathematicians state things precisely, and proof techniques are how they convince each other. Every later module assumes you can read and write this language effortlessly.',
    topics: [
      'Propositions, connectives, truth tables',
      'Quantifiers and their negation',
      'Direct proof, contrapositive, contradiction',
      'Induction: simple, strong, and with a strengthened hypothesis',
      'Sets, maps, injections, surjections, bijections',
      'Equivalence relations and order relations',
    ],
    keyIdeas: [
      {
        title: 'Negating quantifiers',
        body: r`To negate a statement, swap $\forall$ and $\exists$ and negate the inner property. The negation of "$f$ is continuous at $a$", i.e. $\forall \varepsilon>0,\ \exists \delta>0,\ \forall x,\ |x-a|<\delta \Rightarrow |f(x)-f(a)|<\varepsilon$, is
$$\exists \varepsilon>0,\ \forall \delta>0,\ \exists x,\ |x-a|<\delta \text{ and } |f(x)-f(a)|\ge\varepsilon.$$`,
      },
      {
        title: 'Contrapositive vs. contradiction',
        body: r`$P \Rightarrow Q$ is equivalent to $\neg Q \Rightarrow \neg P$. Prove the contrapositive when $\neg Q$ gives you something concrete to work with. Use contradiction when assuming the opposite creates an object you can push to absurdity (an infinite descent, a smallest counterexample...).`,
      },
      {
        title: 'Induction is a machine for "for all n"',
        body: r`If $P(0)$ holds and $P(n)\Rightarrow P(n+1)$, then $P(n)$ holds for all $n$. When the step fails, a classic trick is to **prove something stronger**: a stronger hypothesis gives you more to use in the inductive step.`,
      },
    ],
    theorems: [
      {
        name: 'Well-ordering of the naturals',
        statement: r`Every non-empty subset of $\mathbb{N}$ has a smallest element. (Equivalent to induction; it powers "minimal counterexample" arguments.)`,
      },
      {
        name: 'Composition of bijections',
        statement: r`If $f:E\to F$ and $g:F\to G$ are bijections, then $g\circ f$ is a bijection and $(g\circ f)^{-1}=f^{-1}\circ g^{-1}$.`,
      },
    ],
    solverLens: [
      'Before proving anything, rewrite the statement with explicit quantifiers. Half of the difficulty disappears.',
      'If a statement is about all n, try small cases first and guess the pattern, then prove it by induction.',
      '"Assume a smallest counterexample exists" is one of the most powerful opening moves in olympiad mathematics.',
    ],
    resources: [
      { title: 'How to Prove It', author: 'Daniel J. Velleman', note: 'The best gentle introduction to proof writing.' },
      { title: 'How to Solve It', author: 'George Pólya', note: 'The classic on heuristics. Read it early, reread it often.' },
    ],
  },
  {
    id: 'algebra-complex',
    stageId: 'foundations',
    title: 'Algebra and Complex Numbers',
    tagline: 'Sums, inequalities and the complex plane',
    hours: 35,
    overview:
      'Fluency with sums, products, binomial coefficients and inequalities is the raw speed you need in exams. Complex numbers then unify algebra and geometry: rotations become multiplications, and trigonometry becomes algebra.',
    topics: [
      'Sigma and Pi notation, telescoping sums',
      'Binomial theorem and Pascal’s triangle',
      'Classical inequalities: triangle, AM-GM, Cauchy-Schwarz',
      'Complex numbers: algebraic, trigonometric and exponential forms',
      'Roots of unity and n-th roots',
      'Complex numbers in plane geometry',
    ],
    keyIdeas: [
      {
        title: 'Telescoping',
        body: r`If $u_k = a_{k+1}-a_k$, then $\sum_{k=0}^{n-1} u_k = a_n - a_0$. Example: $\frac{1}{k(k+1)} = \frac1k - \frac1{k+1}$, so $\sum_{k=1}^{n} \frac{1}{k(k+1)} = 1-\frac{1}{n+1}$.`,
      },
      {
        title: 'Euler’s formula turns trigonometry into algebra',
        body: r`$e^{i\theta}=\cos\theta+i\sin\theta$. Hence $\cos\theta = \frac{e^{i\theta}+e^{-i\theta}}{2}$ and any trigonometric sum becomes a geometric or binomial sum of exponentials.`,
      },
      {
        title: 'Roots of unity',
        body: r`The solutions of $z^n=1$ are $\omega^k$ with $\omega=e^{2i\pi/n}$, $0\le k\le n-1$. They sum to $0$ (for $n\ge2$), and $X^n-1=\prod_{k=0}^{n-1}(X-\omega^k)$.`,
      },
    ],
    theorems: [
      {
        name: 'Binomial theorem',
        statement: r`For commuting $a,b$: $(a+b)^n=\sum_{k=0}^{n}\binom{n}{k}a^k b^{n-k}$.`,
      },
      {
        name: 'Cauchy-Schwarz inequality',
        statement: r`For reals $a_i,b_i$: $\left(\sum a_i b_i\right)^2 \le \left(\sum a_i^2\right)\left(\sum b_i^2\right)$, with equality iff the vectors are proportional.`,
      },
      {
        name: 'AM-GM inequality',
        statement: r`For $a_1,\dots,a_n>0$: $\sqrt[n]{a_1\cdots a_n}\le \frac{a_1+\dots+a_n}{n}$, with equality iff all $a_i$ are equal.`,
      },
    ],
    solverLens: [
      'When you see cos(kθ) inside a sum, think "real part of a complex exponential".',
      'When you see a product over k of something, think "evaluate a polynomial whose roots you know".',
      'Inequalities: identify the equality case first. It tells you which inequality to use.',
    ],
    resources: [
      { title: 'Visual Complex Analysis', author: 'Tristan Needham', note: 'Builds deep geometric intuition for complex numbers.' },
      { title: 'The Cauchy-Schwarz Master Class', author: 'J. Michael Steele', note: 'Inequalities as a problem-solving art.' },
    ],
  },
  {
    id: 'calculus-foundations',
    stageId: 'foundations',
    title: 'Calculus Foundations',
    tagline: 'Limits, derivatives, integrals',
    hours: 35,
    overview:
      'Single-variable calculus is the entry door to analysis. At this stage the focus is on computation and intuition: limits, derivatives, study of functions, exponential and logarithm, and integration. Prépa will rebuild all of this rigorously.',
    topics: [
      'Limits of sequences and functions (intuitive and first formal definitions)',
      'Derivatives, variations, convexity',
      'Exponential, logarithm, power functions',
      'Integration: antiderivatives, integration by parts',
      'First differential equations: y′ = ay + b',
    ],
    keyIdeas: [
      {
        title: 'Study a function to prove an inequality',
        body: r`To prove $f(x)\ge g(x)$ on an interval, study $h=f-g$: compute $h'$, find its sign, deduce the minimum of $h$. Example: $h(x)=x-1-\ln x$ has minimum $h(1)=0$, so $\ln x\le x-1$.`,
      },
      {
        title: 'Convexity gives inequalities for free',
        body: r`A convex function lies above its tangents and below its chords. Since $\exp$ is convex, $e^x\ge 1+x$ for all real $x$.`,
      },
      {
        title: 'Integration by parts',
        body: r`$\int_a^b u v' = [uv]_a^b - \int_a^b u' v$. It trades a hard integral for an easier one, and is the source of many recurrence relations (Wallis integrals, Taylor formula with integral remainder).`,
      },
    ],
    theorems: [
      {
        name: 'Intermediate value theorem',
        statement: r`If $f$ is continuous on $[a,b]$, then $f$ takes every value between $f(a)$ and $f(b)$.`,
      },
      {
        name: 'Fundamental theorem of calculus',
        statement: r`If $f$ is continuous on $I$ and $a\in I$, then $F(x)=\int_a^x f(t)\,dt$ is differentiable with $F'=f$.`,
      },
    ],
    solverLens: [
      'Many "prove this inequality" problems are just "study this function" problems in disguise.',
      'Draw the graph. A picture often reveals the right tangent line or the right comparison.',
    ],
    resources: [
      { title: 'Calculus', author: 'Michael Spivak', note: 'Rigorous and full of beautiful problems: ideal bridge to prépa.' },
    ],
  },
  {
    id: 'arithmetic-counting',
    stageId: 'foundations',
    title: 'Arithmetic and Counting',
    tagline: 'Divisibility, congruences, combinatorics',
    hours: 30,
    overview:
      'Integers are the playground of olympiad problem solving. Divisibility, gcd, primes and congruences ("maths expertes") give you a toolkit for number theory, while counting arguments train you to see the same set in two different ways.',
    topics: [
      'Divisibility, Euclidean division, gcd and Bézout',
      'Prime numbers and the fundamental theorem of arithmetic',
      'Congruences and modular arithmetic',
      'Permutations, combinations, binomial coefficients',
      'Pigeonhole principle and double counting',
    ],
    keyIdeas: [
      {
        title: 'Bézout’s identity',
        body: r`For integers $a,b$ not both zero, there exist $u,v\in\mathbb{Z}$ with $au+bv=\gcd(a,b)$. The extended Euclidean algorithm finds them.`,
      },
      {
        title: 'Work modulo n',
        body: r`Congruences let you replace huge numbers by small remainders. To show $7 \mid 3^{2n+1}+2^{n+2}$, note $3^{2n+1}=3\cdot 9^n\equiv 3\cdot 2^n$ and $2^{n+2}=4\cdot 2^n$, so the sum is $\equiv 7\cdot 2^n\equiv 0 \pmod 7$.`,
      },
      {
        title: 'Double counting',
        body: r`Count the same set in two ways and equate. Choosing a committee of $k$ people with a president from $n$ people gives $k\binom{n}{k}=n\binom{n-1}{k-1}$.`,
      },
    ],
    theorems: [
      {
        name: 'Fundamental theorem of arithmetic',
        statement: r`Every integer $n\ge2$ factors as a product of primes, uniquely up to order.`,
      },
      {
        name: 'Fermat’s little theorem',
        statement: r`If $p$ is prime and $p\nmid a$, then $a^{p-1}\equiv 1 \pmod p$.`,
      },
      {
        name: 'Gauss’s lemma',
        statement: r`If $a\mid bc$ and $\gcd(a,b)=1$, then $a\mid c$.`,
      },
    ],
    solverLens: [
      'Stuck on a number theory problem? Look at it modulo small numbers (2, 3, 4, 8, 9...).',
      'A combinatorial identity almost always has a "story" proof by double counting. Look for it before computing.',
    ],
    resources: [
      { title: 'Problem-Solving Strategies', author: 'Arthur Engel', note: 'Chapters on number theory, pigeonhole and invariants are olympiad gold.' },
      { title: 'A Course in Arithmetic (part I)', author: 'Jean-Pierre Serre', note: 'For later: a masterpiece of concision.' },
    ],
  },
]
