import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from '../../app/store'

export type ThemeMode = 'light' | 'dark'

interface UiState {
  mode: ThemeMode
}

const initialState: UiState = {
  mode: 'light',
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
  },
})

export const { toggleTheme, setTheme } = uiSlice.actions
export const selectThemeMode = (state: RootState) => state.ui.mode
export default uiSlice.reducer