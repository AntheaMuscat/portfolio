import type { ReactNode } from 'react'
import { Box } from '@mui/material'
import { Token } from '../../components/Syntax'
import { useIsCodeView } from '../../hooks/useIsCodeView'
import { rise } from '../../styles/animations'
import { syntax } from '../../styles/syntax'
import { fonts } from '../../styles/theme'

// Decorative only (hidden from screen readers): three app screens from Anthea's Figma prototypes,
// fanned out like phones on a desk. The full projects are on the Work page under UI/UX
const phones = [
  { src: '/images/designs/hero-culinary.webp', width: 450, height: 950, sx: { left: '0%', top: '12%', rotate: '-8deg', zIndex: 1 }, delay: 0.45 },
  { src: '/images/designs/hero-style-savvy.webp', width: 450, height: 951, sx: { right: '0%', top: '12%', rotate: '8deg', zIndex: 1 }, delay: 0.6 },
  { src: '/images/designs/hero-parkguide.webp', width: 450, height: 948, sx: { left: '29%', top: '0%', rotate: '0deg', zIndex: 2 }, delay: 0.3 },
]

function CraftCollage() {
  return (
    <Box>
      <Box sx={{ position: 'relative', width: '100%', aspectRatio: '1 / 0.98' }}>
        {phones.map((phone) => (
          <Box
            key={phone.src}
            component="img"
            src={phone.src}
            alt=""
            width={phone.width}
            height={phone.height}
            decoding="async"
            sx={{
              position: 'absolute',
              width: '42%',
              height: 'auto',
              filter: 'drop-shadow(0 22px 30px rgba(29, 26, 22, 0.28))',
              ...phone.sx,
              ...rise(phone.delay),
            }}
          />
        ))}
      </Box>
      <Box sx={{ mt: 2, textAlign: 'center', fontFamily: fonts.serif, fontStyle: 'italic', fontSize: 16, color: 'text.secondary' }}>
        App designs from my Figma prototypes
      </Box>
    </Box>
  )
}

const lines: ReactNode[] = [
  <>
    <Token kind="keyword">import</Token> {'{ useAppSelector }'} <Token kind="keyword">from</Token>{' '}
    <Token kind="string">'./hooks'</Token>
  </>,
  '',
  <>
    <Token kind="keyword">export function</Token> <Token kind="tag">Portfolio</Token>() {'{'}
  </>,
  <>
    {'  '}
    <Token kind="keyword">const</Token> work = <Token kind="tag">useAppSelector</Token>(selectWork)
  </>,
  <>
    {'  '}
    <Token kind="keyword">const</Token> mode = <Token kind="tag">useAppSelector</Token>(selectMode)
  </>,
  '',
  <>
    {'  '}
    <Token kind="keyword">return</Token> (
  </>,
  <>
    {'    '}&lt;<Token kind="tag">Layout</Token> <Token kind="attr">mode</Token>={'{'}mode{'}'}&gt;
  </>,
  <>
    {'      '}&lt;<Token kind="tag">Hero</Token> <Token kind="attr">name</Token>=<Token kind="string">"Anthea"</Token> /&gt;
  </>,
  <>
    {'      '}&lt;<Token kind="tag">Gallery</Token> <Token kind="attr">items</Token>={'{'}work{'}'} /&gt;
  </>,
  <>
    {'      '}&lt;<Token kind="tag">ContactForm</Token> /&gt;
  </>,
  <>
    {'    '}&lt;/<Token kind="tag">Layout</Token>&gt;
  </>,
  '  )',
  '}',
]

function CodeEditor() {
  return (
    <Box
      sx={{
        ...rise(0.35),
        width: '100%',
        border: 1,
        borderColor: 'divider',
        borderRadius: 2,
        overflow: 'hidden',
        bgcolor: 'background.paper',
        boxShadow: '0 24px 60px rgba(0, 0, 0, 0.45)',
        fontFamily: fonts.mono,
      }}
    >
      {/* Title bar with window dots and the open file's tab */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, px: 2, borderBottom: 1, borderColor: 'divider' }}>
        <Box sx={{ display: 'flex', gap: 0.75 }}>
          {['#E06C5F', '#E2A13B', '#9BD39B'].map((colour) => (
            <Box key={colour} sx={{ width: 11, height: 11, borderRadius: '50%', bgcolor: colour, opacity: 0.85 }} />
          ))}
        </Box>
        <Box sx={{ py: 1.25, px: 1.5, fontSize: 13, borderBottom: 2, borderColor: 'primary.main', mb: '-1px' }}>
          Portfolio.tsx
        </Box>
      </Box>

      <Box sx={{ display: 'grid', gridTemplateColumns: 'auto 1fr', py: 2, fontSize: 13, lineHeight: 1.9 }}>
        {lines.map((line, index) => (
          // The lines never change order, so the index is a stable key here
          <Box key={index} sx={{ display: 'contents' }}>
            <Box sx={{ px: 2, textAlign: 'right', color: syntax.comment, opacity: 0.6, userSelect: 'none' }}>
              {index + 1}
            </Box>
            <Box sx={{ pr: 2, whiteSpace: 'pre', color: syntax.plain, overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {line}
            </Box>
          </Box>
        ))}
      </Box>

      {/* Status bar */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          px: 2,
          py: 0.75,
          fontSize: 12,
          color: 'background.default',
          bgcolor: 'primary.main',
        }}
      >
        <span>main</span>
        <span>TypeScript JSX · UTF-8</span>
      </Box>
    </Box>
  )
}

function HeroVisual() {
  const isCode = useIsCodeView()
  return (
    <Box aria-hidden="true" sx={{ display: { xs: 'none', md: 'block' }, width: '100%', maxWidth: 520, justifySelf: 'end' }}>
      {isCode ? <CodeEditor /> : <CraftCollage />}
    </Box>
  )
}

export default HeroVisual
