import type { ContactFormValues } from './validation'

// Web3Forms turns a JSON POST into an email sent to the address the access key belongs to.
// The site is static (no server of its own), so a form service like this is what makes the form actually send.
const ENDPOINT = 'https://api.web3forms.com/submit'

interface Web3FormsResponse {
  success?: boolean
  message?: string
}

export async function sendContactMessage(values: ContactFormValues): Promise<void> {
  const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY
  if (!accessKey) {
    throw new Error('The contact form is not available right now. Please try again later.')
  }

  let response: Response
  try {
    response = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: accessKey,
        subject: `Portfolio message: ${values.subject.trim()}`,
        from_name: 'Portfolio contact form',
        name: values.name.trim(),
        email: values.email.trim(), // Web3Forms uses this as the reply-to address
        message: values.message.trim(),
      }),
    })
  } catch {
    throw new Error('Could not reach the server. Check your connection and try again.')
  }

  if (response.status === 429) {
    throw new Error('Too many messages were sent in a short time. Please wait a minute and try again.')
  }

  const data = (await response.json().catch(() => null)) as Web3FormsResponse | null
  if (!response.ok || !data?.success) {
    throw new Error('Your message could not be sent. Please try again in a moment.')
  }
}
