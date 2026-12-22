import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from '../../app/store'

export type ThemeMode = 'light' | 'dark'

// The command palette has a 'closing' step so it can play its exit animation before it unmounts
export type PaletteState = 'closed' | 'open' | 'closing'

interface UiState {
  mode: ThemeMode // which side is active: light = Craft, dark = Code
  split: number // how much of the screen the Code side covers, 0 to 100
  palette: PaletteState
}

export const THEME_STORAGE_KEY = 'theme-mode'

function getInitialMode(): ThemeMode {
  const saved = localStorage.getItem(THEME_STORAGE_KEY)
  if (saved === 'light' || saved === 'dark') return saved
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

const initialState: UiState = {
  mode: getInitialMode(),
  split: 50,
  palette: 'closed',
}

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    // The theme toggle: switch side and show it full screen
    toggleTheme(state) {
      state.mode = state.mode === 'light' ? 'dark' : 'light'
      state.split = state.mode === 'dark' ? 100 : 0
    },
    // Make one side active without moving the divider
    setTheme(state, action: PayloadAction<ThemeMode>) {
      state.mode = action.payload
    },
    // Move the divider; whichever side covers more becomes active
    setSplit(state, action: PayloadAction<number>) {
      const value = Math.round(Math.max(0, Math.min(100, action.payload)))
      state.split = value
      if (value > 50) state.mode = 'dark'
      if (value < 50) state.mode = 'light'
    },
    paletteOpened(state) {
      state.palette = 'open'
    },
    // Starts the exit animation; the palette dispatches paletteClosed when it has finished
    paletteClosing(state) {
      if (state.palette === 'open') state.palette = 'closing'
    },
    paletteClosed(state) {
      state.palette = 'closed'
    },
  },
})

export const { toggleTheme, setTheme, setSplit, paletteOpened, paletteClosing, paletteClosed } = uiSlice.actions
export const selectThemeMode = (state: RootState) => state.ui.mode
export const selectSplit = (state: RootState) => state.ui.split
export const selectPalette = (state: RootState) => state.ui.palette
export default uiSlice.reducer