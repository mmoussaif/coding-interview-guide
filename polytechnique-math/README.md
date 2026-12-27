# Road to X: the mathematics curriculum of École polytechnique

An interactive learning platform that explains the mathematics needed to enter and study at École polytechnique (X), and trains you to become a
problem solver along the way.

## What's inside

- **Roadmap of 6 stages, 31 modules**: lycée foundations, prépa year 1 (MPSI/MP2I), prépa year 2 (MP/MP\*) and the concours X-ENS, X year 1,
  X year 2, and the years 3-4 specialization (pure and applied tracks). Each module has an overview, topics, key ideas, core theorems, a
  "problem-solver lens" and recommended books.
- **Problem Lab, 49 problems**: from warm-ups to X-ENS oral and olympiad level. Each problem has a hint ladder (revealed one at a time), a full
  solution, a takeaway, a thinking timer and a scratchpad. Filter by stage, difficulty, strategy and status.
- **17 problem-solving strategies**: invariants, extremal principle, pigeonhole, density arguments, generating functions, the linear algebra method and
  more, each with signals, a worked example and linked problems.
- **Study plan**: estimates the time for each remaining stage from your weekly hours, plus a daily routine and a library.
- **Progress tracking**: modules learned, problems solved/starred, notes and streak, stored in the browser's `localStorage`.

All mathematics is rendered with KaTeX.

## Run it

```bash
cd polytechnique-math
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build into dist/
npm run lint
```

## Editing content

Content lives in `src/data/` as typed data:

- `stages.ts`: the six stages
- `modules/*.ts`: modules for each stage
- `problems-*.ts`: problems (statement, hints, solution, takeaway)
- `strategies.ts`: problem-solving strategies

Text fields support inline math `$...$`, display math `$$...$$`, `**bold**`, blank-line paragraphs and `- ` bullet lists. Write math strings with
``String.raw`...` `` (aliased `r`) so backslashes don't need escaping, and avoid the sequence `${` inside them.

## Disclaimer

This is an independent study guide. The prépa content follows the official CPGE MPSI/MP programmes; the École polytechnique stages describe the typical
mathematical content of the engineering cycle. Course titles, codes and exam formats change from year to year: check the official X course catalogue and
the concours X-ENS website.
