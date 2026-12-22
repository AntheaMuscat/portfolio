import { Fragment } from 'react'
import { Box, Typography } from '@mui/material'
import { Token } from '../../components/Syntax'
import { useIsCodeView } from '../../hooks/useIsCodeView'
import { drawKeyframes, rise } from '../../styles/animations'
import { syntax } from '../../styles/syntax'
import { fonts } from '../../styles/theme'
import HeroVisual from './HeroVisual'

const stack = ['React', 'TypeScript', 'Redux Toolkit', 'React Router', 'Vitest', 'Storybook']

function HomeHero() {
  const isCode = useIsCodeView()

  return (
    <Box
      component="section"
      aria-label="Introduction"
      sx={{
        minHeight: { md: 600 },
        py: { xs: 6, md: 6 },
        display: 'grid',
        gridTemplateColumns: { md: 'minmax(0, 1.25fr) minmax(0, 1fr)' },
        alignItems: 'center',
        gap: { xs: 6, md: 6 },
      }}
    >
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3.25 }}>
      <Typography
        sx={{
          ...rise(0),
          fontFamily: isCode ? fonts.mono : fonts.serif,
          fontStyle: isCode ? 'normal' : 'italic',
          fontSize: isCode ? 16 : 20,
          color: isCode ? syntax.comment : 'text.secondary',
        }}
      >
        {isCode ? '// src/pages/HomePage.tsx' : 'Anthea Muscat · Front-end developer'}
      </Typography>

      {isCode ? (
        <Typography
          variant="h1"
          sx={{ ...rise(0.1), fontSize: { xs: 'clamp(40px, 7.4vw, 108px)', md: 'clamp(40px, 4.6vw, 68px)' }, fontWeight: 800, lineHeight: 0.98, letterSpacing: '-0.07em' }}
        >
          &lt;<Token kind="tag">Hero</Token>
          <br />
          &nbsp;&nbsp;<Token kind="attr">name</Token>=<Token kind="string">{'"Anthea"'}</Token> /&gt;
        </Typography>
      ) : (
        <Typography
          variant="h1"
          sx={{ ...rise(0.1), fontSize: { xs: 'clamp(48px, 8.5vw, 128px)', md: 'clamp(56px, 7.2vw, 112px)' }, fontWeight: 350, lineHeight: 0.86, letterSpacing: '-0.045em' }}
        >
          Thoughtful{' '}
          <Box component="em" sx={{ position: 'relative', display: 'inline-block', fontWeight: 500 }}>
            interfaces,
            <Box
              component="svg"
              aria-hidden="true"
              viewBox="0 0 360 30"
              preserveAspectRatio="none"
              sx={{ position: 'absolute', left: 0, bottom: -6, width: '100%', height: 22 }}
            >
              <Box
                component="path"
                pathLength={1}
                d="M4 20 C 60 6, 120 30, 180 14 S 300 26, 356 8"
                sx={{
                  fill: 'none',
                  stroke: (theme) => theme.palette.primary.main,
                  strokeWidth: 5,
                  strokeLinecap: 'round',
                  strokeDasharray: 1,
                  strokeDashoffset: 1,
                  animation: `${drawKeyframes} 1s 0.8s ease forwards`,
                  '@media (prefers-reduced-motion: reduce)': { animation: 'none', strokeDashoffset: 0 },
                }}
              />
            </Box>
          </Box>
          <br />
          built{' '}
          <Box component="em" sx={{ fontWeight: 500, color: 'primary.main' }}>
            well.
          </Box>
        </Typography>
      )}

      {isCode ? (
        <Box
          component="pre"
          sx={{ ...rise(0.25), m: 0, maxWidth: 560, fontFamily: fonts.mono, fontSize: 15, lineHeight: 1.8, color: syntax.plain, whiteSpace: 'pre-wrap' }}
        >
          <Token kind="keyword">const</Token> stack = [
          {stack.map((item, index) => (
            <Fragment key={item}>
              {index > 0 && ', '}
              <Token kind="string">{`'${item}'`}</Token>
            </Fragment>
          ))}
          ]{'\n'}
          <Token kind="comment">{'// Accessible, tested and performance-checked.'}</Token>
        </Box>
      ) : (
        <Typography sx={{ ...rise(0.25), maxWidth: 520, fontSize: 19, lineHeight: 1.6 }} color="text.secondary">
          Junior software developer and Creative Computing student, building accessible, well-tested web applications with React and
          TypeScript. I bring a designer’s eye to engineering, from sketches and prototypes through to
          production code.
        </Typography>
      )}
      </Box>

      <HeroVisual />
    </Box>
  )
}

export default HomeHero