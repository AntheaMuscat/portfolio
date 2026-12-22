import type { ReactNode } from 'react'
import { Box, type SxProps, type Theme } from '@mui/material'
import { fonts } from '../styles/theme'

interface CodeBlockProps {
  children: ReactNode
  sx?: SxProps<Theme>
}

function CodeBlock({ children, sx = [] }: CodeBlockProps) {
  return (
    <Box
      component="pre"
      aria-hidden="true"
      sx={[
        {
          m: 0,
          p: 3,
          bgcolor: 'background.paper',
          border: 1,
          borderColor: 'divider',
          borderRadius: 1,
          fontFamily: fonts.mono,
          fontSize: 14,
          lineHeight: 1.75,
          color: 'text.primary',
          overflow: 'hidden',
          whiteSpace: 'pre-wrap',
        },
        // MUI's documented way to merge a caller's sx with the defaults. Array.isArray types it as any[]
        // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      {children}
    </Box>
  )
}

export default CodeBlock