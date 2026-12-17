import type { ReactNode } from 'react'
import { Box } from '@mui/material'
import { syntax } from '../styles/syntax'

interface TokenProps {
  kind: keyof typeof syntax
  children: ReactNode
}

export function Token({ kind, children }: TokenProps) {
  return (
    <Box component="span" sx={{ color: syntax[kind] }}>
      {children}
    </Box>
  )
}

// One line of a JSX prop, like:   name="value"
export function Prop({ name, value }: { name: string; value: string }) {
  return (
    <>
      {'  '}
      <Token kind="attr">{name}</Token>=<Token kind="string">{`"${value}"`}</Token>
      {'\n'}
    </>
  )
}