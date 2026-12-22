import { useEffect } from 'react'
import { Link as RouterLink, useParams } from 'react-router-dom'
import { Box, Button, Chip, Stack, Typography } from '@mui/material'
import { useAppDispatch, useAppSelector } from '../app/hooks'
import ArrowLink from '../components/ArrowLink'
import CodeBlock from '../components/CodeBlock'
import PageHeader from '../components/PageHeader'
import PageLoader from '../components/PageLoader'
import { Prop, Token } from '../components/Syntax'
import {
  projectSelected,
  selectAllProjects,
  selectProjectsStatus,
  selectSelectedProject,
} from '../features/projects/projectsSlice'
import { CATEGORY_LABELS } from '../features/projects/types'
import { useIsCodeView } from '../hooks/useIsCodeView'
import { usePageTitle } from '../hooks/usePageTitle'
import { syntax } from '../styles/syntax'
import { fonts } from '../styles/theme'
import { visuallyHidden } from '../styles/visuallyHidden'

function ProjectDetailPage() {
  const { projectId = '' } = useParams<{ projectId: string }>()
  const isCode = useIsCodeView()
  const dispatch = useAppDispatch()
  const status = useAppSelector(selectProjectsStatus)
  const projects = useAppSelector(selectAllProjects)
  const project = useAppSelector(selectSelectedProject)
  const selectedId = useAppSelector((state) => state.projects.selectedId)
  const index = projects.findIndex((item) => item.id === projectId)

  // Keep the selected project in Redux in step with the URL, and clear it when the page closes
  useEffect(() => {
    dispatch(projectSelected(projectId))
    return () => {
      dispatch(projectSelected(null))
    }
  }, [dispatch, projectId])
  usePageTitle(project?.title ?? 'Project')

  // Show the loader until the projects have arrived and the selection has caught up with the URL
  if (status === 'idle' || status === 'loading' || selectedId !== projectId) return <PageLoader />

  if (!project) {
    return (
      <Box sx={{ py: 10 }}>
        <Typography variant="h1" sx={{ fontSize: 'clamp(40px, 6vw, 72px)', mb: 3 }}>
          {isCode ? '404: project not found' : 'Project not found'}
        </Typography>
        <ArrowLink to="/projects">{isCode ? '/projects' : 'Back to all projects'}</ArrowLink>
      </Box>
    )
  }

  // The next project in the list, looping back to the first one
  const next = projects[(index + 1) % projects.length]

  const metaLabel = {
    fontFamily: isCode ? fonts.mono : fonts.serif,
    fontStyle: isCode ? 'normal' : 'italic',
    fontSize: isCode ? 13 : 16,
    color: isCode ? syntax.comment : 'text.secondary',
  }

  return (
    <article>
      <Box sx={{ pt: { xs: 2, md: 4 } }}>
        <ArrowLink to="/projects">{isCode ? 'navigate(-1)' : 'All projects'}</ArrowLink>
      </Box>

      <PageHeader
        eyebrow={`${CATEGORY_LABELS[project.category]} project, ${project.year}`}
        codeEyebrow={`// src/data/projects/${project.id}.json`}
        title={project.title}
        codeTitle={
          <>
            &lt;<Token kind="tag">Project</Token> <Token kind="attr">id</Token>=
            <Token kind="string">{`"${project.id}"`}</Token> /&gt;
          </>
        }
      />

      <Typography
        sx={{
          maxWidth: 760,
          mb: 5,
          fontFamily: isCode ? fonts.mono : fonts.serif,
          fontStyle: isCode ? 'normal' : 'italic',
          fontSize: isCode ? 16 : 24,
          lineHeight: 1.5,
          color: isCode ? syntax.plain : 'text.primary',
        }}
      >
        {isCode ? `// ${project.summary}` : project.summary}
      </Typography>

      {isCode ? (
        <CodeBlock sx={{ mb: 6, maxWidth: 900 }}>
          <Token kind="keyword">const</Token> project = &lt;<Token kind="tag">ProjectCover</Token>
          {'\n'}
          <Prop name="src" value={project.cover} />
          <Prop name="loading" value="eager" />
          /&gt;
        </CodeBlock>
      ) : (
        <Box
          component="img"
          src={project.cover}
          alt={project.coverAlt}
          width={1200}
          height={900}
          sx={{
            display: 'block',
            width: '100%',
            maxWidth: 900,
            height: 'auto',
            mb: 6,
            transform: 'rotate(-1deg)',
            boxShadow: (theme) => `12px 12px 0 ${theme.palette.primary.main}`,
          }}
        />
      )}

      <Box sx={{ display: 'grid', gap: 6, gridTemplateColumns: { md: '2fr 1fr' }, alignItems: 'start', mb: 8 }}>
        <Box>
          <Typography variant="h2" sx={{ fontSize: isCode ? 24 : 36, mb: 2 }}>
            {isCode ? 'README.md' : 'About the project'}
          </Typography>
          <Typography sx={{ fontSize: 18, lineHeight: 1.75, maxWidth: 680 }} color="text.secondary">
            {project.description}
          </Typography>

          <Stack direction="row" useFlexGap sx={{ flexWrap: 'wrap', gap: 1.5, mt: 4 }}>
            {project.demoUrl && (
              <Button
                variant="contained"
                disableElevation
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                sx={{ minHeight: 48, px: 3 }}
              >
                {isCode ? 'open(demoUrl)' : 'View live site'}
                <Box component="span" aria-hidden="true" sx={{ ml: 1 }}>
                  ↗
                </Box>
                <Box component="span" sx={visuallyHidden}>
                  (opens in a new tab)
                </Box>
              </Button>
            )}
            {project.repoUrl && (
              <Button
                variant="outlined"
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                sx={{ minHeight: 48, px: 3, color: 'text.primary', borderColor: 'text.primary' }}
              >
                {isCode ? 'git clone' : 'View code on GitHub'}
                <Box component="span" aria-hidden="true" sx={{ ml: 1 }}>
                  ↗
                </Box>
                <Box component="span" sx={visuallyHidden}>
                  (opens in a new tab)
                </Box>
              </Button>
            )}
          </Stack>
        </Box>

        <Box component="dl" sx={{ m: 0, display: 'grid', gap: 2.5 }}>
          <div>
            <Typography component="dt" sx={metaLabel}>
              {isCode ? 'year:' : 'Year'}
            </Typography>
            <Typography component="dd" sx={{ m: 0, fontSize: 18 }}>
              {project.year}
            </Typography>
          </div>
          <div>
            <Typography component="dt" sx={metaLabel}>
              {isCode ? 'category:' : 'Category'}
            </Typography>
            <Typography component="dd" sx={{ m: 0, fontSize: 18 }}>
              {CATEGORY_LABELS[project.category]}
            </Typography>
          </div>
          <div>
            <Typography component="dt" sx={[metaLabel, { mb: 1 }]}>
              {isCode ? 'stack:' : 'Built with'}
            </Typography>
            <Stack component="dd" direction="row" useFlexGap sx={{ m: 0, flexWrap: 'wrap', gap: 1 }}>
              {project.tech.map((tech) => (
                <Chip
                  key={tech}
                  label={tech}
                  variant="outlined"
                  sx={{ fontFamily: isCode ? fonts.mono : fonts.sans }}
                />
              ))}
            </Stack>
          </div>
        </Box>
      </Box>

      {next && next.id !== project.id && (
        <Box sx={{ borderTop: 1, borderColor: isCode ? 'divider' : 'text.primary', pt: 4, mb: 4 }}>
          <Typography sx={metaLabel}>{isCode ? '// next()' : 'Next project'}</Typography>
          <Typography
            component={RouterLink}
            to={`/projects/${next.id}`}
            sx={{
              display: 'inline-block',
              mt: 1,
              color: 'text.primary',
              fontFamily: isCode ? fonts.mono : fonts.serif,
              fontSize: isCode ? 'clamp(24px, 4vw, 40px)' : 'clamp(32px, 5vw, 56px)',
              fontWeight: isCode ? 700 : 400,
              letterSpacing: '-0.03em',
            }}
          >
            {isCode ? next.id : next.title} →
          </Typography>
        </Box>
      )}
    </article>
  )
}

export default ProjectDetailPage
