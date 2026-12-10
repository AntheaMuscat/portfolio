import { createTheme } from '@mui/material/styles'
import type { ThemeMode } from '../features/theme/uiSlice'

export function createAppTheme(mode: ThemeMode) {
  return createTheme({
    palette: {
      mode,
      ...(mode === 'light'
        ? { background: { default: '#faf7f2', paper: '#ffffff' } }
        : { background: { default: '#16161a', paper: '#1f1f24' } }),
    },
  })
}