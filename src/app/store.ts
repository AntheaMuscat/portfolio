import { combineReducers, configureStore } from '@reduxjs/toolkit'
import uiReducer, { THEME_STORAGE_KEY } from '../features/theme/uiSlice'
import contactReducer from '../features/contact/contactSlice'
import projectsReducer from '../features/projects/projectsSlice'

const rootReducer = combineReducers({
  ui: uiReducer,
  contact: contactReducer,
  projects: projectsReducer,
})

export type RootState = ReturnType<typeof rootReducer>

// A factory, so tests can create a fresh store with their own starting state
export function makeStore(preloadedState?: Partial<RootState>) {
  return configureStore({ reducer: rootReducer, preloadedState })
}

export const store = makeStore()

// Save the theme whenever it changes, so it survives a page reload
let savedMode = store.getState().ui.mode
store.subscribe(() => {
  const { mode } = store.getState().ui
  if (mode !== savedMode) {
    savedMode = mode
    localStorage.setItem(THEME_STORAGE_KEY, mode)
  }
})

export type AppStore = ReturnType<typeof makeStore>
export type AppDispatch = AppStore['dispatch']
