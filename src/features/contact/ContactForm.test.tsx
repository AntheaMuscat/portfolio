import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { renderWithProviders } from '../../test/renderWithProviders'
import ContactForm from './ContactForm'
import { sendContactMessage } from './contactApi'

// Replace the real network call, so tests never send an email
vi.mock('./contactApi', () => ({ sendContactMessage: vi.fn() }))
const mockedSend = vi.mocked(sendContactMessage)

async function fillInForm(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText(/^name/i), 'Maria Borg')
  await user.type(screen.getByLabelText(/^email/i), 'maria@example.com')
  await user.type(screen.getByLabelText(/^subject/i), 'Project enquiry')
  await user.type(screen.getByLabelText(/^message/i), 'Hello, I would like to talk about a project.')
}

describe('ContactForm', () => {
  beforeEach(() => {
    mockedSend.mockReset()
  })

  it('shows an error for every empty field and focuses the first one', async () => {
    const user = userEvent.setup()
    renderWithProviders(<ContactForm />, { withRouter: false })

    await user.click(screen.getByRole('button', { name: /send message/i }))

    expect(screen.getByText('Please enter your name')).toBeInTheDocument()
    expect(screen.getByText('Please enter your email address')).toBeInTheDocument()
    expect(screen.getByText('Please enter a subject')).toBeInTheDocument()
    expect(screen.getByText('Please enter a message')).toBeInTheDocument()
    expect(screen.getByLabelText(/^name/i)).toHaveFocus()
    expect(screen.getByLabelText(/^name/i)).toHaveAttribute('aria-invalid', 'true')
    expect(mockedSend).not.toHaveBeenCalled()
  })

  it('clears an error as soon as the field is fixed', async () => {
    const user = userEvent.setup()
    renderWithProviders(<ContactForm />, { withRouter: false })

    await user.click(screen.getByRole('button', { name: /send message/i }))
    await user.type(screen.getByLabelText(/^name/i), 'Maria')

    expect(screen.queryByText('Please enter your name')).not.toBeInTheDocument()
  })

  it('sends valid values, shows a success message and empties the form', async () => {
    mockedSend.mockResolvedValue()
    const user = userEvent.setup()
    const { store } = renderWithProviders(<ContactForm />, { withRouter: false })

    await fillInForm(user)
    await user.click(screen.getByRole('button', { name: /send message/i }))

    expect(await screen.findByText(/your message has been sent/i)).toBeInTheDocument()
    expect(mockedSend).toHaveBeenCalledWith({
      name: 'Maria Borg',
      email: 'maria@example.com',
      subject: 'Project enquiry',
      message: 'Hello, I would like to talk about a project.',
    })
    expect(screen.getByLabelText(/^name/i)).toHaveValue('')
    expect(store.getState().contact.status).toBe('succeeded')
  })

  it('shows the error message when sending fails', async () => {
    mockedSend.mockRejectedValue(new Error('Could not reach the server.'))
    const user = userEvent.setup()
    renderWithProviders(<ContactForm />, { withRouter: false })

    await fillInForm(user)
    await user.click(screen.getByRole('button', { name: /send message/i }))

    expect(await screen.findByText('Could not reach the server.')).toBeInTheDocument()
    // The values stay, so the visitor doesn't have to type them again
    expect(screen.getByLabelText(/^name/i)).toHaveValue('Maria Borg')
  })
})
