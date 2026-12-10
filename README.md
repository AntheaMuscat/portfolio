# Anthea Muscat: Professional Portfolio

A responsive, accessible portfolio built with React, TypeScript and Redux Toolkit for ITMSD-606-2311 Advanced Front-End Development. It showcases Anthea's projects, background and skills, and includes a working contact form.

## Live links

- Portfolio: _coming soon_
- Storybook: _coming soon_

## Tech stack

| Area             | Tools                                                                    |
| ---------------- | ------------------------------------------------------------------------ |
| Framework        | React [REACT VERSION], TypeScript                                        |
| Build tool       | Vite [VITE VERSION] with `@vitejs/plugin-react-swc` [SWC PLUGIN VERSION] |
| State management | Redux Toolkit 2.16.0, React Redux 9.3.1                                  |
| Routing          | React Router 7.18.7 (`react-router-dom`)                                 |
| UI               | Material UI 9.6.0, Emotion                                               |
| Testing          | Vitest 5.1.2, React Testing Library 16.3.3, jest-dom                     |
| Component docs   | Storybook 11.0.4 (docs, a11y and Vitest addons)                          |

## Getting started

```bash
npm install
npm run dev          # start the dev server at http://localhost:5173
npm run storybook    # start Storybook
npm run build        # production build
npm run preview      # preview the production build
```

## Build configuration

### Versions

Recorded with `npm ls react react-dom vite @vitejs/plugin-react-swc`:

- React: [VERSION]
- React DOM: [VERSION]
- Vite: [VERSION]
- @vitejs/plugin-react-swc: [VERSION]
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

## Project structure

_To be added: feature-based folder layout and the reasoning behind it._

## Testing

_To be added: unit, component and integration testing approach, Storybook stories, and how to run the tests._

## Performance

See [docs/performance-log.md](docs/performance-log.md) for the Task 7 case studies, measurements and profiler captures.

## Accessibility

_To be added._

## Security

_To be added._
