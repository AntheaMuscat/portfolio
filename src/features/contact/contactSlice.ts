import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { createAppAsyncThunk } from '../../app/hooks'
import type { RootState } from '../../app/store'
import { sendContactMessage } from './contactApi'
import {
  EMPTY_CONTACT_FORM,
  validateContactForm,
  type ContactField,
  type ContactFormErrors,
  type ContactFormValues,
} from './validation'

export type ContactStatus = 'idle' | 'submitting' | 'succeeded' | 'failed'

// The values live in Redux, not useState: the page is rendered twice (Craft and Code panes),
// so both copies of the form must read and write the same data
interface ContactState {
  values: ContactFormValues
  errors: ContactFormErrors
  status: ContactStatus
  error: string | null
}

const initialState: ContactState = {
  values: EMPTY_CONTACT_FORM,
  errors: {},
  status: 'idle',
  error: null,
}

interface SubmitArgs {
  values: ContactFormValues
  botcheck: boolean // hidden "honeypot" checkbox: people never tick it, spam bots often do
}

export const submitContactForm = createAppAsyncThunk(
  'contact/submit',
  async ({ values, botcheck }: SubmitArgs, { rejectWithValue }) => {
    if (botcheck) return // pretend it worked so the bot learns nothing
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
    fieldChanged(state, action: PayloadAction<{ field: ContactField; value: string }>) {
      const { field, value } = action.payload
      state.values[field] = value
      // Once a field shows an error, re-check it as the user types so the error clears as soon as it is fixed
      if (state.errors[field]) {
        state.errors[field] = validateContactForm(state.values)[field]
      }
      if (state.status === 'succeeded' || state.status === 'failed') {
        state.status = 'idle'
        state.error = null
      }
    },
    fieldBlurred(state, action: PayloadAction<ContactField>) {
      const field = action.payload
      // Only check fields the user has typed in, so tabbing through an empty form shows no errors
      if (state.values[field].trim()) {
        state.errors[field] = validateContactForm(state.values)[field]
      }
    },
    errorsSet(state, action: PayloadAction<ContactFormErrors>) {
      state.errors = action.payload
    },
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
        state.values = EMPTY_CONTACT_FORM
        state.errors = {}
      })
      .addCase(submitContactForm.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload ?? 'Something went wrong'
      })
  },
})

export const { fieldChanged, fieldBlurred, errorsSet, resetContactStatus } = contactSlice.actions
export const selectContactValues = (state: RootState) => state.contact.values
export const selectContactErrors = (state: RootState) => state.contact.errors
export const selectContactStatus = (state: RootState) => state.contact.status
export const selectContactError = (state: RootState) => state.contact.error
export default contactSlice.reducer
