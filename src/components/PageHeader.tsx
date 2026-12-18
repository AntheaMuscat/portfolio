import type { ReactNode } from 'react'
import { Box, Typography } from '@mui/material'
import { useIsCodeView } from '../hooks/useIsCodeView'
import { rise } from '../styles/animations'
import { syntax } from '../styles/syntax'
import { fonts } from '../styles/theme'

interface PageHeaderProps {
  eyebrow: string
  codeEyebrow: string
  title: ReactNode
  codeTitle: ReactNode
}

function PageHeader({ eyebrow, codeEyebrow, title, codeTitle }: PageHeaderProps) {
  const isCode = useIsCodeView()

  return (
    <Box sx={{ pt: { xs: 4, md: 10 }, pb: 5, display: 'flex', flexDirection: 'column', gap: 1.25 }}>
      <Typography
        sx={{
          ...rise(0),
          fontFamily: isCode ? fonts.mono : fonts.serif,
          fontStyle: isCode ? 'normal' : 'italic',
          fontSize: isCode ? 16 : 20,
          color: isCode ? syntax.comment : 'text.secondary',
        }}
      >
        {isCode ? codeEyebrow : eyebrow}
      </Typography>
      <Typography
        variant="h1"
        sx={{
          ...rise(0.1),
          fontSize: isCode ? 'clamp(40px, 7vw, 104px)' : 'clamp(56px, 9vw, 136px)',
          fontWeight: isCode ? 800 : 350,
          lineHeight: isCode ? 1 : 0.88,
          letterSpacing: isCode ? '-0.07em' : '-0.045em',
        }}
      >
        {isCode ? codeTitle : title}
      </Typography>
    </Box>
  )
}

export default PageHeader