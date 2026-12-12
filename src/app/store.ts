import { configureStore } from '@reduxjs/toolkit'
import uiReducer, { THEME_STORAGE_KEY } from '../features/theme/uiSlice'
import contactReducer from '../features/contact/contactSlice'
import projectsReducer from '../features/projects/projectsSlice'


export const store = configureStore({
  reducer: {
    ui: uiReducer,
    contact: contactReducer,
      projects: projectsReducer,
  },
})

// Save the theme whenever it changes, so it survives a page reload
let savedMode = store.getState().ui.mode
store.subscribe(() => {
  const { mode } = store.getState().ui
  if (mode !== savedMode) {
    savedMode = mode
    localStorage.setItem(THEME_STORAGE_KEY, mode)
  }
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch