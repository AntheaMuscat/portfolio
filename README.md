# Anthea Muscat: Professional Portfolio

A responsive, accessible portfolio built with React, TypeScript and Redux Toolkit for ITMSD-606-2311 Advanced Front-End Development. It showcases Anthea's projects, background and skills, and includes a working contact form.

## Live links

- Portfolio: _coming soon_
- Storybook: _coming soon_

## Tech stack

| Area             | Tools                                                                    |
| ---------------- | ------------------------------------------------------------------------ |
| Framework        | React 19.3.1, TypeScript 6.0.3                                           |
| Build tool       | Vite 8.4.2 with `@vitejs/plugin-react-swc` 4.3.3                         |
| State management | Redux Toolkit 2.16.0, React Redux 9.3.1                                  |
| Routing          | React Router 7.18.7 (`react-router-dom`)                                 |
| UI               | Material UI 9.6.0, Emotion                                               |
| Testing          | Vitest 5.1.2, React Testing Library 16.3.3, jest-dom 8.0.0, user-event   |
| Component docs   | Storybook 11.0.4 (docs, a11y and Vitest addons)                          |

## Getting started

```bash
npm install
npm run dev          # start the dev server at http://localhost:5173
npm run storybook    # start Storybook
npm run build        # type-check and production build
npm run preview      # preview the production build at http://localhost:4173
npm test             # run the Vitest unit and component tests (watch mode)
npm run test:run     # run the tests once
npm run lint         # ESLint
```

## Build configuration

### Versions

Recorded with `npm ls react react-dom vite @vitejs/plugin-react-swc`:

- React: 19.3.1
- React DOM: 19.3.1
- Vite: 8.4.2
- @vitejs/plugin-react-swc: 4.3.3
- TypeScript: 6.0.3
- Node: 22.21.0

### React Compiler is disabled

React Compiler is **not enabled** in this project, in either the baseline or the optimised builds used for the Task 7 performance case studies.

`vite.config.ts` uses the SWC React plugin with no compiler integration:

```ts
import react from '@vitejs/plugin-react-swc'
// ...
plugins: [react()],
```

`babel-plugin-react-compiler` is not installed, which you can check with `npm ls babel-plugin-react-compiler` (it returns empty).

### Scaffolding note

The brief's setup guide uses `npx create-vite@latest portfolio -- --template react-ts-swc`. create-vite 9.4.0 no longer offers an SWC variant in its menu. Its React variants are "TypeScript", "TypeScript + React Compiler", "JavaScript" and "JavaScript + React Compiler".

The project was scaffolded with the plain **TypeScript** variant (with ESLint as the linter), avoiding the "TypeScript + React Compiler" variant, because the assessment requires the compiler to be off. The template's own README also states that React Compiler is not enabled in it.

That template uses `@vitejs/plugin-react`, which transforms code with Oxc. To match the brief's setup guide, it was replaced with `@vitejs/plugin-react-swc`, which uses SWC. Neither plugin enables React Compiler by default.

## Environment variables

The contact form sends messages through [Web3Forms](https://web3forms.com). It needs an access key, which is read from an environment variable and never committed:

```bash
# .env.local (ignored by Git through the *.local rule in .gitignore)
VITE_WEB3FORMS_ACCESS_KEY=your-access-key
```

On the hosting platform, the same variable is added in the project's environment settings.

## Project structure

The code is organised by feature, so everything that belongs to one part of the site lives together:

```
src/
  app/          store, typed hooks and the router
  components/   shared UI (Layout, SitePane, PageHeader, ArrowLink, CodeBlock, PageLoader, RouteError)
  features/     one folder per feature, each with its components, Redux slice and tests
    about/  contact/  home/  projects/  theme/
  hooks/        reusable hooks (usePageTitle, useIsCodeView)
  pages/        route-level pages, lazy-loaded by the router
  styles/       MUI theme, syntax colours, animations
  test/         Vitest setup and renderWithProviders helper
public/data/    projects.json, loaded by the fetchProjects thunk
docs/           debugging log and performance log with screenshots
```

Feature folders keep related code together and make the app easier to extend: adding a feature means adding one folder, not editing files across the whole tree. Pages stay thin and compose feature components, and shared components contain no feature-specific logic.

## Testing

- **Unit tests** (Vitest): `validation.test.ts` checks the contact form validation rules on their own.
- **Component tests** (Vitest + React Testing Library): `ContactForm.test.tsx` and `SitePane.test.tsx` render a component with a real Redux store and router (`src/test/renderWithProviders.tsx`) and interact with it the way a user would, using `user-event`.
- **Integration tests**: `ProjectsPage.test.tsx` checks that the filter buttons, the Redux projects slice and the project tiles work together, and `CommandPalette.test.tsx` checks that the keyboard shortcut, search, Redux and routing work together in the command palette.
- **Storybook**: stories for `ArrowLink`, `PageHeader`, `ContactFormView`, `ProjectFilters` and `ProjectTile` cover both themes, prop variations, form states, keyboard focus and mobile/tablet viewports. The a11y addon checks each story.

Run `npm run test:run` for the 21 Vitest tests, and `npm run storybook` to browse the stories.

Debugging with browser DevTools, React DevTools and Redux DevTools is documented in [docs/debugging.md](docs/debugging.md).

## Performance

The full evidence is in [docs/performance-log.md](docs/performance-log.md), which contains both Task 7 case studies, the measurement setup, three runs per measurement with medians, and the profiler captures and Lighthouse reports in `docs/performance/`. React Compiler was disabled for all measurements (see above).

| Case study | Change | Result (median of 3) |
| --- | --- | --- |
| Rendering | `ProjectTile` wrapped in `React.memo` (`ade9f45`) | ProjectTile renders per filter click: 8 → 0 |
| Loading | FIRST Global photo converted from PNG to resized WebP (`f88d1fa`) | Lighthouse LCP: 12.1 s → 4.6 s; score 57 → 76 |

The baseline version is tagged `v1.0-baseline`. Routes other than Home are lazy-loaded with `React.lazy()` and `Suspense`.

## Accessibility

- Semantic landmarks (`header`, `nav`, `main`, `footer`) and a logical heading order on every page.
- A skip link to the main content, and focus moves to the main content after each route change.
- The current page link uses `aria-current="page"`; toggle buttons use `aria-pressed`.
- Form fields have visible labels, invalid fields use `aria-invalid` with linked error messages, and the form status is announced through a live region.
- Everything works with the keyboard, with visible focus styles.
- Only the active Code or Craft view can be reached; the hidden one is made `inert`.
- Linting with `eslint-plugin-jsx-a11y-x`, plus the Storybook a11y addon.

### Colour contrast

Every text and background pair in both themes was checked against WCAG 2.2 AA using the WCAG relative-luminance formula: 4.5:1 for normal text, and 3:1 for focus indicators and other non-text UI.

| Theme | Pair | Ratio | Result |
| --- | --- | --- | --- |
| Craft | Text `#1D1A16` on background `#EDE7DC` | 14.08:1 | Pass |
| Craft | Secondary text `#5E554A` on card `#E4DCCD` (lowest) | 5.36:1 | Pass |
| Craft | Primary `#2F5D50` on card `#E4DCCD` (lowest) | 5.50:1 | Pass |
| Craft | Button text `#EDE7DC` on primary `#2F5D50` | 6.09:1 | Pass |
| Code | Text `#E6E3DD` on background `#0D1015` | 14.88:1 | Pass |
| Code | Secondary text `#A3ABB7` on card `#151A22` (lowest) | 7.54:1 | Pass |
| Code | Primary `#E2A13B` on card `#151A22` (lowest) | 7.81:1 | Pass |
| Code | Button text `#0D1015` on primary `#E2A13B` | 8.52:1 | Pass |
| Code | Syntax colours on card `#151A22` (lowest: comment `#7E8794`) | 4.81:1 | Pass |

The audit found two failures, both fixed in commit `1f58b22`:

| Issue | Before | After |
| --- | --- | --- |
| Focus outline on the Craft side (orange `#E2A13B` on cream) | 1.82:1 | 6.09:1 (now uses each theme's primary colour) |
| Line numbers in the home page code window (comment colour at 60% opacity) | 2.55:1 | 4.81:1 (opacity removed) |

Disabled form controls in the Craft theme use MUI's default disabled colour (2.62:1). WCAG exempts inactive controls from the contrast requirement.

## Security

- **Input validation:** all contact form fields are validated and trimmed before sending (`src/features/contact/validation.ts`), with length limits.
- **XSS protection:** React escapes all rendered text, and the code never uses `dangerouslySetInnerHTML`, `innerHTML` or `eval`.
- **Environment variables:** the Web3Forms key is kept in `.env.local`, which is not committed.
- **Spam protection:** a hidden honeypot field (`botcheck`) and Web3Forms rate limiting.
- **External links:** opened with `rel="noopener noreferrer"`.
