import { createTheme } from '@mui/material/styles'
import type { ThemeMode } from '../features/theme/uiSlice'

// Craft = light mode, Code = dark mode (colours from the Code / Craft mockup)
const palettes = {
  light: {
    background: '#EDE7DC',
    paper: '#E4DCCD',
    text: '#1D1A16',
    textSecondary: '#5E554A',
    primary: '#2F5D50',
    divider: 'rgba(29, 26, 22, 0.2)',
  },
  dark: {
    background: '#0D1015',
    paper: '#151A22',
    text: '#E6E3DD',
    textSecondary: '#A3ABB7',
    primary: '#E2A13B',
    divider: '#262C36',
  },
}

export const fonts = {
  serif: '"Fraunces Variable", Georgia, serif',
  sans: '"Inter Variable", system-ui, sans-serif',
  mono: '"JetBrains Mono Variable", Consolas, monospace',
}

export function createAppTheme(mode: ThemeMode) {
  const colors = palettes[mode]
  const headingFont = mode === 'light' ? fonts.serif : fonts.mono

  return createTheme({
    palette: {
      mode,
      primary: { main: colors.primary },
      background: { default: colors.background, paper: colors.paper },
      text: { primary: colors.text, secondary: colors.textSecondary },
      divider: colors.divider,
    },
    shape: { borderRadius: 6 },
    typography: {
      fontFamily: fonts.sans,
      h1: { fontFamily: headingFont, fontWeight: 400, letterSpacing: '-0.04em' },
      h2: { fontFamily: headingFont, fontWeight: 400, letterSpacing: '-0.03em' },
      h3: { fontFamily: headingFont, fontWeight: 400, letterSpacing: '-0.03em' },
      h4: { fontFamily: headingFont, fontWeight: 500 },
      h5: { fontFamily: headingFont, fontWeight: 500 },
      h6: { fontFamily: headingFont, fontWeight: 500 },
      overline: { fontFamily: fonts.mono, letterSpacing: '0.08em' },
      button: { textTransform: 'none', fontWeight: 600, fontFamily: mode === 'dark' ? fonts.mono : fonts.sans },
    },
    components: {
      MuiAppBar: {
        styleOverrides: {
          root: {
            backgroundColor: colors.background,
            borderBottom: `1px solid ${colors.divider}`,
          },
        },
      },
      MuiButton: {
        styleOverrides: { root: { borderRadius: 999 } },
      },
      MuiCard: {
        styleOverrides: { root: { backgroundColor: colors.paper } },
      },
      MuiCssBaseline: {
        styleOverrides: {
          ':focus-visible': { outline: `2px solid ${colors.primary}`, outlineOffset: 3 },
          // Page transitions (React Router's viewTransition): the old page fades up and out, the new one rises in.
          // The whole page is animated as one snapshot, so the Code/Craft split stays intact during the transition
          '@keyframes page-out': { to: { opacity: 0, transform: 'translateY(-10px)' } },
          '@keyframes page-in': { from: { opacity: 0, transform: 'translateY(14px)' } },
          '::view-transition-old(root)': { animation: '0.2s ease-in both page-out' },
          '::view-transition-new(root)': { animation: '0.38s cubic-bezier(.2,.8,.2,1) 0.06s both page-in' },
          '@media (prefers-reduced-motion: reduce)': {
            '::view-transition-old(root), ::view-transition-new(root)': { animation: 'none' },
          },
        },
      },
    },
  })
}