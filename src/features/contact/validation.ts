export interface ContactFormValues {
  name: string
  email: string
  subject: string
  message: string
}

export type ContactField = keyof ContactFormValues

export type ContactFormErrors = Partial<Record<ContactField, string>>

// The order fields appear in, so focus goes to the first invalid one
export const CONTACT_FIELDS: ContactField[] = ['name', 'email', 'subject', 'message']

export const MESSAGE_MIN = 10
export const MESSAGE_MAX = 2000

export const EMPTY_CONTACT_FORM: ContactFormValues = { name: '', email: '', subject: '', message: '' }

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {}
  const name = values.name.trim()
  const email = values.email.trim()
  const subject = values.subject.trim()
  const message = values.message.trim()

  if (!name) errors.name = 'Please enter your name'
  else if (name.length < 2) errors.name = 'Name must be at least 2 characters'

  if (!email) errors.email = 'Please enter your email address'
  else if (!EMAIL_PATTERN.test(email)) errors.email = 'Please enter a valid email address, like name@example.com'

  if (!subject) errors.subject = 'Please enter a subject'
  else if (subject.length > 120) errors.subject = 'Subject must be under 120 characters'

  if (!message) errors.message = 'Please enter a message'
  else if (message.length < MESSAGE_MIN) errors.message = `Message must be at least ${MESSAGE_MIN} characters`
  else if (message.length > MESSAGE_MAX) errors.message = `Message must be under ${MESSAGE_MAX} characters`

  return errors
}
