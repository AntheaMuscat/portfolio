import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import type { RootState } from '../app/store'
import type { Project } from '../features/projects/types'
import { renderWithProviders } from '../test/renderWithProviders'
import ProjectsPage from './ProjectsPage'

function makeProject(overrides: Partial<Project>): Project {
  return {
    id: 'project',
    title: 'Project',
    summary: 'A summary.',
    category: 'web',
    tech: ['React'],
    year: 2025,
    featured: false,
    description: 'A description.',
    cover: '/images/projects/test.webp',
    coverAlt: 'A cover image',
    ...overrides,
  }
}

const projects: Project[] = [
  makeProject({ id: 'alpha', title: 'Alpha Site', category: 'web', year: 2024 }),
  makeProject({ id: 'beta', title: 'Beta App', category: 'mobile', year: 2026 }),
  makeProject({ id: 'gamma', title: 'Gamma Design', category: 'ux', year: 2025 }),
]

// Start the store as if the projects had already loaded
const loaded: Partial<RootState> = {
  projects: {
    items: projects,
    status: 'succeeded',
    error: null,
    selectedId: null,
    filters: { category: 'all', sortBy: 'newest' },
  },
}

function projectTitles() {
  return screen.getAllByRole('heading', { level: 3 }).map((heading) => heading.textContent)
}

describe('ProjectsPage (connected to Redux)', () => {
  it('lists every project from the store, newest first', () => {
    renderWithProviders(<ProjectsPage />, { preloadedState: loaded })

    expect(screen.getByRole('status')).toHaveTextContent('Showing 3 of 3 projects')
    expect(projectTitles()).toEqual(['Beta App', 'Gamma Design', 'Alpha Site'])
  })

  it('filters by category through Redux and updates the pressed button', async () => {
    const user = userEvent.setup()
    const { store } = renderWithProviders(<ProjectsPage />, { preloadedState: loaded })
    const filters = screen.getByRole('group', { name: /filter projects/i })

    await user.click(within(filters).getByRole('button', { name: 'UI/UX' }))

    expect(store.getState().projects.filters.category).toBe('ux')
    expect(within(filters).getByRole('button', { name: 'UI/UX' })).toHaveAttribute('aria-pressed', 'true')
    expect(within(filters).getByRole('button', { name: 'Everything' })).toHaveAttribute('aria-pressed', 'false')
    expect(screen.getByRole('status')).toHaveTextContent('Showing 1 of 3 projects')
    expect(projectTitles()).toEqual(['Gamma Design'])
  })

  it('shows a message when a category has no projects', async () => {
    const user = userEvent.setup()
    renderWithProviders(<ProjectsPage />, { preloadedState: loaded })

    await user.click(screen.getByRole('button', { name: 'AI' }))

    expect(screen.getByText(/no projects in this category/i)).toBeInTheDocument()
  })

  it('shows the error and a retry button when loading failed', () => {
    renderWithProviders(<ProjectsPage />, {
      preloadedState: { projects: { ...loaded.projects!, items: [], status: 'failed', error: 'Could not load projects' } },
    })

    expect(screen.getByText('Could not load projects')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Retry' })).toBeInTheDocument()
  })
})
