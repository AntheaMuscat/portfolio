import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react'
import { Alert, Box, Button, CircularProgress, Stack, TextField } from '@mui/material'
import { useAppDispatch, useAppSelector } from '../../app/hooks'
import {
  resetContactStatus,
  selectContactError,
  selectContactStatus,
  submitContactForm,
} from './contactSlice'
import { validateContactForm, type ContactFormErrors, type ContactFormValues } from './validation'

const EMPTY_FORM: ContactFormValues = { name: '', email: '', subject: '', message: '' }

function ContactForm() {
  const dispatch = useAppDispatch()
  const status = useAppSelector(selectContactStatus)
  const submitError = useAppSelector(selectContactError)
  const [values, setValues] = useState<ContactFormValues>(EMPTY_FORM)
  const [errors, setErrors] = useState<ContactFormErrors>({})
  const isSubmitting = status === 'submitting'

  // Reset the success/error message when the user leaves the page
  useEffect(() => {
    return () => {
      dispatch(resetContactStatus())
    }
  }, [dispatch])

  function handleChange(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const field = event.target.name as keyof ContactFormValues
    const { value } = event.target
    setValues((previous) => ({ ...previous, [field]: value }))
    // Clear a field's error as soon as the user starts fixing it
    if (errors[field]) {
      setErrors((previous) => ({ ...previous, [field]: undefined }))
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const validationErrors = validateContactForm(values)
    setErrors(validationErrors)

    const firstInvalid = Object.keys(validationErrors)[0]
    if (firstInvalid) {
      // Move keyboard and screen-reader focus to the first problem
      document.getElementById(`contact-${firstInvalid}`)?.focus()
      return
    }

    const result = await dispatch(submitContactForm(values))
    if (submitContactForm.fulfilled.match(result)) {
      setValues(EMPTY_FORM)
    }
  }

  return (
    <Box component="form" noValidate onSubmit={(event) => void handleSubmit(event)}>
      <Stack spacing={2} sx={{ maxWidth: 600 }}>
        {status === 'succeeded' && (
          <Alert severity="success">Thanks, your message has been sent!</Alert>
        )}
        {status === 'failed' && <Alert severity="error">{submitError}</Alert>}

        <TextField
          id="contact-name"
          name="name"
          label="Name"
          value={values.name}
          onChange={handleChange}
          error={Boolean(errors.name)}
          helperText={errors.name}
          autoComplete="name"
          disabled={isSubmitting}
          required
        />
        <TextField
          id="contact-email"
          name="email"
          type="email"
          label="Email"
          value={values.email}
          onChange={handleChange}
          error={Boolean(errors.email)}
          helperText={errors.email}
          autoComplete="email"
          disabled={isSubmitting}
          required
        />
        <TextField
          id="contact-subject"
          name="subject"
          label="Subject"
          value={values.subject}
          onChange={handleChange}
          error={Boolean(errors.subject)}
          helperText={errors.subject}
          disabled={isSubmitting}
          required
        />
        <TextField
          id="contact-message"
          name="message"
          label="Message"
          value={values.message}
          onChange={handleChange}
          error={Boolean(errors.message)}
          helperText={errors.message}
          disabled={isSubmitting}
          multiline
          minRows={5}
          required
        />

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

export default ContactForm