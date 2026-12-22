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

### Setup
Production build (`npm run build` then `npm run preview`, http://localhost:4173), Home page, Lighthouse in DevTools: Navigation mode, Mobile, Performance category only, Lighthouse's default simulated throttling. DevTools CPU throttling off.

### Baseline (before)

| Run | Score | FCP (s) | LCP (s) | TBT (ms) | CLS | Speed Index (s) | "Improve image delivery" savings |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 50 | 0.8 | 12.5 | 1,290 | 0.007 | 3.2 | 1,705 KiB |
| 2 | 57 | 0.8 | 12.1 | 720 | 0 | 2.4 | 1,724 KiB |
| 3 | 57 | 0.8 | 12.1 | 720 | 0 | 2.7 | 1,645 KiB |
| **Median** | **57** | **0.8** | **12.1** | **720** | **0** | **2.7** | **1,705 KiB** |

### Findings from the baseline report (run 1)
- **LCP element:** the FIRST Global robot photo (`img`, `src/assets/firstglobal2023robot.png`). LCP breakdown: time to first byte 10 ms, resource load delay 570 ms, resource load duration 150 ms, element render delay 270 ms.
- **Improve image delivery:** the robot PNG is **1,603.4 KiB**, with estimated savings of 1,507.8 KiB. Lighthouse reports that a modern format (WebP/AVIF) or more compression would save about 1,428.7 KiB, and that the file is larger than needed (963×1115 for a displayed size of 665×884).
- Smaller savings were also listed for the project covers `sugar-and-swirl.webp` (97.6 KiB, 1037×900 shown at 700×525) and `novawatch.webp` (73.6 KiB).
- Total image bytes flagged: 1,968.2 KiB, with 1,705.3 KiB estimated savings.

### Change
- **Commit:** `f88d1fa` "convert FIRST Global robot photo to resized WebP to cut LCP image size".
- The robot photo was converted from PNG to WebP (quality 80) with Squoosh and resized to 700 px wide (displayed at 665 px). File size: 1,641,913 bytes (PNG) → 67,894 bytes (WebP), about 96% smaller.
- The imports in `FirstGlobalFeature.tsx` and `FirstGlobalSection.tsx` were updated to the `.webp` file, and the PNG was removed.

### After

| Run | Score | FCP (s) | LCP (s) | TBT (ms) | CLS | Speed Index (s) | "Improve image delivery" savings |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 70 | 1.1 | 5.3 | 370 | 0.007 | 3.5 | 198 KiB |
| 2 | 82 | 0.8 | 3.8 | 330 | 0 | 2.5 | not recorded |
| 3 | 76 | 0.8 | 4.6 | 340 | 0 | 2.2 | not recorded |
| **Median** | **76** | **0.8** | **4.6** | **340** | **0** | **2.5** | 198 KiB (run 1 only) |

### Findings from the after report (run 1)
- The robot photo no longer appears under "Improve image delivery". Total flagged image bytes fell from 1,968.2 KiB to 364.8 KiB (197.5 KiB estimated savings), now made up of the project covers (for example `sugar-and-swirl.webp`, 97.6 KiB, 1037×900 shown at 700×525).
- **The LCP element changed** from the robot `img` to the hero heading (`h1`, "<Hero name="Anthea" />"). LCP breakdown: time to first byte 10 ms, element render delay 1,130 ms. As a text element it has no resource load phase; the remaining time is render delay (fonts and JavaScript).
- **Run 2:** the LCP element was the robot `img` again (now the WebP). LCP breakdown: time to first byte 10 ms, resource load delay 400 ms, resource load duration **20 ms** (150 ms in the baseline run 1), element render delay 30 ms. Because the image and the hero heading are now similar in "largest paint" terms, the LCP element varies between runs; in both cases the image download is no longer the bottleneck.
- **Run 3:** the LCP element was the robot `img`. LCP breakdown: time to first byte 10 ms, resource load delay 380 ms, resource load duration 80 ms, element render delay 90 ms.

### Result

| Measure (median of 3 runs) | Before | After | Change |
| --- | --- | --- | --- |
| Performance score | 57 | 76 | +19 points |
| Largest Contentful Paint | 12.1 s | 4.6 s | −7.5 s (about 62% faster) |
| Total Blocking Time | 720 ms | 340 ms | −380 ms |
| First Contentful Paint | 0.8 s | 0.8 s | no change |
| Cumulative Layout Shift | 0 | 0 | no change |
| Speed Index | 2.7 s | 2.5 s | −0.2 s |
| Robot photo file size | 1,603.4 KiB (PNG) | 66.3 KiB (WebP) | about 96% smaller |

Screenshots in `docs/performance/`: `lighthouse-baseline.png` (baseline run 3 scores), `lighthouse-baseline-image-delivery.png` and `lighthouse-baseline-lcp.png` (baseline run 1), `lighthouse-after.png` (after run 3 scores) and `lighthouse-after-image-delivery.png` (after run 1).

### Problem
The Home page's largest visible element was the FIRST Global robot photo, served as a 1.6 MB PNG at a larger resolution than it is displayed. Under Lighthouse's simulated mobile network, downloading and decoding it dominated the time to Largest Contentful Paint (12.1 s median).

### Hypothesis
Serving the photo in a modern format (WebP) at roughly its displayed width will cut its size by over 90%, which should reduce LCP substantially without changing how the page looks.

### Reproduction steps
1. Check out the commit (baseline: `dc06ba7`, the commit before the change; optimised: `f88d1fa` or later).
2. Run `npm run build` then `npm run preview`, and open http://localhost:4173 in Dia (Chromium-based).
3. Open DevTools → Lighthouse: Navigation mode, Mobile, Performance only. Click **Analyze page load**.
4. Record Score, FCP, LCP, TBT, CLS and Speed Index; expand **LCP breakdown** and **Improve image delivery**.
5. Repeat three times and take the median.

### Evaluation and trade-offs
- **Clear win on LCP:** the median LCP dropped from 12.1 s to 4.6 s and the score rose from 57 to 76. All three after runs (5.3 s, 3.8 s, 4.6 s) are well below every baseline run (12.1–12.5 s), so the improvement is larger than the run-to-run variation.
- **Visual quality:** at WebP quality 80 and 700 px wide, the photo shows no visible difference at its displayed size of 665 px. On very high-density screens it may look slightly softer than the original; a `srcset` with a 2x version would address this at the cost of extra bytes.
- **TBT also improved** (720 → 340 ms). This was not the target of the change; a likely contributor is that the browser no longer decodes a large PNG, but TBT also varied between runs (1,290 ms vs 720 ms in the baseline), so this is not claimed as a result of the change.
- **What remains:** LCP is still above the 2.5 s "good" threshold. In the after runs most of the LCP time is *resource load delay* (380–400 ms in the breakdown) rather than download time (20–80 ms): the image is only requested after React has rendered the component. Lighthouse also still flags render-blocking requests, forced reflow and the project cover images (about 198 KiB of possible savings). Possible next steps are removing `loading="lazy"` from this above-the-fold image or adding `fetchpriority="high"`, and resizing the project covers.
- **Decision:** the change was **retained**.
