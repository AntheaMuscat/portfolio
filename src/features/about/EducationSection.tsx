import { useId } from 'react'
import { Box, Chip, Typography } from '@mui/material'
import SectionHeading from '../../components/SectionHeading'
import { useIsCodeView } from '../../hooks/useIsCodeView'
import { syntax } from '../../styles/syntax'
import { fonts } from '../../styles/theme'
import { education } from './aboutData'

function EducationSection() {
  const isCode = useIsCodeView()
  const headingId = useId()

  return (
    <Box component="section" aria-labelledby={headingId} sx={{ mb: 12 }}>
      <SectionHeading id={headingId} title="Education" codeTitle="git log --oneline education" />

      <Box component="ol" sx={{ listStyle: 'none', m: 0, p: 0 }}>
        {education.map((item) => (
          <Box
            component="li"
            key={item.key}
            sx={{
              display: 'grid',
              gap: { xs: 1, md: 4 },
              gridTemplateColumns: { md: '160px 1fr' },
              py: 4,
              borderTop: 1,
              borderColor: isCode ? 'divider' : 'text.primary',
            }}
          >
            <Typography
              sx={{
                fontFamily: isCode ? fonts.mono : fonts.serif,
                fontStyle: isCode ? 'normal' : 'italic',
                fontSize: isCode ? 15 : 20,
                color: 'primary.main',
              }}
            >
              {item.when}
            </Typography>

            <Box>
              <Typography
                component="h3"
                sx={{ fontFamily: isCode ? fonts.mono : fonts.serif, fontSize: isCode ? 20 : 28, lineHeight: 1.2, mb: 0.5 }}
              >
                {item.title}
              </Typography>
              <Typography sx={{ fontSize: 16, color: isCode ? syntax.comment : 'text.secondary' }}>
                {item.where}
              </Typography>
              <Typography sx={{ fontSize: 15, fontWeight: 600, mt: 0.5, mb: 2.5 }}>{item.status}</Typography>

              {item.groups.map((group) => (
                <Box key={group.label} sx={{ mb: 2 }}>
                  <Typography
                    component="h4"
                    sx={{
                      mb: 1,
                      fontFamily: isCode ? fonts.mono : fonts.serif,
                      fontStyle: isCode ? 'normal' : 'italic',
                      fontSize: isCode ? 13 : 17,
                      color: isCode ? syntax.comment : 'text.secondary',
                    }}
                  >
                    {isCode ? `// ${group.label.toLowerCase()}` : group.label}
                  </Typography>
                  <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                    {group.modules.map((module) => (
                      <li key={module}>
                        <Chip
                          label={module}
                          size="small"
                          variant="outlined"
                          sx={{ fontFamily: isCode ? fonts.mono : fonts.sans }}
                        />
                      </li>
                    ))}
                  </Box>
                </Box>
              ))}
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  )
}

export default EducationSection
