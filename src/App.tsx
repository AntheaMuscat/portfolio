import { CssBaseline, ThemeProvider } from '@mui/material'
import { RouterProvider } from 'react-router-dom'
import { useAppSelector } from './app/hooks'
import { router } from './app/Router'
import { selectThemeMode } from './features/theme/uiSlice'
import { createAppTheme } from './styles/theme'

function App() {
  const mode = useAppSelector(selectThemeMode)

  return (
    <ThemeProvider theme={createAppTheme(mode)}>
      <CssBaseline />
      <RouterProvider router={router} />
    </ThemeProvider>
  )
}

export default App