import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from '../../app/store'

export type ThemeMode = 'light' | 'dark'
export type SplitView = 'code' | 'half' | 'craft'

interface UiState {
  mode: ThemeMode
  splitView: SplitView
}

export const THEME_STORAGE_KEY = 'theme-mode'

function getInitialMode(): ThemeMode {
  const saved = localStorage.getItem(THEME_STORAGE_KEY)
  if (saved === 'light' || saved === 'dark') return saved
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

const initialState: UiState = {
  mode: getInitialMode(),
  splitView: 'half',
}

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleTheme(state) {
      state.mode = state.mode === 'light' ? 'dark' : 'light'
    },
    setTheme(state, action: PayloadAction<ThemeMode>) {
      state.mode = action.payload
    },
    setSplitView(state, action: PayloadAction<SplitView>) {
      state.splitView = action.payload
    },
  },
})

export const { toggleTheme, setTheme, setSplitView } = uiSlice.actions
export const selectThemeMode = (state: RootState) => state.ui.mode
export const selectSplitView = (state: RootState) => state.ui.splitView
export default uiSlice.reducer