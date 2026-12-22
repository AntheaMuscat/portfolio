# Performance log

This log records the Task 7 performance work: the test setup, before and after measurements, and the case studies.

## Setup

| Item | Value |
| --- | --- |
| React Compiler | Disabled (plain `@vitejs/plugin-react-swc`, no `babel-plugin-react-compiler`; see `vite.config.ts`) |
| Baseline version | Git tag `v1.0-baseline` |
| Browser | Dia 1.11.1.2 (Chromium 159.0.8154.113, V8 15.9), Windows 11 |
| React DevTools | 8.0.1 |
| Build mode for rendering tests | Development (`npm run dev`) |
| Strict Mode | On (`<StrictMode>` in `src/main.tsx`) |
| CPU throttling | 4x slowdown (DevTools, Performance tab) |
| Data | `public/data/projects.json`, 9 projects |

## Case study 1: Rendering (project filtering)

### Interaction
On `/projects`, start with **Everything** selected, start recording in the React DevTools Profiler, click **Web**, then stop. The measured commit is the one caused by `ProjectsPage`. ProjectTile renders were counted in the Profiler's Ranked view; the Profiler gives the reason as "The parent component rendered" (`docs/performance/profiler-baseline.png`).

### Baseline (before)

| Run | Render duration (ms) | ProjectTile renders |
| --- | --- | --- |
| 1 | 112.3 | 8 (4 web tiles × 2 panes) |
| 2 | 237.7 | 8 |
| 3 | 188.9 | 8 |
| **Median** | **188.9** | **8** |

The three runs vary widely (112.3 to 237.7 ms), which shows why a single measurement is not reliable. In every run, all 4 visible tiles re-rendered in both panes, even though their `project` data had not changed. The Profiler gave the reason as "The parent component rendered".

### After the change

Change: `ProjectTile` wrapped in `React.memo` (`src/features/projects/ProjectTile.tsx`).

| Run | Render duration (ms) | ProjectTile renders |
| --- | --- | --- |
| 1 | 153.5 | 0 (all 8 tiles marked "Did not render", Memo) |
| 2 | 165.4 | 0 |
| 3 | 174.4 | 0 |
| **Median** | **165.4** | **0** |

### Result

| Measure | Before (median) | After (median) | Change |
| --- | --- | --- | --- |
| Render duration of the filtering commit | 188.9 ms | 165.4 ms | −23.5 ms (about 12% faster) |
| ProjectTile renders per click | 8 | 0 | All unnecessary tile renders removed |

Screenshots: `docs/performance/profiler-baseline.png` (before, "The parent component rendered") and `docs/performance/profiler-after.png` (after, "Did not render", Memo).

### Problem
Clicking a category filter dispatches `setCategoryFilter`, so `ProjectsPage` re-renders (once in each pane). By default React then re-renders every child, so all visible `ProjectTile` components rendered again even though their `project` prop was exactly the same object as before.

### Hypothesis
If `ProjectTile` only re-renders when its props change, the tiles that stay on screen after filtering will be skipped, and the commit will do less work.

### Change
`ProjectTile` is exported as `memo(ProjectTile)`. `React.memo` compares the old and new props with a shallow equality check. Each `project` object comes straight from the Redux store and is never recreated when filtering, so the comparison finds identical props and React skips the tile. Commit: `memoise ProjectTile to skip unchanged tiles when filtering` (`ade9f45`).

### Reproduction steps
1. Check out the commit (baseline: tag `v1.0-baseline`; optimised: `ade9f45` or later) and run `npm run dev`.
2. Open `/projects` in Dia (Chromium-based) with React DevTools; set CPU to 4x slowdown in the DevTools Performance tab.
3. Reload, select **Everything**, start recording in the Profiler, click **Web**, stop.
4. Select the commit caused by `ProjectsPage` (the tallest bar) and read its Render duration; count `ProjectTile` entries in the Ranked view.
5. Repeat three times and take the median.

### Evaluation and trade-offs
- **Clear win on rendering work:** tile re-renders dropped from 8 to 0 per click, which is the direct evidence that the unnecessary work was removed.
- **Smaller effect on total time:** the commit median improved by about 12%, but the baseline runs varied widely (112.3 to 237.7 ms), so the timing difference is within the normal run-to-run noise and should not be over-stated. The tile count is the more reliable measure.
- **Remaining cost:** after the change, the most expensive components in the commit are `ProjectFilters` and the MUI Sort `Select`. They still re-render because `ProjectsPage` passes new inline arrow functions (`onCategoryChange`, `onSortChange`) on every render. Fixing that would need `useCallback` in `ProjectsPage` plus `memo` on `ProjectFilters`; it was not done here to keep the change targeted.
- **Cost of memo:** `React.memo` adds a props comparison on every render. For `ProjectTile` this is cheap (one prop) and pays off because the tile renders an image or code block, MUI links and typography. It would stop working if a parent started passing a new object or function as a prop each time.
- **React Compiler:** the compiler would add this kind of memoisation automatically; here it is disabled, so the optimisation is manual and deliberate.
- **Decision:** the change was **retained**.

## Case study 2: Loading (images)

To do.
