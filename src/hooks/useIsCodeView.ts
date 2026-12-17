import { useTheme } from '@mui/material/styles'

// True when the component is drawn on the Code (dark) side
export function useIsCodeView() {
  return useTheme().palette.mode === 'dark'
}