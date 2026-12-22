import { definePreview } from '@storybook/react-vite'
import addonA11y from '@storybook/addon-a11y'
import addonDocs from '@storybook/addon-docs'
import {ThemeProvider} from '@mui/material/styles'
import CSSBaseline from '@mui/material/CssBaseline'
import { Provider } from 'react-redux'
import { MemoryRouter } from 'react-router-dom'
import { makeStore } from '../src/app/store'
import {createAppTheme} from '../src/styles/theme'

import '@fontsource-variable/fraunces'
import '@fontsource-variable/inter'
import '@fontsource-variable/jetbrains-mono'



export default definePreview({
  addons: [addonA11y(), addonDocs()],
  globalTypes: {
    theme: {
      description: 'Craft or Code side',
      toolbar: { title: 'Theme', icon: 'mirror', items: ['light', 'dark'], dynamicTitle: true },
    },
  },
  initialGlobals: { theme: 'light' },
  decorators: [
    (Story, context) => {
      const store = makeStore()
      const theme = createAppTheme(context.globals.theme)
      return (
        <Provider store={store}>
          <MemoryRouter>
            <ThemeProvider theme={theme}>
              <CSSBaseline />
              <Story />
            </ThemeProvider>
          </MemoryRouter>
        </Provider>
      )
    },
  ],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
})
