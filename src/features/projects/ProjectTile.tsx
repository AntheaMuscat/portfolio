import { Link as RouterLink } from 'react-router-dom'
import { Box, Link as MuiLink, Typography } from '@mui/material'
import CodeBlock from '../../components/CodeBlock'
import { Prop, Token } from '../../components/Syntax'
import { useIsCodeView } from '../../hooks/useIsCodeView'
import { fonts } from '../../styles/theme'
import type { Project } from './types'

function ProjectTile({ project }: { project: Project }) {
  const isCode = useIsCodeView()
  const path = `/projects/${project.id}`

  return (
    <MuiLink
      component={RouterLink}
      to={path}
      underline="none"
      color="inherit"
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: 1.75,
        transition: 'transform .35s cubic-bezier(.2,.8,.2,1)',
        '&:hover': { transform: 'translateY(-6px) rotate(-0.6deg)' },
        '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
      }}
    >
      {isCode ? (
        <CodeBlock sx={{ height: 300 }}>
          &lt;<Token kind="tag">ProjectCard</Token>
          {'\n'}
          <Prop name="id" value={project.id} />
          <Prop name="to" value={path} />
          <Prop name="year" value={String(project.year)} />
          /&gt;
        </CodeBlock>
      ) : (
        <Box
          aria-hidden="true"
          sx={{ height: 300, bgcolor: 'background.paper', display: 'grid', placeItems: 'center', color: 'text.secondary', fontSize: 13 }}
        >
          [ {project.title} cover ]
        </Box>
      )}
      <Typography
        component="h3"
        sx={{
          fontFamily: isCode ? fonts.mono : fonts.serif,
          fontSize: isCode ? 24 : 30,
          fontWeight: isCode ? 700 : 400,
          letterSpacing: isCode ? '-0.05em' : '-0.02em',
          lineHeight: 1,
        }}
      >
        {isCode ? project.id : project.title}
      </Typography>
      <Typography
        sx={{
          fontFamily: isCode ? fonts.mono : fonts.serif,
          fontStyle: isCode ? 'normal' : 'italic',
          fontSize: isCode ? 14 : 17,
        }}
        color="text.secondary"
      >
        {isCode ? project.tech.join(' · ') : project.summary}
      </Typography>
    </MuiLink>
  )
}

export default ProjectTile