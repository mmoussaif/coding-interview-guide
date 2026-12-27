import type { Problem } from './types'

const r = String.raw

export const OLYMPIAD_MODULE = 'olympiad'

export const olympiadProblems: Problem[] = [
  {
    id: 'mutilated-chessboard',
    title: 'The mutilated chessboard',
    moduleId: OLYMPIAD_MODULE,
    difficulty: 1,
    strategies: ['invariants'],
    statement: r`Two diagonally opposite corner squares are removed from an $8\times8$ chessboard. Can the remaining $62$ squares be tiled by $31$ dominoes ($2\times1$ rectangles)?`,
    hints: [r`Use the usual black/white colouring. What does a domino always cover?`],
    solution: r`No. Opposite corners have the same colour, say white, so the board has $30$ white and $32$ black squares. Each domino covers one white and one black square, so $31$ dominoes would cover $31$ of each. Contradiction.`,
    takeaway: 'Colourings are invariants: find a quantity that every move preserves and that differs between start and target.',
  },
  {
    id: 'pigeonhole-divides',
    title: 'One number divides another',
    moduleId: OLYMPIAD_MODULE,
    difficulty: 3,
    strategies: ['pigeonhole'],
    statement: r`Show that among any $n+1$ numbers chosen from $\{1,2,\dots,2n\}$, one divides another.`,
    hints: [
      r`Write each number as $2^k m$ with $m$ odd.`,
      r`How many possible odd parts $m$ are there? Use the pigeonhole principle.`,
    ],
    solution: r`Write each chosen number uniquely as $2^km$ with $m$ odd. The odd part $m$ lies in $\{1,3,\dots,2n-1\}$, which has $n$ elements. With $n+1$ numbers, two share the same odd part: $a=2^km$ and $b=2^lm$ with $k<l$. Then $a\mid b$.`,
    takeaway: 'Pigeonhole: choose the boxes cleverly so that two objects in the same box automatically have the desired relation.',
  },
  {
    id: 'sylvester-gallai',
    title: 'Sylvester-Gallai',
    moduleId: OLYMPIAD_MODULE,
    difficulty: 4,
    strategies: ['extremal'],
    statement: r`A finite set $S$ of points in the plane is not contained in a single line. Prove that some line passes through exactly two points of $S$.`,
    hints: [
      r`Consider all pairs $(P,L)$ where $L$ is a line through at least two points of $S$ and $P\in S$ is not on $L$. There are finitely many such pairs, and at least one.`,
      r`Choose the pair minimizing the distance from $P$ to $L$. Suppose $L$ contains at least three points of $S$.`,
      r`Let $Q$ be the foot of the perpendicular from $P$ to $L$. Two of the three points lie on the same side of $Q$ (one may equal $Q$).`,
    ],
    solution: r`Among the (finitely many, and at least one) pairs $(P,L)$ as in the hint, choose one with $d(P,L)$ minimal. Suppose $L$ contains at least three points of $S$, and let $Q$ be the orthogonal projection of $P$ on $L$. Two of these points, say $B$ and $C$, lie on the same closed half-line from $Q$, with $B$ between $Q$ and $C$ (possibly $B=Q$).

Consider the line $L'=(PC)$, which passes through two points of $S$, and the point $B\notin L'$. The distance from $B$ to $L'$ is at most the distance from $Q$ to $L'$ (since $B$ lies on segment $[QC]$), and the distance from $Q$ to $(PC)$ is strictly less than $d(P,L)=PQ$: in the right triangle $PQC$, the height from $Q$ is $\frac{PQ\cdot QC}{PC}<PQ$. So $d(B,L')<d(P,L)$, contradicting minimality. Hence $L$ contains exactly two points of $S$.`,
    takeaway: 'Extremal principle: pick the object that minimizes (or maximizes) something; if it lacked the property, you could build a smaller one.',
  },
  {
    id: 'cs-reciprocals',
    title: 'Sum of reciprocals',
    moduleId: OLYMPIAD_MODULE,
    difficulty: 1,
    strategies: ['inequalities'],
    statement: r`Let $a,b,c>0$ with $a+b+c=1$. Show that $\frac1a+\frac1b+\frac1c\ge9$.`,
    hints: [r`Apply Cauchy-Schwarz to the vectors $(\sqrt a,\sqrt b,\sqrt c)$ and $(1/\sqrt a,1/\sqrt b,1/\sqrt c)$.`],
    solution: r`By Cauchy-Schwarz, $(1+1+1)^2\le(a+b+c)\left(\frac1a+\frac1b+\frac1c\right)=\frac1a+\frac1b+\frac1c$. Equality holds iff $a=b=c=\frac13$.`,
    takeaway: 'Equality case a = b = c is the signal for AM-GM, Cauchy-Schwarz or Jensen.',
  },
  {
    id: 'nesbitt',
    title: 'Nesbitt’s inequality',
    moduleId: OLYMPIAD_MODULE,
    difficulty: 2,
    strategies: ['inequalities'],
    statement: r`For $a,b,c>0$, prove that $\dfrac{a}{b+c}+\dfrac{b}{c+a}+\dfrac{c}{a+b}\ge\dfrac32$.`,
    hints: [
      r`Write $\frac{a}{b+c}=\frac{a^2}{a(b+c)}$ and use the Cauchy-Schwarz inequality in Engel form: $\sum\frac{x_i^2}{y_i}\ge\frac{(\sum x_i)^2}{\sum y_i}$.`,
      r`You will need $(a+b+c)^2\ge3(ab+bc+ca)$.`,
    ],
    solution: r`By Cauchy-Schwarz in Engel form (Titu’s lemma),
$$\sum\frac{a}{b+c}=\sum\frac{a^2}{a(b+c)}\ge\frac{(a+b+c)^2}{2(ab+bc+ca)}.$$
And $(a+b+c)^2-3(ab+bc+ca)=\frac12\left((a-b)^2+(b-c)^2+(c-a)^2\right)\ge0$, so the right side is $\ge\frac32$.`,
    takeaway: 'Titu’s lemma (Engel form of Cauchy-Schwarz) is the fastest weapon against sums of fractions.',
  },
  {
    id: 'partitions-distinct-odd',
    title: 'Distinct parts vs. odd parts',
    moduleId: OLYMPIAD_MODULE,
    difficulty: 3,
    strategies: ['generating-functions'],
    statement: r`Show that for every $n\ge1$, the number of ways to write $n$ as a sum of distinct positive integers equals the number of ways to write $n$ as a sum of odd positive integers (order does not matter).`,
    hints: [
      r`The generating function of partitions into distinct parts is $\prod_{k\ge1}(1+x^k)$.`,
      r`The generating function of partitions into odd parts is $\prod_{k\ge1}\frac{1}{1-x^{2k-1}}$.`,
      r`Write $1+x^k=\frac{1-x^{2k}}{1-x^k}$.`,
    ],
    solution: r`As formal power series,
$$\prod_{k\ge1}(1+x^k)=\prod_{k\ge1}\frac{1-x^{2k}}{1-x^k}.$$
The numerator contains all factors $1-x^{m}$ with $m$ even; they cancel with the even-indexed factors of the denominator, leaving
$$\prod_{k\ge1}\frac1{1-x^{2k-1}}=\prod_{k\ge1}\left(1+x^{2k-1}+x^{2(2k-1)}+\cdots\right),$$
whose coefficient of $x^n$ counts partitions of $n$ into odd parts. The coefficient of $x^n$ on the left counts partitions into distinct parts.`,
    takeaway: 'Generating functions turn bijective combinatorics into algebraic identities between products.',
  },
  {
    id: 'oddtown',
    title: 'Oddtown',
    moduleId: OLYMPIAD_MODULE,
    difficulty: 4,
    strategies: ['linear-algebra-method'],
    statement: r`A town has $n$ citizens. They form clubs such that every club has an odd number of members and any two distinct clubs share an even number of members. Show that there are at most $n$ clubs.`,
    hints: [
      r`Represent each club by its indicator vector $v\in\mathbb{F}_2^n$.`,
      r`Compute the dot products $v_i\cdot v_j$ in $\mathbb{F}_2$.`,
      r`Show the vectors are linearly independent.`,
    ],
    solution: r`Let $v_1,\dots,v_m\in\mathbb{F}_2^n$ be the indicator vectors of the clubs. In $\mathbb{F}_2$, $v_i\cdot v_j$ is the parity of $|C_i\cap C_j|$, so $v_i\cdot v_i=1$ and $v_i\cdot v_j=0$ for $i\ne j$.

If $\sum\lambda_iv_i=0$, taking the dot product with $v_j$ gives $\lambda_j=0$. So the $v_i$ are linearly independent in $\mathbb{F}_2^n$, and $m\le n$.`,
    takeaway: 'The linear algebra method: encode combinatorial objects as vectors, show independence, and bound by the dimension.',
  },
  {
    id: 'max-cut',
    title: 'A large bipartite subgraph',
    moduleId: OLYMPIAD_MODULE,
    difficulty: 2,
    strategies: ['probabilistic'],
    statement: r`Show that every finite graph with $m$ edges contains a bipartite subgraph with at least $\frac m2$ edges.`,
    hints: [
      r`Colour each vertex red or blue independently with probability $\frac12$.`,
      r`Compute the expected number of edges whose endpoints have different colours.`,
    ],
    solution: r`Colour vertices independently and uniformly in two colours. An edge is "cut" (endpoints of different colours) with probability $\frac12$. By linearity of expectation, the expected number of cut edges is $\frac m2$. Hence some colouring cuts at least $\frac m2$ edges, and the cut edges form a bipartite subgraph.`,
    takeaway: 'The probabilistic method: if a random object has the property on average, some object has it.',
  },
  {
    id: 'invariant-blackboard',
    title: 'The blackboard game',
    moduleId: OLYMPIAD_MODULE,
    difficulty: 2,
    strategies: ['invariants'],
    statement: r`The numbers $1,2,\dots,2026$ are written on a blackboard. A move consists of erasing two numbers $a,b$ and writing $|a-b|$. After $2025$ moves one number remains. Can it be $0$?`,
    hints: [r`Look at the parity of the sum of the numbers on the board.`],
    solution: r`Replacing $a,b$ by $|a-b|$ changes the sum by $a+b-|a-b|=2\min(a,b)$, which is even. So the parity of the sum is invariant. Initially the sum is $\frac{2026\cdot2027}2=1013\cdot2027$, which is odd. The last number is therefore odd, and cannot be $0$.`,
    takeaway: 'For processes, look for a quantity (sum, parity, product, a weighted sum) that never changes.',
  },
  {
    id: 'extremal-tournament',
    title: 'A king in every tournament',
    moduleId: OLYMPIAD_MODULE,
    difficulty: 3,
    strategies: ['extremal'],
    statement: r`In a round-robin tournament (every pair of players plays once, no draws), show that there is a player $K$ such that every other player either lost to $K$, or lost to someone who lost to $K$.`,
    hints: [r`Take a player with the maximum number of wins. Suppose some player $Y$ is not reached in at most two steps.`],
    solution: r`Let $K$ have the maximum number of wins, and let $W$ be the set of players beaten by $K$. Suppose some $Y\ne K$ is not beaten by $K$ nor by anyone in $W$. Then $Y$ beats $K$ and beats every player of $W$. So $Y$ has at least $|W|+1$ wins, more than $K$: contradiction.`,
    takeaway: 'Start from the extremal object (most wins); a counterexample would beat the extremum.',
  },
]
