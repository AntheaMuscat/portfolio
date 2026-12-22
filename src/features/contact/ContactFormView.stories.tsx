import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import ContactFormView from './ContactFormView'
import { EMPTY_CONTACT_FORM } from './validation'

const filled = {
  name: 'Maria Borg',
  email: 'maria@example.com',
  subject: 'Project enquiry',
  message: 'Hello, I would like to talk about a project.',
}

const meta = preview.meta({
  title: 'Contact/ContactFormView',
  component: ContactFormView,
  args: {
    values: EMPTY_CONTACT_FORM,
    errors: {},
    status: 'idle',
    submitError: null,
    // fn() records each call in the Actions tab instead of doing anything
    onChange: fn(),
    onBlur: fn(),
    // stop the form reloading the Storybook page
    onSubmit: fn((event) => event.preventDefault()),
  },
})

export const Empty = meta.story()

// what visitors see after pressing Send with bad input
export const WithErrors = meta.story({
  args: {
    values: { ...filled, email: 'maria@' },
    errors: { email: 'Please enter a valid email address, like name@example.com' },
  },
})

// Loading/disabled state: fields read-only, button shows a spinner
export const Submitting = meta.story({
  args: { values: filled, status: 'submitting' },
})

// Success state
export const Sent = meta.story({
  args: { status: 'succeeded' },
})

// Error from the server
export const Failed = meta.story({
  args: { values: filled, status: 'failed', submitError: 'Could not reach the server. Please try again.' },
})

// Responsive: the same form on a small phone, where name and email stack
export const Mobile = meta.story({
  globals: { viewport: { value: 'mobile1', isRotated: false } },
})