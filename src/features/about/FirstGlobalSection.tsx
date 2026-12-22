import { useId } from 'react'
import { Box, Typography } from '@mui/material'
import robotPhoto from '../../assets/firstglobal2023robot.webp'
import CodeBlock from '../../components/CodeBlock'
import SectionHeading from '../../components/SectionHeading'
import { Prop, Token } from '../../components/Syntax'
import { useIsCodeView } from '../../hooks/useIsCodeView'
import { syntax } from '../../styles/syntax'
import { fonts } from '../../styles/theme'
import { competition } from './aboutData'

// Shared look for gallery photos and videos. On the Code side the frame around them carries the border
const mediaSx = {
  display: 'block',
  width: '100%',
  height: 'auto',
}

function FirstGlobalSection() {
  const isCode = useIsCodeView()
  const headingId = useId()

  return (
    <Box component="section" aria-labelledby={headingId} sx={{ mb: 12 }}>
      <SectionHeading id={headingId} title="FIRST Global Challenge" codeTitle="competitions.firstGlobal" />

      <Box sx={{ display: 'grid', gap: 6, gridTemplateColumns: { md: '380px 1fr' }, alignItems: 'start' }}>
        {isCode ? (
          <CodeBlock sx={{ minHeight: 440 }}>
            &lt;<Token kind="tag">TeamPhoto</Token>
            {'\n'}
            <Prop name="team" value="malta" />
            <Prop name="event" value="first-global-2023" />
            <Prop name="loading" value="lazy" />
            /&gt;
          </CodeBlock>
        ) : (
          <Box
            component="img"
            src={robotPhoto}
            alt="Team Malta's robot on the purple competition field at FIRST Global 2023"
            width={963}
            height={1280}
            loading="lazy"
            decoding="async"
            sx={{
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

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <Typography sx={{ fontSize: 19, lineHeight: 1.7, maxWidth: 680 }}>
            FIRST Global is an international robotics competition where a team from each country designs,
            builds and programs a robot for a new game every year. I represented Malta as the team’s Lead
            Programmer for two seasons.
          </Typography>

          <Box component="dl" sx={{ m: 0, display: 'grid', gap: 3, gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' }}>
            {competition.stats.map((stat) => (
              // dt comes first in the HTML (required); column-reverse shows the big number on top
              <Box key={stat.label} sx={{ display: 'flex', flexDirection: 'column-reverse', gap: 1 }}>
                <Typography component="dt" sx={{ fontSize: 15, color: isCode ? syntax.comment : 'text.secondary' }}>
                  {stat.label}
                </Typography>
                <Typography
                  component="dd"
                  sx={{
                    m: 0,
                    fontFamily: isCode ? fonts.mono : fonts.serif,
                    fontSize: isCode ? 'clamp(28px, 4vw, 44px)' : 'clamp(36px, 5vw, 60px)',
                    fontWeight: isCode ? 800 : 400,
                    lineHeight: 1,
                    color: 'primary.main',
                  }}
                >
                  {stat.value}
                </Typography>
              </Box>
            ))}
          </Box>

          <Box component="ol" sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gap: 3 }}>
            {competition.seasons.map((season) => (
              <Box component="li" key={season.year} sx={{ borderTop: 1, borderColor: isCode ? 'divider' : 'text.primary', pt: 2 }}>
                <Typography
                  component="h3"
                  sx={{ fontFamily: isCode ? fonts.mono : fonts.serif, fontSize: isCode ? 18 : 24, mb: 1 }}
                >
                  {season.year} · {season.place}
                </Typography>
                <Typography sx={{ fontSize: 17, lineHeight: 1.65 }} color="text.secondary">
                  {season.text}
                </Typography>
              </Box>
            ))}
          </Box>

          <Box>
            <Typography
              component="h3"
              sx={{
                mb: 1.5,
                fontFamily: isCode ? fonts.mono : fonts.serif,
                fontStyle: isCode ? 'normal' : 'italic',
                fontSize: isCode ? 15 : 20,
                color: isCode ? syntax.comment : 'primary.main',
              }}
            >
              {isCode ? '// lessons learned' : 'What it taught me'}
            </Typography>
            <Box component="ul" sx={{ m: 0, pl: 2.5, display: 'grid', gap: 1 }}>
              {competition.learned.map((item) => (
                <Typography component="li" key={item} sx={{ fontSize: 17 }}>
                  {item}
                </Typography>
              ))}
            </Box>
          </Box>
        </Box>
      </Box>

      {competition.gallery.length > 0 && (
        // CSS columns give a masonry layout: each photo keeps its own shape, so the cropped shirt photos are not cut again
        <Box
          component="ul"
          aria-label="Competition photos and videos"
          sx={{ listStyle: 'none', m: 0, mt: 6, p: 0, columns: { xs: 1, sm: 2, md: 3 }, columnGap: 3 }}
        >
          {competition.gallery.map((item) => (
            <Box component="li" key={item.src} sx={{ breakInside: 'avoid', mb: 3 }}>
              {/* On the Code side each item looks like a file open in an editor tab */}
              <Box
                component="figure"
                sx={
                  isCode
                    ? { m: 0, border: 1, borderColor: 'divider', borderRadius: 1, overflow: 'hidden', bgcolor: 'background.paper' }
                    : { m: 0 }
                }
              >
                {isCode && (
                  // Decorative only: the caption below already describes the item, so screen readers skip the filename
                  <Box aria-hidden="true" sx={{ display: 'flex', borderBottom: 1, borderColor: 'divider' }}>
                    <Box
                      sx={{
                        px: 1.5,
                        py: 0.75,
                        fontFamily: fonts.mono,
                        fontSize: 12,
                        color: 'text.primary',
                        borderBottom: 2,
                        borderColor: 'primary.main',
                        mb: '-1px',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {item.src.split('/').pop()}
                    </Box>
                  </Box>
                )}
                {item.kind === 'video' ? (
                  // No sound in the clips, so no captions track is needed. preload="none" downloads nothing until play
                  <Box
                    component="video"
                    src={item.src}
                    poster={item.poster}
                    width={item.width}
                    height={item.height}
                    aria-label={item.alt}
                    controls
                    muted
                    playsInline
                    preload="none"
                    sx={mediaSx}
                  />
                ) : (
                  <Box
                    component="img"
                    src={item.src}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    loading="lazy"
                    decoding="async"
                    sx={mediaSx}
                  />
                )}
                <Typography
                  component="figcaption"
                  sx={{
                    mt: isCode ? 0 : 1,
                    px: isCode ? 1.5 : 0,
                    py: isCode ? 1 : 0,
                    fontFamily: isCode ? fonts.mono : fonts.serif,
                    fontStyle: isCode ? 'normal' : 'italic',
                    fontSize: isCode ? 13 : 16,
                    color: isCode ? syntax.comment : 'text.secondary',
                  }}
                >
                  {isCode ? `// ${item.caption}` : item.caption}
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>
      )}
    </Box>
  )
}

export default FirstGlobalSection
