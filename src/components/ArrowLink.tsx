import type { ReactNode } from 'react'
import { Link as RouterLink } from 'react-router-dom'
import { Link as MuiLink } from '@mui/material'
import { useIsCodeView } from '../hooks/useIsCodeView'
import { fonts } from '../styles/theme'

function ArrowLink({ to, children }: { to: string; children: ReactNode }) {
  const isCode = useIsCodeView()
  return (
    <MuiLink
      component={RouterLink}
      to={to}
      sx={{
        alignSelf: 'flex-start',
        fontFamily: isCode ? fonts.mono : fonts.serif,
        fontStyle: isCode ? 'normal' : 'italic',
        fontSize: isCode ? 15 : 20,
        color: isCode ? 'primary.main' : 'text.primary',
      }}
    >
      {children} →
    </MuiLink>
  )
}

export default ArrowLink