import IconButton from '@mui/material/IconButton'
import DarkModeIcon from '@mui/icons-material/DarkMode'
import LightModeIcon from '@mui/icons-material/LightMode'
import { useAppDispatch, useAppSelector } from '../../app/hooks'
import { selectThemeMode, toggleTheme } from './uiSlice'

function ThemeToggle() {
  const mode = useAppSelector(selectThemeMode)
  const dispatch = useAppDispatch()
  const nextMode = mode === 'light' ? 'dark' : 'light'

  return (
    <IconButton
      onClick={() => dispatch(toggleTheme())}
      aria-label={`Switch to ${nextMode} mode`}
      color="inherit"
    >
      {mode === 'light' ? <DarkModeIcon /> : <LightModeIcon />}
    </IconButton>
  )
}

export default ThemeToggle