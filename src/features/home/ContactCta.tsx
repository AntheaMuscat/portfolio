import { useId } from 'react'
import { Link as RouterLink } from 'react-router-dom'
import { Box, Button, Typography } from '@mui/material'
import { Token } from '../../components/Syntax'
import { useIsCodeView } from '../../hooks/useIsCodeView'
import { fonts } from '../../styles/theme'

function ContactCta() {
  const isCode = useIsCodeView()
  const headingId = useId()

  return (
    <Box
      component="section"
      aria-labelledby={headingId}
      sx={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        gap: 3,
        mt: 4,
        pt: 5,
        borderTop: 1,
        borderColor: isCode ? 'divider' : 'text.primary',
      }}
    >
      <Typography
        id={headingId}
        variant="h2"
        sx={{
          fontSize: isCode ? 'clamp(44px, 6vw, 72px)' : 'clamp(56px, 8vw, 96px)',
          fontWeight: isCode ? 800 : 350,
          lineHeight: isCode ? 1 : 0.9,
          letterSpacing: isCode ? '-0.07em' : '-0.045em',
        }}
      >
        {isCode ? (
          <>
            await
            <br />
            <Token kind="tag">collaborate</Token>()
          </>
        ) : (
          <>
            Let’s work
            <br />
            <Box component="em" sx={{ fontWeight: 500, color: 'primary.main' }}>
              together.
            </Box>
          </>
        )}
      </Typography>
      <Button
        component={RouterLink}
        to="/contact"
        variant="contained"
        disableElevation
        sx={{
          minHeight: 56,
          px: 3.5,
          fontFamily: isCode ? fonts.mono : fonts.serif,
          fontStyle: isCode ? 'normal' : 'italic',
          fontWeight: isCode ? 700 : 400,
          fontSize: isCode ? 15 : 20,
          bgcolor: isCode ? 'primary.main' : 'text.primary',
          color: 'background.default',
          '&:hover': { bgcolor: isCode ? 'primary.dark' : 'text.secondary' },
        }}
      >
        {isCode ? 'POST /contact' : 'get in touch'}
      </Button>
    </Box>
  )
}

export default ContactCta