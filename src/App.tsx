import { Container, CssBaseline, ThemeProvider, Typography } from '@mui/material'
import { useAppSelector } from './app/hooks'
import { selectThemeMode } from './features/theme/uiSlice'
import ThemeToggle from './features/theme/ThemeToggle'
import { createAppTheme } from './styles/theme'

function App() {
  const mode = useAppSelector(selectThemeMode)

  return (
    <ThemeProvider theme={createAppTheme(mode)}>
      <CssBaseline />
      <Container component="main">
        <Typography variant="h1">Portfolio</Typography>
        <ThemeToggle />
      </Container>
    </ThemeProvider>
  )
}

export default App