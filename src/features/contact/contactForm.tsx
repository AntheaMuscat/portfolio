import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react'
import { useAppDispatch, useAppSelector } from '../../app/hooks'
import ContactFormView from './ContactFormView'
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

  useEffect(() => {
    return () => {
      dispatch(resetContactStatus())
    }
  }, [dispatch])

  function handleChange(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const field = event.target.name as keyof ContactFormValues
    const { value } = event.target
    setValues((previous) => ({ ...previous, [field]: value }))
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
      document.getElementById(`contact-${firstInvalid}`)?.focus()
      return
    }

    const result = await dispatch(submitContactForm(values))
    if (submitContactForm.fulfilled.match(result)) {
      setValues(EMPTY_FORM)
    }
  }

  return (
    <ContactFormView
      values={values}
      errors={errors}
      status={status}
      submitError={submitError}
      onChange={handleChange}
      onSubmit={(event) => void handleSubmit(event)}
    />
  )
}

export default ContactForm