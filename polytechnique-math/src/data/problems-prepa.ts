import type { Problem } from './types'

const r = String.raw

export const prepaProblems: Problem[] = [
  // Foundations
  {
    id: 'primes-4k3',
    title: 'Infinitely many primes of the form 4k + 3',
    moduleId: 'logic-proof',
    difficulty: 2,
    strategies: ['contradiction', 'modular'],
    statement: r`Prove that there are infinitely many prime numbers congruent to $3$ modulo $4$.`,
    hints: [
      r`Imitate Euclid’s proof: assume there are finitely many, $p_1,\dots,p_k$, and build a number that must have a "new" prime factor.`,
      r`Consider $N=4p_1p_2\cdots p_k-1$. What is $N$ modulo $4$?`,
      r`A product of numbers that are all $\equiv1\pmod4$ is $\equiv1\pmod4$.`,
    ],
    solution: r`Suppose the primes $\equiv3\pmod4$ are exactly $p_1,\dots,p_k$. Let $N=4p_1\cdots p_k-1$. Then $N\equiv3\pmod4$, so $N$ is odd and $N>1$.

All prime factors of $N$ are odd, hence $\equiv1$ or $\equiv3\pmod4$. If they were all $\equiv1\pmod4$, their product $N$ would be $\equiv1\pmod4$, which is false. So some prime $q\equiv3\pmod 4$ divides $N$.

Then $q=p_i$ for some $i$, so $q$ divides $4p_1\cdots p_k$. Since $q\mid N$ too, $q$ divides $4p_1\cdots p_k-N=1$, a contradiction.`,
    takeaway: 'Euclid’s argument generalizes: build a number whose residue forces a prime factor of the desired type.',
  },
  {
    id: 'binomial-cos-sum',
    title: 'A binomial trigonometric sum',
    moduleId: 'algebra-complex',
    difficulty: 2,
    strategies: ['reformulate'],
    statement: r`For $n\in\mathbb{N}$ and $\theta\in\mathbb{R}$, compute $S=\displaystyle\sum_{k=0}^{n}\binom{n}{k}\cos(k\theta)$.`,
    hints: [
      r`Write $\cos(k\theta)=\operatorname{Re}(e^{ik\theta})$.`,
      r`The sum becomes the real part of $(1+e^{i\theta})^n$ by the binomial theorem.`,
      r`Factor out the "half angle": $1+e^{i\theta}=e^{i\theta/2}\left(e^{-i\theta/2}+e^{i\theta/2}\right)$.`,
    ],
    solution: r`Since $\binom nk$ is real, $S=\operatorname{Re}\sum_{k=0}^n\binom nk e^{ik\theta}=\operatorname{Re}\left((1+e^{i\theta})^n\right)$.

Now $1+e^{i\theta}=e^{i\theta/2}\cdot 2\cos(\theta/2)$, so $(1+e^{i\theta})^n=2^n\cos^n(\theta/2)\,e^{in\theta/2}$. Taking the real part:
$$S=2^n\cos^n\!\left(\frac\theta2\right)\cos\!\left(\frac{n\theta}{2}\right).$$`,
    takeaway: 'Trigonometric sums become geometric or binomial sums of complex exponentials. The half-angle factorization of 1 + e^{iθ} is a standard trick.',
  },
  {
    id: 'product-sines',
    title: 'Product of sines',
    moduleId: 'algebra-complex',
    difficulty: 3,
    strategies: ['reformulate'],
    statement: r`Let $n\ge2$. Prove that $\displaystyle\prod_{k=1}^{n-1}\sin\left(\frac{k\pi}{n}\right)=\frac{n}{2^{n-1}}$.`,
    hints: [
      r`Let $\omega=e^{2i\pi/n}$. Factor $X^n-1$ using the $n$-th roots of unity.`,
      r`Divide by $X-1$ to get $1+X+\dots+X^{n-1}=\prod_{k=1}^{n-1}(X-\omega^k)$, then evaluate at $X=1$.`,
      r`Compute the modulus $|1-e^{i\alpha}|$ in terms of $\sin(\alpha/2)$.`,
    ],
    solution: r`With $\omega=e^{2i\pi/n}$ we have $X^n-1=\prod_{k=0}^{n-1}(X-\omega^k)$, so $\prod_{k=1}^{n-1}(X-\omega^k)=1+X+\dots+X^{n-1}$. At $X=1$: $\prod_{k=1}^{n-1}(1-\omega^k)=n$.

For real $\alpha$: $1-e^{i\alpha}=e^{i\alpha/2}(e^{-i\alpha/2}-e^{i\alpha/2})=-2i\,e^{i\alpha/2}\sin(\alpha/2)$, so $|1-e^{i\alpha}|=2|\sin(\alpha/2)|$.

Taking moduli with $\alpha=2k\pi/n$, and since $\sin(k\pi/n)>0$ for $1\le k\le n-1$:
$$n=\prod_{k=1}^{n-1}2\sin\left(\frac{k\pi}n\right)=2^{n-1}\prod_{k=1}^{n-1}\sin\left(\frac{k\pi}n\right).$$`,
    takeaway: 'A product over k of an expression in roots of unity is usually a polynomial evaluated at a point.',
  },
  {
    id: 'ln-amgm',
    title: 'From ln x ≤ x − 1 to AM-GM',
    moduleId: 'calculus-foundations',
    difficulty: 2,
    strategies: ['inequalities'],
    statement: r`1. Show that $\ln x\le x-1$ for all $x>0$.

2. Deduce the AM-GM inequality: for $a_1,\dots,a_n>0$ with arithmetic mean $A$, $a_1a_2\cdots a_n\le A^n$.`,
    hints: [
      r`Study $f(x)=x-1-\ln x$ on $(0,+\infty)$.`,
      r`Apply the inequality to $x=a_i/A$ and sum over $i$.`,
    ],
    solution: r`1. $f(x)=x-1-\ln x$ has $f'(x)=1-\frac1x$, negative on $(0,1)$ and positive on $(1,\infty)$. So $f$ has a global minimum at $1$, $f(1)=0$, hence $f\ge0$.

2. Apply 1. to $x_i=a_i/A$: $\ln(a_i/A)\le a_i/A-1$. Summing,
$$\sum_{i=1}^n\ln\frac{a_i}{A}\le\frac{1}{A}\sum_{i=1}^n a_i-n=n-n=0.$$
So $\ln\frac{a_1\cdots a_n}{A^n}\le0$, i.e. $a_1\cdots a_n\le A^n$. Equality forces $a_i/A=1$ for all $i$.`,
    takeaway: 'One tangent-line inequality (ln x ≤ x − 1) proves a whole family of inequalities after normalization.',
  },
  {
    id: 'vandermonde-squares',
    title: 'Sum of squared binomial coefficients',
    moduleId: 'arithmetic-counting',
    difficulty: 2,
    strategies: ['double-counting'],
    statement: r`Prove that $\displaystyle\sum_{k=0}^{n}\binom{n}{k}^2=\binom{2n}{n}$.`,
    hints: [
      r`Interpret $\binom{2n}{n}$ as the number of ways to choose $n$ people out of a group of $n$ women and $n$ men.`,
      r`Classify the choices by the number $k$ of women chosen.`,
    ],
    solution: r`Take a group of $n$ women and $n$ men; there are $\binom{2n}{n}$ ways to choose $n$ people.

Count them differently: a choice with exactly $k$ women consists of $k$ women ($\binom nk$ ways) and $n-k$ men ($\binom{n}{n-k}=\binom nk$ ways). Summing over $k$:
$$\binom{2n}{n}=\sum_{k=0}^n\binom nk\binom n{n-k}=\sum_{k=0}^n\binom nk^2.$$`,
    takeaway: 'Identities between binomial coefficients almost always have a counting story.',
  },
  // Prépa year 1
  {
    id: 'logistic-equivalent',
    title: 'Equivalent of a recurrent sequence',
    moduleId: 'real-sequences',
    difficulty: 3,
    strategies: ['reformulate'],
    statement: r`Let $u_0\in(0,1)$ and $u_{n+1}=u_n-u_n^2$. Show that $u_n\to0$, then prove that $u_n\sim\dfrac1n$.`,
    hints: [
      r`Show by induction that $u_n\in(0,1)$, and that $(u_n)$ is decreasing.`,
      r`For the equivalent, compute $\dfrac{1}{u_{n+1}}-\dfrac{1}{u_n}$.`,
      r`Use Cesàro’s lemma on the sequence $\dfrac{1}{u_{k+1}}-\dfrac{1}{u_k}$.`,
    ],
    solution: r`**Convergence.** If $u_n\in(0,1)$ then $u_{n+1}=u_n(1-u_n)\in(0,1)$, so by induction $u_n\in(0,1)$ for all $n$. Also $u_{n+1}-u_n=-u_n^2<0$: the sequence decreases and is bounded below by $0$, so it converges to some $\ell\in[0,1)$. Passing to the limit, $\ell=\ell-\ell^2$, so $\ell=0$.

**Equivalent.**
$$\frac1{u_{n+1}}-\frac1{u_n}=\frac{u_n-u_{n+1}}{u_nu_{n+1}}=\frac{u_n^2}{u_n\cdot u_n(1-u_n)}=\frac{1}{1-u_n}\xrightarrow[n\to\infty]{}1.$$
By Cesàro, $\frac1n\sum_{k=0}^{n-1}\left(\frac1{u_{k+1}}-\frac1{u_k}\right)=\frac1n\left(\frac1{u_n}-\frac1{u_0}\right)\to1$. Hence $\frac{1}{nu_n}\to1$, i.e. $u_n\sim\frac1n$.`,
    takeaway: 'To find an equivalent of a sequence tending to 0, look for a power α such that u(n+1)^α − u(n)^α has a non-zero limit, then apply Cesàro.',
  },
  {
    id: 'universal-chord',
    title: 'The universal chord',
    moduleId: 'real-analysis',
    difficulty: 2,
    strategies: ['auxiliary-function'],
    statement: r`Let $f:[0,1]\to\mathbb{R}$ be continuous with $f(0)=f(1)$. Show that there exists $x\in\left[0,\frac12\right]$ such that $f\left(x+\frac12\right)=f(x)$.`,
    hints: [
      r`Introduce $g(x)=f\left(x+\frac12\right)-f(x)$ on $\left[0,\frac12\right]$.`,
      r`Compute $g(0)+g\left(\frac12\right)$.`,
    ],
    solution: r`Let $g(x)=f(x+\frac12)-f(x)$, continuous on $[0,\frac12]$. Then
$$g(0)+g\left(\tfrac12\right)=f\left(\tfrac12\right)-f(0)+f(1)-f\left(\tfrac12\right)=f(1)-f(0)=0.$$
So $g(0)$ and $g(\frac12)$ are opposite: either one is zero, or they have strictly opposite signs and the intermediate value theorem gives a zero of $g$ in between. In both cases $g(x)=0$ for some $x\in[0,\frac12]$.`,
    takeaway: 'Existence results come from the IVT applied to a well-chosen auxiliary function. Summing values of g is a common trick to get a sign change.',
  },
  {
    id: 'cauchy-functional',
    title: 'Continuous additive functions',
    moduleId: 'real-analysis',
    difficulty: 2,
    strategies: ['specialize', 'induction'],
    statement: r`Find all continuous functions $f:\mathbb{R}\to\mathbb{R}$ such that $f(x+y)=f(x)+f(y)$ for all real $x,y$.`,
    hints: [
      r`Plug in $x=y=0$, then prove $f(nx)=nf(x)$ for $n\in\mathbb{N}$ by induction.`,
      r`Deduce $f(q)=qf(1)$ for every rational $q$.`,
      r`Use the density of $\mathbb{Q}$ in $\mathbb{R}$ and continuity.`,
    ],
    solution: r`Let $a=f(1)$. With $x=y=0$: $f(0)=0$. With $y=-x$: $f(-x)=-f(x)$. By induction $f(nx)=nf(x)$ for $n\in\mathbb{N}$, hence for $n\in\mathbb{Z}$.

For $q=p/m$ with $m\ge1$: $mf(p/m)=f(p)=pa$, so $f(q)=qa$.

For real $x$, take rationals $q_k\to x$. By continuity, $f(x)=\lim f(q_k)=\lim q_ka=ax$.

Conversely $x\mapsto ax$ works. The solutions are exactly the linear functions $f(x)=ax$.`,
    takeaway: 'Functional equations: determine f on N, then Z, then Q, then use continuity (or monotonicity) to extend to R.',
  },
  {
    id: 'landau-inequality',
    title: 'Landau’s inequality',
    moduleId: 'real-analysis',
    difficulty: 3,
    strategies: ['inequalities'],
    statement: r`Let $f:\mathbb{R}\to\mathbb{R}$ be of class $C^2$ with $|f|\le M_0$ and $|f''|\le M_2$ on $\mathbb{R}$, where $M_2>0$. Prove that $|f'|\le\sqrt{2M_0M_2}$.`,
    hints: [
      r`Fix $x$ and $h>0$. Write the Taylor-Lagrange formula for $f(x+h)$ and $f(x-h)$ at order 2.`,
      r`Subtract the two formulas to isolate $f'(x)$ and bound it by a function of $h$.`,
      r`Optimize the bound over $h>0$.`,
    ],
    solution: r`Fix $x$ and $h>0$. By Taylor-Lagrange there are $\xi,\eta$ with
$$f(x+h)=f(x)+hf'(x)+\tfrac{h^2}{2}f''(\xi),\qquad f(x-h)=f(x)-hf'(x)+\tfrac{h^2}2f''(\eta).$$
Subtracting: $2hf'(x)=f(x+h)-f(x-h)-\frac{h^2}2\left(f''(\xi)-f''(\eta)\right)$, so
$$|f'(x)|\le\frac{2M_0}{2h}+\frac{h^2\cdot 2M_2}{4h}=\frac{M_0}{h}+\frac{hM_2}{2}.$$
The right side is minimal for $h=\sqrt{2M_0/M_2}$ (if $M_0=0$, $f=0$ and there is nothing to prove), where it equals $2\sqrt{M_0M_2/2}=\sqrt{2M_0M_2}$.`,
    takeaway: 'Taylor’s formula at two symmetric points, then optimizing over the free parameter h, is a standard way to get sharp inequalities.',
  },
  {
    id: 'riemann-arctan',
    title: 'A Riemann sum',
    moduleId: 'integration-ode',
    difficulty: 2,
    strategies: ['reformulate'],
    statement: r`Compute $\displaystyle\lim_{n\to\infty}\sum_{k=1}^{n}\frac{n}{n^2+k^2}$.`,
    hints: [
      r`Factor $n^2$ in the denominator to make $\frac kn$ appear.`,
      r`You should obtain $\frac1n\sum_{k=1}^n f\left(\frac kn\right)$ for some function $f$.`,
    ],
    solution: r`$$\sum_{k=1}^n\frac{n}{n^2+k^2}=\frac1n\sum_{k=1}^n\frac{1}{1+(k/n)^2}.$$
This is a Riemann sum of the continuous function $x\mapsto\frac1{1+x^2}$ on $[0,1]$, so it converges to
$$\int_0^1\frac{dx}{1+x^2}=\arctan 1=\frac\pi4.$$`,
    takeaway: 'Sums where n appears both in the terms and the number of terms are often Riemann sums.',
  },
  {
    id: 'mersenne',
    title: 'When is aⁿ − 1 prime?',
    moduleId: 'arithmetic-polynomials',
    difficulty: 2,
    strategies: ['contradiction'],
    statement: r`Let $a,n\ge2$ be integers. Show that if $a^n-1$ is prime, then $a=2$ and $n$ is prime.`,
    hints: [
      r`Factor $a^n-1$ by $a-1$.`,
      r`If $n=rs$ with $1<r<n$, factor $2^{rs}-1$ using $x^s-1$ with $x=2^r$.`,
    ],
    solution: r`Since $a^n-1=(a-1)(a^{n-1}+\dots+a+1)$ and the second factor is $>1$, primality forces $a-1=1$, so $a=2$.

If $n=rs$ with $1<r<n$, then with $x=2^r$: $2^n-1=x^s-1=(x-1)(x^{s-1}+\dots+1)$, so $2^r-1$ divides $2^n-1$ with $1<2^r-1<2^n-1$. Then $2^n-1$ is not prime. Hence $n$ is prime.`,
    takeaway: 'The factorization xˢ − 1 = (x − 1)(xˢ⁻¹ + … + 1) is behind most divisibility facts about numbers like aⁿ − 1.',
  },
  {
    id: 'exponent-two-group',
    title: 'Groups where x² = e',
    moduleId: 'arithmetic-polynomials',
    difficulty: 3,
    strategies: ['reformulate'],
    statement: r`Let $G$ be a finite group in which $x^2=e$ for every $x$. Show that $G$ is abelian and that $|G|$ is a power of $2$.`,
    hints: [
      r`Every element is its own inverse. Compute $(xy)^{-1}$ in two ways.`,
      r`For the order: an abelian group where $2x=0$ (additive notation) is a vector space over which field?`,
    ],
    solution: r`Every $x$ satisfies $x^{-1}=x$. So for all $x,y$: $xy=(xy)^{-1}=y^{-1}x^{-1}=yx$. Hence $G$ is abelian.

Write $G$ additively. The map $\mathbb{Z}/2\mathbb{Z}\times G\to G$, $(\bar k,x)\mapsto kx$ is well defined since $2x=0$, and makes $G$ a vector space over the field $\mathbb{F}_2=\mathbb{Z}/2\mathbb{Z}$. Being finite, it has finite dimension $d$, so $G\cong\mathbb{F}_2^d$ and $|G|=2^d$.`,
    takeaway: 'Recognizing a hidden vector-space structure (here over F₂) turns counting problems into dimension problems.',
  },
  {
    id: 'polynomial-functional',
    title: 'P(X²) = P(X)P(X + 1)',
    moduleId: 'arithmetic-polynomials',
    difficulty: 4,
    strategies: ['extremal', 'reformulate'],
    statement: r`Find all polynomials $P\in\mathbb{C}[X]$ such that $P(X^2)=P(X)P(X+1)$.`,
    hints: [
      r`If $\alpha$ is a root of $P$, show that $\alpha^2$ is a root, and also that $(\alpha-1)^2$ is a root.`,
      r`A non-zero polynomial has finitely many roots. What does that imply about $|\alpha|$ and $|\alpha-1|$?`,
      r`Show that the only possible roots are $0$ and $1$, then plug $P=cX^a(X-1)^b$ into the equation.`,
    ],
    solution: r`$P=0$ works. Let $P\ne0$ and let $\alpha$ be a root.

**Roots propagate.** At $X=\alpha$: $P(\alpha^2)=0$. At $X=\alpha-1$: $P((\alpha-1)^2)=P(\alpha-1)P(\alpha)=0$. So $\alpha^{2^k}$ are all roots; since $P$ has finitely many roots, $|\alpha|\in\{0,1\}$. Likewise $(\alpha-1)^2$ is a root, so $|(\alpha-1)^2|\in\{0,1\}$, i.e. $|\alpha-1|\in\{0,1\}$.

**Locating roots.** If $\alpha\notin\{0,1\}$ then $|\alpha|=|\alpha-1|=1$, so $\alpha=e^{\pm i\pi/3}$. But then $\alpha^2=e^{\pm2i\pi/3}$ is also a root, and $|\alpha^2-1|=\sqrt3\notin\{0,1\}$, a contradiction. So all roots lie in $\{0,1\}$ and $P=cX^a(X-1)^b$ with $c\ne0$.

**Identification.** $P(X^2)=cX^{2a}(X-1)^b(X+1)^b$ and $P(X)P(X+1)=c^2X^{a+b}(X-1)^b(X+1)^a$. By unique factorization, $c=c^2$, $2a=a+b$ and $b=a$. So $c=1$, $a=b$.

**Answer:** $P=0$ or $P=(X^2-X)^n$ for some $n\in\mathbb{N}$ (including $P=1$).`,
    takeaway: 'For polynomial functional equations, follow what the equation does to the roots: finiteness of the set of roots is a strong constraint.',
  },
  {
    id: 'commutator-identity',
    title: 'AB − BA = I is impossible',
    moduleId: 'linear-algebra-1',
    difficulty: 1,
    strategies: ['invariants'],
    statement: r`Show that there are no matrices $A,B\in M_n(\mathbb{R})$ (with $n\ge1$) such that $AB-BA=I_n$.`,
    hints: [r`Which linear function of a matrix is the same for $AB$ and $BA$?`],
    solution: r`The trace satisfies $\operatorname{tr}(AB)=\operatorname{tr}(BA)$, so $\operatorname{tr}(AB-BA)=0$, while $\operatorname{tr}(I_n)=n\ne0$.`,
    takeaway: 'Invariants like the trace rule out impossible equations in one line. (In infinite dimension, AB − BA = I is possible: think of differentiation and multiplication by x, the heart of quantum mechanics.)',
  },
  {
    id: 'nilpotent-rank',
    title: 'Rank of a matrix with A² = 0',
    moduleId: 'linear-algebra-1',
    difficulty: 2,
    strategies: ['reformulate'],
    statement: r`Let $A\in M_n(\mathbb{R})$ with $A^2=0$. Show that $\operatorname{rk}A\le\dfrac n2$.`,
    hints: [
      r`Translate $A^2=0$ into an inclusion between the image and the kernel of $A$.`,
      r`Apply the rank-nullity theorem.`,
    ],
    solution: r`$A^2=0$ means $A(Ax)=0$ for all $x$, i.e. $\operatorname{Im}A\subset\ker A$. Hence $\operatorname{rk}A\le\dim\ker A=n-\operatorname{rk}A$ by rank-nullity, so $2\operatorname{rk}A\le n$.`,
    takeaway: 'Matrix identities are statements about kernels and images. Rank-nullity does the rest.',
  },
  {
    id: 'derangements',
    title: 'Derangements and 1/e',
    moduleId: 'finite-probability',
    difficulty: 3,
    strategies: ['double-counting'],
    statement: r`$n$ people put their hats in a box and each draws one uniformly at random. Let $p_n$ be the probability that nobody gets their own hat. Compute $p_n$ and its limit.`,
    hints: [
      r`Let $A_i$ be the event "person $i$ gets their own hat". You want $1-P(A_1\cup\dots\cup A_n)$.`,
      r`For $i_1<\dots<i_k$, compute $P(A_{i_1}\cap\dots\cap A_{i_k})$ by counting permutations fixing $k$ given points.`,
      r`Apply inclusion-exclusion and recognize a partial sum of the exponential series.`,
    ],
    solution: r`The drawing is a uniform random permutation $\sigma$ of $\{1,\dots,n\}$. Let $A_i=\{\sigma(i)=i\}$. Permutations fixing $k$ given points are permutations of the other $n-k$ points, so $P(A_{i_1}\cap\dots\cap A_{i_k})=\frac{(n-k)!}{n!}$.

By inclusion-exclusion,
$$P\Big(\bigcup A_i\Big)=\sum_{k=1}^n(-1)^{k+1}\binom nk\frac{(n-k)!}{n!}=\sum_{k=1}^n\frac{(-1)^{k+1}}{k!}.$$
Hence
$$p_n=\sum_{k=0}^n\frac{(-1)^k}{k!}\xrightarrow[n\to\infty]{}e^{-1}\approx0.368.$$`,
    takeaway: 'Inclusion-exclusion turns "none of the events happens" into an alternating sum that is often easy to evaluate.',
  },
  // Prépa year 2
  {
    id: 'wilson',
    title: 'Wilson’s theorem',
    moduleId: 'algebraic-structures',
    difficulty: 2,
    strategies: ['pairing'],
    statement: r`Let $p$ be a prime. Prove that $(p-1)!\equiv-1\pmod p$.`,
    hints: [
      r`Work in the field $\mathbb{Z}/p\mathbb{Z}$. Pair each non-zero element with its inverse.`,
      r`Which elements are their own inverse? Solve $x^2=1$ in a field.`,
    ],
    solution: r`For $p=2$ it is clear. Let $p$ be odd. In the field $\mathbb{F}_p$, each non-zero $x$ has an inverse $x^{-1}$. We have $x=x^{-1}\iff x^2=1\iff(x-1)(x+1)=0\iff x=\pm1$ (a field has no zero divisors).

So the elements $2,\dots,p-2$ split into pairs $\{x,x^{-1}\}$ with $x\ne x^{-1}$, and each pair has product $1$. Therefore
$$(p-1)!=1\cdot(p-1)\cdot\prod_{\text{pairs}}x\,x^{-1}\equiv p-1\equiv-1\pmod p.$$`,
    takeaway: 'Pairing elements with their inverses (or complements) leaves only the "fixed points" to analyze.',
  },
  {
    id: 'density-diagonalizable',
    title: 'Diagonalizable matrices are dense',
    moduleId: 'reduction',
    difficulty: 3,
    strategies: ['density'],
    statement: r`Show that diagonalizable matrices are dense in $M_n(\mathbb{C})$. Deduce the Cayley-Hamilton theorem from the diagonalizable case.`,
    hints: [
      r`Trigonalize: $A=PTP^{-1}$ with $T$ upper triangular. A matrix with $n$ distinct eigenvalues is diagonalizable.`,
      r`Perturb the diagonal of $T$ slightly so that its diagonal entries become pairwise distinct.`,
      r`The map $A\mapsto\chi_A(A)$ is continuous (its entries are polynomials in the entries of $A$).`,
    ],
    solution: r`**Density.** Let $A=PTP^{-1}$ with $T$ upper triangular with diagonal $(\lambda_1,\dots,\lambda_n)$. Choose $D_k=\operatorname{diag}(\varepsilon_{1,k},\dots,\varepsilon_{n,k})$ with $\varepsilon_{i,k}\to0$ as $k\to\infty$ such that the numbers $\lambda_i+\varepsilon_{i,k}$ are pairwise distinct (possible since we only need to avoid finitely many values at each step). Then $T+D_k$ is triangular with $n$ distinct eigenvalues, hence diagonalizable, and so is $A_k=P(T+D_k)P^{-1}$. And $A_k\to A$.

**Cayley-Hamilton.** If $A=Q\operatorname{diag}(\mu_i)Q^{-1}$ then $\chi_A(A)=Q\operatorname{diag}(\chi_A(\mu_i))Q^{-1}=0$. The map $\Phi:A\mapsto\chi_A(A)$ is continuous on $M_n(\mathbb{C})$ (polynomial in the entries) and vanishes on a dense set, so $\Phi=0$ everywhere.`,
    takeaway: 'Prove a polynomial identity for a dense family of nice matrices, then extend by continuity. This is a favourite technique at X oral exams.',
  },
  {
    id: 'ab-ba-charpoly',
    title: 'AB and BA have the same characteristic polynomial',
    moduleId: 'reduction',
    difficulty: 3,
    strategies: ['density'],
    statement: r`Let $A,B\in M_n(\mathbb{C})$. Prove that $\chi_{AB}=\chi_{BA}$.`,
    hints: [
      r`First assume $A$ is invertible: show $AB$ and $BA$ are similar.`,
      r`$GL_n(\mathbb{C})$ is dense in $M_n(\mathbb{C})$: $A-\frac1kI_n$ is invertible for $k$ large.`,
    ],
    solution: r`If $A$ is invertible, $BA=A^{-1}(AB)A$, so $AB$ and $BA$ are similar and $\chi_{AB}=\chi_{BA}$.

In general, $A_k=A-\frac1kI_n$ is invertible for $k$ large enough (since $A$ has finitely many eigenvalues), and $A_k\to A$. For each fixed $x\in\mathbb{C}$, the maps $M\mapsto\det(xI_n-MB)$ and $M\mapsto\det(xI_n-BM)$ are continuous and agree at every $A_k$, so they agree at $A$. Hence $\chi_{AB}(x)=\chi_{BA}(x)$ for all $x$.`,
    takeaway: 'Density of invertible matrices removes the annoying non-invertible case.',
  },
  {
    id: 'symmetric-root-unity',
    title: 'Symmetric matrices with Aᵏ = I',
    moduleId: 'euclidean-spaces',
    difficulty: 2,
    strategies: ['reformulate'],
    statement: r`Let $A\in S_n(\mathbb{R})$ be a real symmetric matrix such that $A^k=I_n$ for some $k\ge1$. Show that $A^2=I_n$.`,
    hints: [
      r`Use the spectral theorem: $A=PDP^{T}$ with $P$ orthogonal and $D$ real diagonal.`,
      r`Which real numbers $\lambda$ satisfy $\lambda^k=1$?`,
    ],
    solution: r`By the spectral theorem, $A=PDP^{T}$ with $P\in O(n)$ and $D=\operatorname{diag}(\lambda_i)$, $\lambda_i\in\mathbb{R}$. Then $A^k=PD^kP^{T}=I_n$ gives $D^k=I_n$, so $\lambda_i^k=1$ with $\lambda_i$ real: $\lambda_i=\pm1$. Hence $D^2=I_n$ and $A^2=PD^2P^{T}=I_n$.`,
    takeaway: 'For symmetric matrices, diagonalize orthogonally and reduce the problem to real numbers.',
  },
  {
    id: 'gln-connected',
    title: 'Connectedness of GLₙ',
    moduleId: 'topology-normed',
    difficulty: 4,
    strategies: ['invariants', 'reformulate'],
    statement: r`1. Show that $GL_n(\mathbb{R})$ is not path-connected.

2. Show that $GL_n(\mathbb{C})$ is path-connected.`,
    hints: [
      r`For 1., consider the continuous map $\det:GL_n(\mathbb{R})\to\mathbb{R}^*$.`,
      r`For 2., given $A,B\in GL_n(\mathbb{C})$, look at $p(z)=\det\big((1-z)A+zB\big)$ for $z\in\mathbb{C}$.`,
      r`$p$ is a non-zero polynomial (why?), so it has finitely many roots. Is $\mathbb{C}$ minus finitely many points path-connected?`,
    ],
    solution: r`**1.** $\det$ is continuous and takes the values $1$ (at $I_n$) and $-1$ (at $\operatorname{diag}(-1,1,\dots,1)$). If $GL_n(\mathbb{R})$ were path-connected, its image $\det(GL_n(\mathbb{R}))\subset\mathbb{R}^*$ would be path-connected, hence an interval of $\mathbb{R}$ containing $-1$ and $1$, hence containing $0$. Contradiction.

**2.** Let $A,B\in GL_n(\mathbb{C})$ and $p(z)=\det((1-z)A+zB)$, a polynomial in $z$. It is non-zero since $p(0)=\det A\ne0$, so its set of roots $Z$ is finite, and $0,1\notin Z$. The set $\mathbb{C}\setminus Z$ is path-connected (go around the finitely many points), so there is a continuous path $\gamma:[0,1]\to\mathbb{C}\setminus Z$ from $0$ to $1$. Then $t\mapsto(1-\gamma(t))A+\gamma(t)B$ is a continuous path from $A$ to $B$ inside $GL_n(\mathbb{C})$.`,
    takeaway: 'Disconnectedness: find a continuous map onto a disconnected set. Connectedness: the complex plane minus finitely many points is connected, the real line is not.',
  },
  {
    id: 'power-series-n2',
    title: 'Sum of the power series Σ n² xⁿ',
    moduleId: 'series-functions',
    difficulty: 2,
    strategies: ['reformulate'],
    statement: r`Determine the radius of convergence and the sum of $\displaystyle\sum_{n\ge0}n^2x^n$. Deduce $\displaystyle\sum_{n\ge1}\frac{n^2}{2^n}$.`,
    hints: [
      r`Start from $\frac1{1-x}=\sum x^n$ for $|x|<1$.`,
      r`Apply the operator $x\frac{d}{dx}$ twice: it multiplies the $n$-th coefficient by $n$.`,
    ],
    solution: r`By the ratio test the radius is $1$. For $|x|<1$, differentiating $\sum x^n=\frac1{1-x}$ and multiplying by $x$:
$$\sum nx^n=\frac{x}{(1-x)^2}.$$
Applying $x\frac{d}{dx}$ again:
$$\sum n^2x^n=x\cdot\frac{(1-x)^2+2x(1-x)}{(1-x)^4}=\frac{x(1+x)}{(1-x)^3}.$$
At $x=\frac12$: $\sum\frac{n^2}{2^n}=\frac{\frac12\cdot\frac32}{\frac18}=6$.`,
    takeaway: 'The operator x d/dx multiplies coefficients by n: polynomial-weighted geometric series are derivatives of 1/(1 − x).',
  },
  {
    id: 'dct-exp',
    title: 'Limit of ∫(1 − x/n)ⁿ',
    moduleId: 'integration-intervals',
    difficulty: 3,
    strategies: ['domination'],
    statement: r`Compute $\displaystyle\lim_{n\to\infty}\int_0^n\left(1-\frac xn\right)^n dx$.`,
    hints: [
      r`Write the integral over $[0,+\infty)$ using $f_n(x)=\left(1-\frac xn\right)^n\mathbf 1_{[0,n]}(x)$. What is the pointwise limit?`,
      r`To dominate, use $\ln(1-t)\le-t$ for $t\in[0,1)$.`,
    ],
    solution: r`Let $f_n(x)=(1-\frac xn)^n\mathbf 1_{[0,n]}(x)$ on $[0,\infty)$. For fixed $x$, when $n>x$: $f_n(x)=\exp(n\ln(1-\frac xn))\to e^{-x}$.

For $0\le x<n$, $\ln(1-\frac xn)\le-\frac xn$, so $0\le f_n(x)\le e^{-x}$ (also true at $x=n$ and beyond, where $f_n=0$). Since $e^{-x}$ is integrable on $[0,\infty)$, dominated convergence gives
$$\int_0^n\left(1-\frac xn\right)^ndx=\int_0^\infty f_n\to\int_0^\infty e^{-x}dx=1.$$`,
    takeaway: 'Identify the pointwise limit, then find an integrable bound independent of n: elementary inequalities like ln(1 − t) ≤ −t are the usual source.',
  },
  {
    id: 'parameter-arctan',
    title: 'Differentiating under the integral sign',
    moduleId: 'integration-intervals',
    difficulty: 3,
    strategies: ['domination'],
    statement: r`For $x\in\mathbb{R}$, let $F(x)=\displaystyle\int_0^{\infty}e^{-t}\,\frac{\sin(xt)}{t}\,dt$. Compute $F$.`,
    hints: [
      r`Check that you may differentiate under the integral sign: $|\partial_x(e^{-t}\sin(xt)/t)|\le e^{-t}$.`,
      r`Compute $F'(x)=\int_0^\infty e^{-t}\cos(xt)\,dt$ using $\cos(xt)=\operatorname{Re}(e^{ixt})$.`,
    ],
    solution: r`Let $f(x,t)=e^{-t}\frac{\sin(xt)}t$ (extended by $x$ at $t=0$). Since $|\sin u|\le|u|$, $|f(x,t)|\le|x|e^{-t}$, so $F$ is well defined. Moreover $\partial_xf(x,t)=e^{-t}\cos(xt)$ is bounded by $e^{-t}$, integrable and independent of $x$. So $F$ is $C^1$ with
$$F'(x)=\int_0^\infty e^{-t}\cos(xt)\,dt=\operatorname{Re}\int_0^\infty e^{(-1+ix)t}dt=\operatorname{Re}\frac{1}{1-ix}=\frac{1}{1+x^2}.$$
Since $F(0)=0$, we get $F(x)=\arctan x$.`,
    takeaway: 'A hard integral with a parameter: differentiate, compute the easier integral, integrate back (Feynman’s trick).',
  },
  {
    id: 'coupon-collector',
    title: 'The coupon collector',
    moduleId: 'discrete-probability',
    difficulty: 2,
    strategies: ['probabilistic'],
    statement: r`Each cereal box contains one of $n$ coupons, uniformly at random and independently. Let $T$ be the number of boxes needed to collect all $n$ coupons. Compute $E[T]$ and give an equivalent as $n\to\infty$.`,
    hints: [
      r`Write $T=T_1+T_2+\dots+T_n$ where $T_k$ is the number of boxes needed to go from $k-1$ to $k$ distinct coupons.`,
      r`What is the law of $T_k$?`,
    ],
    solution: r`Write $T=\sum_{k=1}^nT_k$, where $T_k$ is the waiting time between the $(k-1)$-th and the $k$-th new coupon. When $k-1$ coupons are owned, each box gives a new one with probability $p_k=\frac{n-k+1}{n}$, independently, so $T_k$ is geometric with parameter $p_k$ and $E[T_k]=\frac{n}{n-k+1}$.

By linearity:
$$E[T]=\sum_{k=1}^n\frac{n}{n-k+1}=n\sum_{j=1}^n\frac1j=nH_n\sim n\ln n.$$`,
    takeaway: 'Decompose a waiting time into stages; linearity of expectation needs no independence.',
  },
  {
    id: 'extrema-cubic',
    title: 'Critical points of x³ + y³ − 3xy',
    moduleId: 'differential-calculus',
    difficulty: 2,
    strategies: ['specialize'],
    statement: r`Find the local extrema of $f(x,y)=x^3+y^3-3xy$ on $\mathbb{R}^2$. Are they global?`,
    hints: [
      r`Solve $\nabla f=0$: you should find two critical points.`,
      r`Compute the Hessian matrix at each point and study its eigenvalues (or its determinant and trace).`,
    ],
    solution: r`$\nabla f=(3x^2-3y,\;3y^2-3x)$. Critical points: $y=x^2$ and $x=y^2=x^4$, so $x=0$ or $x=1$: the points $(0,0)$ and $(1,1)$.

Hessian: $H=\begin{pmatrix}6x&-3\\-3&6y\end{pmatrix}$.

- At $(0,0)$: $\det H=-9<0$, eigenvalues of opposite signs: saddle point, no extremum.
- At $(1,1)$: $\det H=27>0$ and $\operatorname{tr}H=12>0$: positive definite, strict local minimum with $f(1,1)=-1$.

It is not global: $f(x,0)=x^3\to-\infty$ as $x\to-\infty$.`,
    takeaway: 'Critical points first, then the Hessian. Always check globality separately by looking at behaviour at infinity.',
  },
]
