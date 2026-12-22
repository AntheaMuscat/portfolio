import type { ReactElement, ReactNode } from 'react'
import { ThemeProvider } from '@mui/material'
import { render } from '@testing-library/react'
import { Provider } from 'react-redux'
import { MemoryRouter } from 'react-router-dom'
import { makeStore, type RootState } from '../app/store'
import { createAppTheme } from '../styles/theme'

interface Options {
  preloadedState?: Partial<RootState>
  route?: string // starting URL for components that need a router
  withRouter?: boolean
}

// Renders a component with a fresh Redux store and the Craft (light) theme, like the real app does
export function renderWithProviders(ui: ReactElement, { preloadedState, route = '/', withRouter = true }: Options = {}) {
  const store = makeStore(preloadedState)

  function Wrapper({ children }: { children: ReactNode }) {
    const content = <ThemeProvider theme={createAppTheme('light')}>{children}</ThemeProvider>
    return (
      <Provider store={store}>
        {withRouter ? <MemoryRouter initialEntries={[route]}>{content}</MemoryRouter> : content}
      </Provider>
    )
  }

  return { store, ...render(ui, { wrapper: Wrapper }) }
}
