import { memo } from 'react'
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
          <Prop name="cover" value={project.cover.split('/').pop() ?? ''} />
          /&gt;
        </CodeBlock>
      ) : (
        <Box
          component="img"
          src={project.cover}
          alt=""
          width={1200}
          height={900}
          loading="lazy"
          decoding="async"
          sx={{ display: 'block', width: '100%', height: 300, objectFit: 'cover', objectPosition: 'top' }}
        />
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

export default memo(ProjectTile)