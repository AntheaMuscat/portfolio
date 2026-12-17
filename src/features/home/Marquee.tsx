import { Box } from '@mui/material'
import { useIsCodeView } from '../../hooks/useIsCodeView'
import { marqueeKeyframes } from '../../styles/animations'
import { syntax } from '../../styles/syntax'
import { fonts } from '../../styles/theme'

const craftItems = ['Interface design', 'Accessibility (WCAG 2.2)', 'Prototyping', '3D modelling', 'Graphic design']
const codeItems = ['✓ compiled', '✓ tests passed', '✓ storybook built', '✓ lighthouse checked', '✓ deployed to vercel']

function Marquee() {
  const isCode = useIsCodeView()
  const items = isCode ? codeItems : craftItems
  // The list is drawn twice so that sliding left by half loops without a jump
  const loop = [...items, ...items]

  return (
    <Box
      aria-hidden="true"
      sx={{
        height: 64,
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        whiteSpace: 'nowrap',
        borderTop: 1,
        borderBottom: 1,
        borderColor: isCode ? 'divider' : 'text.primary',
        my: 2,
      }}
    >
      <Box
        sx={{
          display: 'flex',
          flexShrink: 0,
          gap: 6,
          pr: 6,
          animation: `${marqueeKeyframes} 28s linear infinite`,
          '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
          fontFamily: isCode ? fonts.mono : fonts.serif,
          fontStyle: isCode ? 'normal' : 'italic',
          fontSize: isCode ? 14 : 22,
          color: isCode ? syntax.attr : 'text.primary',
        }}
      >
        {loop.map((item, index) => (
          <span key={`${item}-${index}`}>{isCode ? item : `${item}  ·`}</span>
        ))}
      </Box>
    </Box>
  )
}

export default Marquee