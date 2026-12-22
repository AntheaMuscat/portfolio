import { ThemeProvider } from '@mui/material'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Provider } from 'react-redux'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { makeStore } from '../app/store'
import { createAppTheme } from '../styles/theme'
import SitePane from './SitePane'

// A small router with the site's real header and navigation (SitePane) and simple stand-in pages
function renderSite(startAt = '/') {
  const router = createMemoryRouter(
    [
      {
        path: '/',
        element: <SitePane label="Craft view" inactive={false} />,
        children: [
          { index: true, element: <p>Home page content</p> },
          { path: 'about', element: <p>About page content</p> },
          { path: 'projects', element: <p>Projects page content</p> },
          { path: 'contact', element: <p>Contact page content</p> },
        ],
      },
    ],
    { initialEntries: [startAt] },
  )
  // SitePane needs the Redux store for its Search button (it opens the command palette)
  render(
    <Provider store={makeStore()}>
      <ThemeProvider theme={createAppTheme('light')}>
        <RouterProvider router={router} />
      </ThemeProvider>
    </Provider>,
  )
  return router
}

describe('SitePane navigation', () => {
  it('shows the page for the current URL and marks its link as current', () => {
    renderSite('/about')
    const nav = screen.getByRole('navigation', { name: 'Main' })

    expect(screen.getByText('About page content')).toBeInTheDocument()
    expect(within(nav).getByRole('link', { name: 'About' })).toHaveAttribute('aria-current', 'page')
    expect(within(nav).getByRole('link', { name: 'Home' })).not.toHaveAttribute('aria-current')
  })

  it('navigates when a link is clicked and moves focus to the main content', async () => {
    const user = userEvent.setup()
    const router = renderSite('/')
    const nav = screen.getByRole('navigation', { name: 'Main' })

    await user.click(within(nav).getByRole('link', { name: 'Work' }))

    expect(router.state.location.pathname).toBe('/projects')
    expect(screen.getByText('Projects page content')).toBeInTheDocument()
    expect(screen.getByRole('main')).toHaveFocus()
  })

  it('can be used with the keyboard alone', async () => {
    const user = userEvent.setup()
    const router = renderSite('/')
    const contactLink = within(screen.getByRole('navigation', { name: 'Main' })).getByRole('link', { name: 'Contact' })

    contactLink.focus()
    await user.keyboard('{Enter}')

    expect(router.state.location.pathname).toBe('/contact')
  })

  it('has a skip link that points at the main content', () => {
    renderSite('/')
    const main = screen.getByRole('main')
    expect(screen.getByRole('link', { name: /skip to main content/i })).toHaveAttribute('href', `#${main.id}`)
  })
})
