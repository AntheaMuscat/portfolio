import { useId } from 'react'
import { Box, Link, Typography } from '@mui/material'
import PageHeader from '../components/PageHeader'
import { Token } from '../components/Syntax'
import ContactForm from '../features/contact/ContactForm'
import { usePageTitle } from '../hooks/usePageTitle'
import { useIsCodeView } from '../hooks/useIsCodeView'
import { syntax } from '../styles/syntax'
import { fonts } from '../styles/theme'
import { visuallyHidden } from '../styles/visuallyHidden'

const details = [
  { label: 'Response time', value: 'Usually within two working days', key: 'responseTime' },
  { label: 'Based in', value: 'Malta (CET)', key: 'location' },
  { label: 'Happy to talk about', value: 'Project ideas, collaborations and questions about my work', key: 'topics' },
]

function ContactPage() {
  usePageTitle('Contact')
  const isCode = useIsCodeView()
  const formHeadingId = useId()

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        codeEyebrow="// src/pages/ContactPage.tsx"
        title={
          <>
            Let’s{' '}
            <Box component="em" sx={{ fontWeight: 500, color: 'primary.main' }}>
              talk.
            </Box>
          </>
        }
        codeTitle={
          <>
            new <Token kind="tag">Message</Token>()
          </>
        }
      />

      <Box sx={{ display: 'grid', gap: { xs: 6, md: 10 }, gridTemplateColumns: { md: '1fr 1.5fr' }, alignItems: 'start', mb: 12 }}>
        <Box component="aside" sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <Typography sx={{ fontSize: 19, lineHeight: 1.7 }}>
            Whether it is a project idea, a collaboration or a question about my work, I would be glad to hear from you.
            Fill in the form and the message comes straight to my inbox.
          </Typography>

          <Box component="dl" sx={{ m: 0, display: 'grid', gap: 2.5 }}>
            {details.map((item) => (
              <Box key={item.key} sx={{ borderTop: 1, borderColor: isCode ? 'divider' : 'text.primary', pt: 1.5 }}>
                <Typography
                  component="dt"
                  sx={{
                    fontFamily: isCode ? fonts.mono : fonts.serif,
                    fontStyle: isCode ? 'normal' : 'italic',
                    fontSize: isCode ? 14 : 17,
                    color: isCode ? syntax.attr : 'text.secondary',
                  }}
                >
                  {isCode ? `${item.key}:` : item.label}
                </Typography>
                <Typography component="dd" sx={{ m: 0, mt: 0.5, fontSize: 17, fontFamily: isCode ? fonts.mono : fonts.sans }}>
                  {item.value}
                </Typography>
              </Box>
            ))}
          </Box>

          <Link
            href="https://github.com/AntheaMuscat"
            target="_blank"
            rel="noopener noreferrer"
            sx={{
              alignSelf: 'flex-start',
              fontFamily: isCode ? fonts.mono : fonts.serif,
              fontStyle: isCode ? 'normal' : 'italic',
              fontSize: isCode ? 15 : 20,
              color: isCode ? 'primary.main' : 'text.primary',
              minHeight: 44,
              display: 'inline-flex',
              alignItems: 'center',
            }}
          >
            {isCode ? 'github.com/AntheaMuscat ↗' : 'See my code on GitHub ↗'}
            <Box component="span" sx={visuallyHidden}>
              {' '}
              (opens in a new tab)
            </Box>
          </Link>
        </Box>

        <Box component="section" aria-labelledby={formHeadingId}>
          <Typography
            id={formHeadingId}
            component="h2"
            sx={{
              mb: 3,
              fontFamily: isCode ? fonts.mono : fonts.serif,
              fontSize: isCode ? 22 : 32,
              fontWeight: isCode ? 700 : 400,
            }}
          >
            {isCode ? 'sendMessage()' : 'Send a message'}
          </Typography>
          <ContactForm />
        </Box>
      </Box>
    </>
  )
}


export default ContactPage
