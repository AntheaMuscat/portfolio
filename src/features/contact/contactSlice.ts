import { createSlice } from '@reduxjs/toolkit'
import { createAppAsyncThunk } from '../../app/hooks'
import type { RootState } from '../../app/store'
import { sendContactMessage } from './contactApi'
import type { ContactFormValues } from './validation'

export type ContactStatus = 'idle' | 'submitting' | 'succeeded' | 'failed'

interface ContactState {
  status: ContactStatus
  error: string | null
}

const initialState: ContactState = {
  status: 'idle',
  error: null,
}

export const submitContactForm = createAppAsyncThunk(
  'contact/submit',
  async (values: ContactFormValues, { rejectWithValue }) => {
    try {
      await sendContactMessage(values)
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Something went wrong')
    }
  },
)

const contactSlice = createSlice({
  name: 'contact',
  initialState,
  reducers: {
    resetContactStatus(state) {
      state.status = 'idle'
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(submitContactForm.pending, (state) => {
        state.status = 'submitting'
        state.error = null
      })
      .addCase(submitContactForm.fulfilled, (state) => {
        state.status = 'succeeded'
      })
      .addCase(submitContactForm.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload ?? 'Something went wrong'
      })
  },
})

export const { resetContactStatus } = contactSlice.actions
export const selectContactStatus = (state: RootState) => state.contact.status
export const selectContactError = (state: RootState) => state.contact.error
export default contactSlice.reducer