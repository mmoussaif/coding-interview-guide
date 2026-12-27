import type { Problem } from './types'

const r = String.raw

export const xProblems: Problem[] = [
  // X year 1
  {
    id: 'borel-cantelli',
    title: 'Borel-Cantelli from integration',
    moduleId: 'measure-integration',
    difficulty: 2,
    strategies: ['reformulate'],
    statement: r`Let $(X,\mathcal A,\mu)$ be a measure space and $(A_n)$ measurable sets with $\sum_n\mu(A_n)<\infty$. Show that $\mu$-almost every $x$ belongs to only finitely many $A_n$.`,
    hints: [
      r`The number of sets containing $x$ is $N(x)=\sum_n\mathbf 1_{A_n}(x)$.`,
      r`Compute $\int N\,d\mu$ with the monotone convergence theorem.`,
      r`A non-negative function with finite integral is finite almost everywhere.`,
    ],
    solution: r`Let $N=\sum_n\mathbf 1_{A_n}\in[0,+\infty]$. By monotone convergence (series of non-negative functions),
$$\int N\,d\mu=\sum_n\mu(A_n)<\infty.$$
If $\mu(N=\infty)>0$, then $\int N\,d\mu\ge\int_{\{N=\infty\}}N\,d\mu=\infty$, a contradiction. So $N<\infty$ almost everywhere, which is exactly the claim.`,
    takeaway: 'Counting how many events occur is integrating a sum of indicators. Monotone convergence makes this rigorous.',
  },
  {
    id: 'geometric-mean-uniform',
    title: 'Geometric mean of uniform variables',
    moduleId: 'probability-theory',
    difficulty: 2,
    strategies: ['reformulate'],
    statement: r`Let $(X_n)$ be i.i.d. random variables, uniform on $[0,1]$. Find the almost-sure limit of $(X_1X_2\cdots X_n)^{1/n}$.`,
    hints: [
      r`Take logarithms: $\ln\left((X_1\cdots X_n)^{1/n}\right)=\frac1n\sum\ln X_k$.`,
      r`Apply the strong law of large numbers. Is $\ln X_1$ integrable?`,
    ],
    solution: r`The variables $Y_k=\ln X_k$ are i.i.d. (and finite a.s.) with
$$E|Y_1|=-\int_0^1\ln x\,dx=1<\infty,\qquad E[Y_1]=-1.$$
By the strong law of large numbers, $\frac1n\sum_{k=1}^nY_k\to-1$ almost surely. By continuity of $\exp$,
$$(X_1\cdots X_n)^{1/n}\to e^{-1}\quad\text{a.s.}$$
Note that $E[X_1\cdots X_n]^{1/n}=\frac12$: the typical product is much smaller than its mean.`,
    takeaway: 'Products of random variables: take logs and apply the law of large numbers.',
  },
  {
    id: 'residue-quartic',
    title: 'A real integral by residues',
    moduleId: 'complex-analysis',
    difficulty: 3,
    strategies: ['reformulate'],
    statement: r`Compute $\displaystyle\int_{-\infty}^{+\infty}\frac{dx}{1+x^4}$.`,
    hints: [
      r`Integrate $f(z)=\frac1{1+z^4}$ over the boundary of the upper half-disc of radius $R$, and let $R\to\infty$.`,
      r`The poles in the upper half-plane are $a=e^{i\pi/4}$ and $b=e^{3i\pi/4}$. At a simple pole $a$ of $1/Q$, the residue is $1/Q'(a)$.`,
      r`Simplify $\frac{1}{4a^3}$ using $a^4=-1$.`,
    ],
    solution: r`On the semicircle $C_R$ of radius $R>1$, $|f(z)|\le\frac1{R^4-1}$, so $\left|\int_{C_R}f\right|\le\frac{\pi R}{R^4-1}\to0$. By the residue theorem, for $R>1$:
$$\int_{-R}^Rf+\int_{C_R}f=2i\pi\left(\operatorname{Res}(f,a)+\operatorname{Res}(f,b)\right).$$
At a simple pole $c$ with $c^4=-1$: $\operatorname{Res}(f,c)=\frac1{4c^3}=\frac{c}{4c^4}=-\frac c4$. Hence
$$\operatorname{Res}(f,a)+\operatorname{Res}(f,b)=-\frac{e^{i\pi/4}+e^{3i\pi/4}}{4}=-\frac{i\sqrt2}{4}.$$
Letting $R\to\infty$:
$$\int_{-\infty}^{+\infty}\frac{dx}{1+x^4}=2i\pi\cdot\left(-\frac{i\sqrt2}{4}\right)=\frac{\pi}{\sqrt2}.$$`,
    takeaway: 'Rational integrals over R: close the contour in the upper half-plane, kill the arc with a degree estimate, sum the residues.',
  },
  {
    id: 'hilbert-ball',
    title: 'The unit ball of an infinite-dimensional Hilbert space',
    moduleId: 'functional-analysis',
    difficulty: 2,
    strategies: ['contradiction'],
    statement: r`Let $H$ be an infinite-dimensional Hilbert space. Show that its closed unit ball is not compact.`,
    hints: [
      r`Use Gram-Schmidt to build an orthonormal sequence $(e_n)$.`,
      r`Compute $\|e_n-e_m\|$ for $n\ne m$. Can a subsequence be Cauchy?`,
    ],
    solution: r`Since $H$ is infinite-dimensional, it contains a linearly independent sequence; Gram-Schmidt turns it into an orthonormal sequence $(e_n)$ in the unit ball. For $n\ne m$, by Pythagoras,
$$\|e_n-e_m\|^2=\|e_n\|^2+\|e_m\|^2=2.$$
So no subsequence of $(e_n)$ is Cauchy, hence none converges: the ball is not sequentially compact, hence not compact (in a metric space the two notions coincide).`,
    takeaway: 'Orthonormal sequences are the basic counterexample in infinite dimension: bounded, yet with no convergent subsequence.',
  },
  {
    id: 'group-p2',
    title: 'Groups of order p² are abelian',
    moduleId: 'algebra-groups',
    difficulty: 3,
    strategies: ['reformulate'],
    statement: r`Let $p$ be a prime and $G$ a group of order $p^2$. Show that $G$ is abelian.`,
    hints: [
      r`Use the class equation to show that the center $Z(G)$ is non-trivial.`,
      r`If $G/Z(G)$ is cyclic, show that $G$ is abelian.`,
    ],
    solution: r`**The center is non-trivial.** The class equation reads $|G|=|Z(G)|+\sum_i[G:C_G(x_i)]$, where each index is a divisor of $p^2$ greater than $1$, hence divisible by $p$. So $p$ divides $|Z(G)|$, and $|Z(G)|\in\{p,p^2\}$.

**$G/Z$ cyclic implies abelian.** Suppose $G/Z(G)$ is generated by $gZ(G)$. Then any element of $G$ is $g^kz$ with $z\in Z(G)$, and $(g^kz)(g^lz')=g^{k+l}zz'=(g^lz')(g^kz)$.

**Conclusion.** If $|Z(G)|=p$, then $|G/Z(G)|=p$, so $G/Z(G)$ is cyclic, so $G$ is abelian, so $Z(G)=G$: contradiction. Therefore $Z(G)=G$.`,
    takeaway: 'p-groups have non-trivial centers (class equation), and "G/Z(G) cyclic ⇒ G abelian" is a lemma worth memorizing.',
  },
  {
    id: 'newton-sqrt',
    title: 'Newton’s method for square roots',
    moduleId: 'numerical-optimization',
    difficulty: 2,
    strategies: ['inequalities'],
    statement: r`Let $a>0$, $x_0>0$ and $x_{n+1}=\frac12\left(x_n+\frac a{x_n}\right)$. Show that $x_n\to\sqrt a$, and that the convergence is quadratic.`,
    hints: [
      r`Compute $x_{n+1}-\sqrt a$ as a perfect square divided by something positive.`,
      r`Deduce that $x_n\ge\sqrt a$ for $n\ge1$, and bound the error at step $n+1$ by the square of the error at step $n$.`,
    ],
    solution: r`$$x_{n+1}-\sqrt a=\frac{x_n^2-2\sqrt a\,x_n+a}{2x_n}=\frac{(x_n-\sqrt a)^2}{2x_n}.$$
So $x_n>0$ and $x_n\ge\sqrt a$ for all $n\ge1$. For $n\ge1$, $x_{n+1}-\sqrt a=\frac{x_n-\sqrt a}{2x_n}(x_n-\sqrt a)\le\frac12(x_n-\sqrt a)$, so $e_n=x_n-\sqrt a\to0$ geometrically.

Moreover $e_{n+1}=\frac{e_n^2}{2x_n}\le\frac{e_n^2}{2\sqrt a}$: the convergence is quadratic, the number of correct digits roughly doubles at each step.`,
    takeaway: 'Write the error at step n + 1 in terms of the error at step n. A square means quadratic convergence.',
  },
  // X year 2
  {
    id: 'basel-parseval',
    title: 'Σ 1/n² = π²/6 via Parseval',
    moduleId: 'fourier-pde',
    difficulty: 3,
    strategies: ['reformulate'],
    statement: r`Let $f$ be the $2\pi$-periodic function with $f(x)=x$ on $(-\pi,\pi]$. Compute its Fourier coefficients and deduce $\displaystyle\sum_{n\ge1}\frac1{n^2}=\frac{\pi^2}6$.`,
    hints: [
      r`$f$ is odd, so only sine coefficients $b_n=\frac1\pi\int_{-\pi}^\pi x\sin(nx)\,dx$ survive. Integrate by parts.`,
      r`Parseval in real form: $\frac1\pi\int_{-\pi}^{\pi}f^2=\frac{a_0^2}2+\sum_{n\ge1}(a_n^2+b_n^2)$.`,
    ],
    solution: r`$f$ is odd, so $a_n=0$. Integrating by parts,
$$b_n=\frac2\pi\int_0^\pi x\sin(nx)\,dx=\frac2\pi\left(\left[-\frac{x\cos(nx)}n\right]_0^\pi+\int_0^\pi\frac{\cos(nx)}{n}dx\right)=\frac{2(-1)^{n+1}}{n}.$$
Parseval gives
$$\frac1\pi\int_{-\pi}^\pi x^2dx=\frac{2\pi^2}{3}=\sum_{n\ge1}\frac4{n^2},$$
hence $\sum_{n\ge1}\frac1{n^2}=\frac{\pi^2}6$.`,
    takeaway: 'Parseval applied to simple functions (x, x², |x|...) evaluates classical numerical series.',
  },
  {
    id: 'sqrt2-sqrt3',
    title: 'Q(√2, √3) = Q(√2 + √3)',
    moduleId: 'galois-theory',
    difficulty: 3,
    strategies: ['reformulate'],
    statement: r`Let $\alpha=\sqrt2+\sqrt3$. Show that $\mathbb{Q}(\sqrt2,\sqrt3)=\mathbb{Q}(\alpha)$, that this field has degree $4$ over $\mathbb{Q}$, and find the minimal polynomial of $\alpha$.`,
    hints: [
      r`Compute $\frac1\alpha$. Express $\sqrt2$ and $\sqrt3$ in terms of $\alpha$ and $\frac1\alpha$.`,
      r`For the degree, show $\sqrt3\notin\mathbb{Q}(\sqrt2)$ and use the tower law.`,
      r`Square $\alpha^2-5$ to find a polynomial of degree 4 vanishing at $\alpha$.`,
    ],
    solution: r`Clearly $\mathbb{Q}(\alpha)\subset\mathbb{Q}(\sqrt2,\sqrt3)$. Since $(\sqrt3+\sqrt2)(\sqrt3-\sqrt2)=1$, $\frac1\alpha=\sqrt3-\sqrt2$, so $\sqrt3=\frac12(\alpha+\alpha^{-1})$ and $\sqrt2=\frac12(\alpha-\alpha^{-1})$ belong to $\mathbb{Q}(\alpha)$. The fields are equal.

**Degree.** $[\mathbb{Q}(\sqrt2):\mathbb{Q}]=2$. Suppose $\sqrt3=a+b\sqrt2$ with $a,b\in\mathbb{Q}$. Squaring: $3=a^2+2b^2+2ab\sqrt2$, so $ab=0$. If $b=0$, $\sqrt3=a\in\mathbb{Q}$; if $a=0$, $\sqrt{3/2}=|b|\in\mathbb{Q}$: both are impossible. So $[\mathbb{Q}(\sqrt2,\sqrt3):\mathbb{Q}(\sqrt2)]=2$ and by the tower law the degree is $4$.

**Minimal polynomial.** $\alpha^2=5+2\sqrt6$, so $(\alpha^2-5)^2=24$, i.e. $\alpha^4-10\alpha^2+1=0$. This monic polynomial of degree $4=[\mathbb{Q}(\alpha):\mathbb{Q}]$ is the minimal polynomial. Its roots are $\pm\sqrt2\pm\sqrt3$, and the Galois group is $(\mathbb{Z}/2\mathbb{Z})^2$, acting by sign changes of $\sqrt2$ and $\sqrt3$.`,
    takeaway: 'Primitive elements: sums of generators usually work. Degrees: tower law plus a small irrationality argument.',
  },
  {
    id: 'two-squares',
    title: 'Fermat’s two squares theorem',
    moduleId: 'number-theory',
    difficulty: 4,
    strategies: ['reformulate'],
    statement: r`Let $p$ be a prime with $p\equiv1\pmod4$. Prove that $p$ is a sum of two squares of integers.`,
    hints: [
      r`First show that $-1$ is a square mod $p$: by Wilson, $(p-1)!\equiv-1$. Pair $k$ with $p-k$ to write $(p-1)!$ as $\pm m^2$ with $m=\left(\frac{p-1}2\right)!$.`,
      r`So $p\mid m^2+1=(m+i)(m-i)$ in $\mathbb{Z}[i]$. Does $p$ divide $m+i$ or $m-i$ in $\mathbb{Z}[i]$?`,
      r`$\mathbb{Z}[i]$ is a principal ideal domain, so irreducible elements are prime. Conclude with the norm $N(a+bi)=a^2+b^2$.`,
    ],
    solution: r`**Step 1: $-1$ is a square mod $p$.** Pairing $k$ with $p-k\equiv-k$ for $1\le k\le\frac{p-1}2$:
$$-1\equiv(p-1)!\equiv\prod_{k=1}^{(p-1)/2}k(-k)=(-1)^{\frac{p-1}2}m^2=m^2\pmod p,$$
with $m=\left(\frac{p-1}{2}\right)!$, since $\frac{p-1}2$ is even. So $p\mid m^2+1$.

**Step 2: $p$ is not prime in $\mathbb{Z}[i]$.** $p\mid(m+i)(m-i)$, but $p\nmid m\pm i$ in $\mathbb{Z}[i]$, since $\frac{m}{p}\pm\frac ip\notin\mathbb{Z}[i]$. So $p$ is not a prime element. Since $\mathbb{Z}[i]$ is Euclidean (for the norm $N$), it is a PID and irreducibles are prime: hence $p$ is reducible, $p=\alpha\beta$ with $\alpha,\beta$ non-units.

**Step 3: norms.** $N(p)=p^2=N(\alpha)N(\beta)$ with $N(\alpha),N(\beta)>1$ (non-units), so $N(\alpha)=p$. Writing $\alpha=a+bi$: $p=a^2+b^2$.`,
    takeaway: 'Move to a larger ring where the expression factors (here a² + b² = (a + bi)(a − bi)) and use its arithmetic.',
  },
  {
    id: 'sphere-manifold',
    title: 'The sphere is a submanifold',
    moduleId: 'differential-geometry',
    difficulty: 2,
    strategies: ['reformulate'],
    statement: r`Show that the sphere $S^n=\{x\in\mathbb{R}^{n+1}:\|x\|=1\}$ is a smooth submanifold of $\mathbb{R}^{n+1}$ of dimension $n$, and compute its tangent space at a point $x$.`,
    hints: [
      r`Write $S^n=f^{-1}(1)$ with $f(x)=\|x\|^2$.`,
      r`Compute $df_x(h)$ and check it is surjective onto $\mathbb{R}$ at every point of $S^n$.`,
    ],
    solution: r`Let $f(x)=\|x\|^2=\sum x_i^2$, smooth on $\mathbb{R}^{n+1}$, with $df_x(h)=2\langle x,h\rangle$. For $x\in S^n$, $x\ne0$, so $df_x(x)=2\ne0$: $df_x$ is a non-zero linear form, hence surjective onto $\mathbb{R}$.

By the regular value theorem, $S^n=f^{-1}(1)$ is a smooth submanifold of dimension $(n+1)-1=n$, with tangent space
$$T_xS^n=\ker df_x=\{h:\langle x,h\rangle=0\}=x^\perp.$$`,
    takeaway: 'Level sets of submersions are submanifolds; the tangent space is the kernel of the differential.',
  },
  {
    id: 'gamblers-ruin',
    title: 'Gambler’s ruin',
    moduleId: 'stochastic-processes',
    difficulty: 3,
    strategies: ['invariants'],
    statement: r`A gambler starts with $k$ euros ($0\le k\le N$) and bets 1 euro on fair coin flips until reaching $0$ or $N$. Show that the probability of reaching $N$ is $\frac kN$, and that the expected duration of the game is $k(N-k)$.`,
    hints: [
      r`The fortune $S_n$ is a simple symmetric random walk. Is $S_n$ a martingale? Is $S_n^2-n$?`,
      r`Let $T$ be the end time. Apply the optional stopping theorem to the stopped martingales.`,
      r`Alternative: first-step analysis gives $p_k=\frac12(p_{k-1}+p_{k+1})$ with $p_0=0$, $p_N=1$.`,
    ],
    solution: r`Let $S_n$ be the fortune, $S_0=k$, and $T$ the first time $S$ hits $\{0,N\}$. One checks $T<\infty$ a.s. and even $E[T]<\infty$ (from any position, $N$ consecutive wins end the game, which happens with probability $2^{-N}$ in each block of $N$ steps).

**Probability of winning.** $(S_n)$ is a martingale, and $(S_{n\wedge T})$ is bounded by $N$. By optional stopping, $E[S_T]=k$. Since $S_T\in\{0,N\}$: $N\cdot P(S_T=N)=k$, so $P(S_T=N)=\frac kN$.

**Duration.** $M_n=S_n^2-n$ is a martingale: $E[S_{n+1}^2\mid\mathcal F_n]=S_n^2+1$. Then $E[S_{n\wedge T}^2]-E[n\wedge T]=k^2$. Letting $n\to\infty$ (bounded convergence for the first term, monotone convergence for the second):
$$E[T]=E[S_T^2]-k^2=N^2\cdot\frac kN-k^2=k(N-k).$$`,
    takeaway: 'Find the right martingales (Sₙ, then Sₙ² − n), stop them, and read off probabilities and expectations.',
  },
  // X years 3-4
  {
    id: 'riemann-surface-surjective',
    title: 'Non-constant maps of compact Riemann surfaces',
    moduleId: 'pure-track',
    difficulty: 3,
    strategies: ['reformulate'],
    statement: r`Let $f:X\to Y$ be a non-constant holomorphic map between compact connected Riemann surfaces. Show that $f$ is surjective.`,
    hints: [
      r`The open mapping theorem holds for non-constant holomorphic maps between Riemann surfaces.`,
      r`Show that $f(X)$ is both open and closed in $Y$.`,
    ],
    solution: r`By the open mapping theorem (local statement, valid in charts, and $f$ is nowhere locally constant since $X$ is connected and $f$ is non-constant), $f(X)$ is open in $Y$. Since $X$ is compact and $f$ continuous, $f(X)$ is compact, hence closed in the Hausdorff space $Y$. It is non-empty, and $Y$ is connected, so $f(X)=Y$.`,
    takeaway: '"Open and closed and non-empty in a connected space" is the universal way to prove a set is everything.',
  },
  {
    id: 'ito-fourth-moment',
    title: 'Fourth moment of Brownian motion via Itô',
    moduleId: 'applied-track',
    difficulty: 3,
    strategies: ['reformulate'],
    statement: r`Let $(W_t)$ be a standard Brownian motion. Use Itô’s formula to compute $E[W_t^4]$.`,
    hints: [
      r`Apply Itô’s formula to $f(x)=x^4$.`,
      r`Stochastic integrals $\int_0^tH_s\,dW_s$ with $E\int_0^tH_s^2ds<\infty$ have mean zero.`,
    ],
    solution: r`Itô’s formula with $f(x)=x^4$, $f'(x)=4x^3$, $f''(x)=12x^2$:
$$W_t^4=\int_0^t4W_s^3\,dW_s+\int_0^t6W_s^2\,ds.$$
Since $E\int_0^tW_s^6\,ds<\infty$, the stochastic integral has mean zero. Using Fubini and $E[W_s^2]=s$:
$$E[W_t^4]=6\int_0^ts\,ds=3t^2.$$
This matches the Gaussian moment $E[Z^4]=3\sigma^4$ with $\sigma^2=t$.`,
    takeaway: 'Itô’s formula + "stochastic integrals have mean zero" turns moment computations into ordinary integrals.',
  },
]
