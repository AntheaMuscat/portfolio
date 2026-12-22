import { useEffect, type ChangeEvent, type FocusEvent, type FormEvent } from 'react'
import { useAppDispatch, useAppSelector } from '../../app/hooks'
import ContactFormView from './ContactFormView'
import {
  errorsSet,
  fieldBlurred,
  fieldChanged,
  resetContactStatus,
  selectContactError,
  selectContactErrors,
  selectContactStatus,
  selectContactValues,
  submitContactForm,
} from './contactSlice'
import { CONTACT_FIELDS, validateContactForm, type ContactField } from './validation'

// Container: talks to Redux and handles events. ContactFormView only draws the form
function ContactForm() {
  const dispatch = useAppDispatch()
  const values = useAppSelector(selectContactValues)
  const errors = useAppSelector(selectContactErrors)
  const status = useAppSelector(selectContactStatus)
  const submitError = useAppSelector(selectContactError)

  // Clear an old success or error message when the user leaves the page
  useEffect(() => {
    return () => {
      dispatch(resetContactStatus())
    }
  }, [dispatch])

  function handleChange(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    dispatch(fieldChanged({ field: event.target.name as ContactField, value: event.target.value }))
  }

  function handleBlur(event: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) {
    dispatch(fieldBlurred(event.target.name as ContactField))
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const validationErrors = validateContactForm(values)
    dispatch(errorsSet(validationErrors))

    // Move focus to the first invalid field. Looking it up inside this form (not by id)
    // matters because the page is rendered twice, so the same field exists in both panes
    const firstInvalid = CONTACT_FIELDS.find((field) => validationErrors[field])
    if (firstInvalid) {
      const input = form.elements.namedItem(firstInvalid)
      if (input instanceof HTMLElement) input.focus()
      return
    }

    const honeypot = form.elements.namedItem('botcheck')
    const botcheck = honeypot instanceof HTMLInputElement && honeypot.checked
    await dispatch(submitContactForm({ values, botcheck }))
  }

  return (
    <ContactFormView
      values={values}
      errors={errors}
      status={status}
      submitError={submitError}
      onChange={handleChange}
      onBlur={handleBlur}
      onSubmit={(event) => void handleSubmit(event)}
    />
  )
}

export default ContactForm
