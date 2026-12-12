import { Typography } from '@mui/material'
import ContactForm from '../features/contact/contactForm'
import { usePageTitle } from '../hooks/usePageTitle'



function ContactPage() {
  usePageTitle('Contact')
  return (
    <>
      <Typography variant="h3" component="h1" gutterBottom>
        Contact
      </Typography>
      <Typography sx={{ mb: 3 }}>
        Have a project in mind or want to chat? Send me a message.
      </Typography>
      <ContactForm />
    </>
  )
}

export default ContactPage