import { configureStore } from '@reduxjs/toolkit'
import uiReducer from '../features/theme/uiSlice'
import contactReducer from '../features/contact/contactSlice'
import projectsReducer from '../features/projects/projectsSlice'

export const store = configureStore({
  reducer: {
    ui: uiReducer,
    contact: contactReducer,
      projects: projectsReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch