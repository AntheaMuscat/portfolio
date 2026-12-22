import { useId } from 'react'
import { Box, Typography } from '@mui/material'
import ArrowLink from '../../components/ArrowLink'
import CodeBlock from '../../components/CodeBlock'
import { Prop, Token } from '../../components/Syntax'
import { useIsCodeView } from '../../hooks/useIsCodeView'
import { syntax } from '../../styles/syntax'
import { fonts } from '../../styles/theme'
import robotPhoto from '../../assets/firstglobal2023robot.webp'

function FirstGlobalFeature() {
  const isCode = useIsCodeView()
  const headingId = useId()

  return (
    <Box
      component="section"
      aria-labelledby={headingId}
      sx={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center', py: 8 }}
    >
      {isCode ? (
        <CodeBlock sx={{ flex: '0 1 380px', height: 440 }}>
          &lt;<Token kind="tag">FeatureBanner</Token>
          {'\n'}
          <Prop name="project" value="first-global" />
          <Prop name="image" value="first-global.jpg" />
          <Prop name="loading" value="lazy" />
          /&gt;{'\n\n'}
          <Token kind="comment">{'// rendered lazily with\n// React.lazy + Suspense'}</Token>
        </CodeBlock>
      ) : (
        <Box
          component="img"
          src={robotPhoto}
          alt="Team Malta's robot at FIRST Global 2023, with a luzzu-painted front panel"
          width={963}
          height={1280}
          loading="lazy"
          decoding="async"
          sx={{
            flex: '0 1 380px',
            width: '100%',
            maxWidth: 380,
            height: 440,
            objectFit: 'cover',
            objectPosition: 'center 55%',
            transform: 'rotate(-2deg)',
            boxShadow: (theme) => `14px 14px 0 ${theme.palette.primary.main}`,
          }}
        />
      )}

      <Box sx={{ flex: '999 1 420px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: 2.25 }}>
        <Typography
          sx={{
            fontFamily: isCode ? fonts.mono : fonts.serif,
            fontStyle: isCode ? 'normal' : 'italic',
            fontSize: isCode ? 15 : 20,
            color: isCode ? syntax.comment : 'primary.main',
          }}
        >
          {isCode ? '// competitions.ts' : 'International robotics competition'}
        </Typography>
        <Typography
          id={headingId}
          variant="h2"
          sx={{
            fontSize: isCode ? 'clamp(40px, 6vw, 64px)' : 'clamp(56px, 8vw, 84px)',
            fontWeight: isCode ? 800 : 350,
            lineHeight: isCode ? 1 : 0.9,
            letterSpacing: isCode ? '-0.07em' : '-0.04em',
          }}
        >
          {isCode ? (
            <>
              rank <Token kind="string">=</Token> 4/191
            </>
          ) : (
            <>
              4th of <Box component="em" sx={{ fontWeight: 500 }}>191.</Box>
            </>
          )}
        </Typography>
        {isCode ? (
          <Typography sx={{ fontFamily: fonts.mono, fontSize: 15, lineHeight: 1.8, color: syntax.plain }}>
            <Token kind="attr">role</Token>: <Token kind="string">{'"lead_programmer"'}</Token>,{' '}
            <Token kind="attr">years</Token>: [2023, 2024], <Token kind="attr">alsoDesigned</Token>:{' '}
            <Token kind="string">{'"team apparel"'}</Token>
          </Typography>
        ) : (
          <Typography sx={{ fontSize: 18, lineHeight: 1.65 }} color="text.secondary">
            Placed 4th of 191 national teams with Team Malta at the FIRST Global Challenge 2023 in Singapore.
            I served as Lead Programmer in 2023 and again in 2024 in Greece, and designed the team’s apparel.
          </Typography>
        )}
        <ArrowLink to="/about">{isCode ? "navigate('/about')" : 'more about my experience'}</ArrowLink>
      </Box>
    </Box>
  )
}

export default FirstGlobalFeature