import type { ChangeEvent, FormEvent } from 'react'
import { Alert, Box, Button, CircularProgress, Stack, TextField } from '@mui/material'
import type { ContactStatus } from './contactSlice'
import type { ContactFormErrors, ContactFormValues } from './validation'

interface FieldConfig {
  name: keyof ContactFormValues
  label: string
  type?: string
  autoComplete?: string
  multiline?: boolean
}

const FIELDS: FieldConfig[] = [
  { name: 'name', label: 'Name', autoComplete: 'name' },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
  { name: 'subject', label: 'Subject' },
  { name: 'message', label: 'Message', multiline: true },
]

export interface ContactFormViewProps {
  values: ContactFormValues
  errors: ContactFormErrors
  status: ContactStatus
  submitError: string | null
  onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
}

function ContactFormView({
  values,
  errors,
  status,
  submitError,
  onChange,
  onSubmit,
}: ContactFormViewProps) {
  const isSubmitting = status === 'submitting'

  return (
    <Box component="form" noValidate onSubmit={onSubmit}>
      <Stack spacing={2} sx={{ maxWidth: 600 }}>
        {status === 'succeeded' && (
          <Alert severity="success">Thanks, your message has been sent!</Alert>
        )}
        {status === 'failed' && <Alert severity="error">{submitError}</Alert>}

        {FIELDS.map((field) => (
          <TextField
            key={field.name}
            id={`contact-${field.name}`}
            name={field.name}
            label={field.label}
            type={field.type}
            autoComplete={field.autoComplete}
            multiline={field.multiline}
            minRows={field.multiline ? 5 : undefined}
            value={values[field.name]}
            onChange={onChange}
            error={Boolean(errors[field.name])}
            helperText={errors[field.name]}
            disabled={isSubmitting}
            required
          />
        ))}

        <Button
          type="submit"
          variant="contained"
          disabled={isSubmitting}
          startIcon={isSubmitting ? <CircularProgress size={18} color="inherit" /> : undefined}
          sx={{ alignSelf: 'flex-start' }}
        >
          {isSubmitting ? 'Sending…' : 'Send message'}
        </Button>
      </Stack>
    </Box>
  )
}

export default ContactFormView