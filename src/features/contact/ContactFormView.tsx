import { useId, type ChangeEvent, type FocusEvent, type FormEvent } from 'react'
import { Alert, Box, Button, CircularProgress, TextField, Typography } from '@mui/material'
import { useIsCodeView } from '../../hooks/useIsCodeView'
import { syntax } from '../../styles/syntax'
import { fonts } from '../../styles/theme'
import type { ContactStatus } from './contactSlice'
import { MESSAGE_MAX, type ContactField, type ContactFormErrors, type ContactFormValues } from './validation'

interface FieldConfig {
  name: ContactField
  label: string
  type?: string
  autoComplete?: string
  multiline?: boolean
  wide?: boolean
}

const FIELDS: FieldConfig[] = [
  { name: 'name', label: 'Name', autoComplete: 'name' },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
  { name: 'subject', label: 'Subject', wide: true },
  { name: 'message', label: 'Message', multiline: true, wide: true },
]

export interface ContactFormViewProps {
  values: ContactFormValues
  errors: ContactFormErrors
  status: ContactStatus
  submitError: string | null
  onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void
  onBlur: (event: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => void
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
}

// Presentational: draws the form from props and reports events upwards. No Redux in here
function ContactFormView({ values, errors, status, submitError, onChange, onBlur, onSubmit }: ContactFormViewProps) {
  const isCode = useIsCodeView()
  const baseId = useId() // unique per copy of the form, so the two panes never share ids
  const isSubmitting = status === 'submitting'

  return (
    <Box component="form" noValidate onSubmit={onSubmit} aria-busy={isSubmitting}>
      {/* Live regions: screen readers announce these when they appear */}
      <Box role="status" sx={{ mb: status === 'succeeded' ? 3 : 0 }}>
        {status === 'succeeded' && (
          <Alert severity="success" variant="outlined">
            Thank you, your message has been sent. I will reply to the email address you gave.
          </Alert>
        )}
      </Box>
      <Box role="alert" sx={{ mb: status === 'failed' ? 3 : 0 }}>
        {status === 'failed' && (
          <Alert severity="error" variant="outlined">
            {submitError}
          </Alert>
        )}
      </Box>

      <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { sm: '1fr 1fr' } }}>
        {FIELDS.map((field) => {
          const id = `${baseId}-${field.name}`
          const error = errors[field.name]
          const counter = field.multiline ? `${values.message.length} / ${MESSAGE_MAX} characters` : undefined

          return (
            <TextField
              key={field.name}
              id={id}
              name={field.name}
              label={isCode ? `${field.name}:` : field.label}
              type={field.type}
              autoComplete={field.autoComplete}
              multiline={field.multiline}
              minRows={field.multiline ? 7 : undefined}
              value={values[field.name]}
              onChange={onChange}
              onBlur={onBlur}
              error={Boolean(error)}
              helperText={error ?? counter ?? ' '}
              required
              fullWidth
              slotProps={{
                htmlInput: {
                  readOnly: isSubmitting,
                  maxLength: field.multiline ? MESSAGE_MAX : undefined,
                  'aria-invalid': Boolean(error),
                },
              }}
              sx={{
                gridColumn: field.wide ? '1 / -1' : undefined,
                '& .MuiInputBase-input': { fontFamily: isCode ? fonts.mono : fonts.sans, fontSize: 17 },
                '& .MuiInputLabel-root': { fontFamily: isCode ? fonts.mono : fonts.sans },
              }}
            />
          )
        })}
      </Box>

      {/* Honeypot: hidden from people and screen readers, but bots that fill every field will tick it */}
      <Box component="input" type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" sx={{ display: 'none' }} />

      <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 3, mt: 2 }}>
        <Button
          type="submit"
          variant="contained"
          disableElevation
          disabled={isSubmitting}
          startIcon={isSubmitting ? <CircularProgress size={18} color="inherit" /> : undefined}
          sx={{
            minHeight: 56,
            px: 3.5,
            fontFamily: isCode ? fonts.mono : fonts.serif,
            fontStyle: isCode ? 'normal' : 'italic',
            fontWeight: isCode ? 700 : 400,
            fontSize: isCode ? 15 : 20,
            textTransform: 'none',
            bgcolor: isCode ? 'primary.main' : 'text.primary',
            color: 'background.default',
            '&:hover': { bgcolor: isCode ? 'primary.dark' : 'text.secondary' },
          }}
        >
          {isSubmitting ? 'Sending…' : isCode ? 'await send()' : 'Send message'}
        </Button>
        <Typography
          sx={{
            fontSize: 14,
            fontFamily: isCode ? fonts.mono : fonts.sans,
            color: isCode ? syntax.comment : 'text.secondary',
            maxWidth: 360,
          }}
        >
          {isCode ? '// ' : ''}Your details are only used to reply to your message.
        </Typography>
      </Box>
    </Box>
  )
}

export default ContactFormView
