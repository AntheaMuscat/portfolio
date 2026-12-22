import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { createAppAsyncThunk } from '../../app/hooks'
import type { RootState } from '../../app/store'
import type { Project, ProjectCategory } from './types'

export type SortOption = 'newest' | 'oldest' | 'title'

interface ProjectsState {
  items: Project[]
  status: 'idle' | 'loading' | 'succeeded' | 'failed'
  error: string | null
  selectedId: string | null // the project open on the detail page
  filters: {
    category: ProjectCategory | 'all'
    sortBy: SortOption
  }
}

const initialState: ProjectsState = {
  items: [],
  status: 'idle',
  error: null,
  selectedId: null,
  filters: { category: 'all', sortBy: 'newest' },
}

export const fetchProjects = createAppAsyncThunk(
  'projects/fetchProjects',
  async (_, { rejectWithValue }) => {
    const response = await fetch('/data/projects.json')
    if (!response.ok) {
      return rejectWithValue(`Could not load projects (error ${response.status})`)
    }
    return (await response.json()) as Project[]
  },
  {
    condition: (_, { getState }) => {
      const { status } = getState().projects
      return status !== 'loading' && status !== 'succeeded'
    },
  },
)

const projectsSlice = createSlice({
  name: 'projects',
  initialState,
  reducers: {
    setCategoryFilter(state, action: PayloadAction<ProjectCategory | 'all'>) {
      state.filters.category = action.payload
    },
    setSortBy(state, action: PayloadAction<SortOption>) {
      state.filters.sortBy = action.payload
    },
    // Set from the /projects/:projectId route; null when leaving the detail page
    projectSelected(state, action: PayloadAction<string | null>) {
      state.selectedId = action.payload
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProjects.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchProjects.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.items = action.payload
      })
      .addCase(fetchProjects.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload ?? action.error.message ?? 'Something went wrong'
      })
  },
})

export const { setCategoryFilter, setSortBy, projectSelected } = projectsSlice.actions

export const selectAllProjects = (state: RootState) => state.projects.items
export const selectProjectsStatus = (state: RootState) => state.projects.status
export const selectProjectsError = (state: RootState) => state.projects.error
export const selectProjectFilters = (state: RootState) => state.projects.filters
export const selectSelectedProject = (state: RootState) =>
  state.projects.items.find((project) => project.id === state.projects.selectedId)
export const selectProjectById = (state: RootState, id: string) =>
  state.projects.items.find((project) => project.id === id)

export default projectsSlice.reducer