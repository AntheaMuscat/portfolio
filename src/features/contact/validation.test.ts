import { describe, expect, it } from 'vitest'
import { validateContactForm, type ContactFormValues } from './validation'

const valid: ContactFormValues = {
  name: 'Maria Borg',
  email: 'maria@example.com',
  subject: 'Project enquiry',
  message: 'Hello, I would like to talk about a project.',
}

describe('validateContactForm', () => {
  it('returns no errors for valid values', () => {
    expect(validateContactForm(valid)).toEqual({})
  })

  it('requires every field', () => {
    const errors = validateContactForm({ name: '', email: '', subject: '', message: '' })
    expect(Object.keys(errors)).toEqual(['name', 'email', 'subject', 'message'])
  })

  it('rejects an email address without a domain', () => {
    expect(validateContactForm({ ...valid, email: 'maria@' }).email).toMatch(/valid email/i)
  })

  it('ignores spaces around the values', () => {
    expect(validateContactForm({ ...valid, name: '   ' }).name).toBe('Please enter your name')
  })

  it('enforces the message length limits', () => {
    expect(validateContactForm({ ...valid, message: 'Too short' }).message).toMatch(/at least 10/)
    expect(validateContactForm({ ...valid, message: 'a'.repeat(2001) }).message).toMatch(/under 2000/)
  })
})
