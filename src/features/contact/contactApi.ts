import type { ContactFormValues } from './validation'

export async function sendContactMessage(values: ContactFormValues): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 1200))

  if (values.message.toLowerCase().includes('fail')) {
    throw new Error('Your message could not be sent. Please try again.')
  }
}