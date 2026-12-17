import { useEffect, useId } from 'react'
import { Box, Typography } from '@mui/material'
import { useAppDispatch, useAppSelector } from '../../app/hooks'
import ArrowLink from '../../components/ArrowLink'
import PageLoader from '../../components/PageLoader'
import { useIsCodeView } from '../../hooks/useIsCodeView'
import ProjectTile from '../projects/ProjectTile'
import { fetchProjects, selectAllProjects, selectProjectsStatus } from '../projects/projectsSlice'

function RecentMakes() {
  const dispatch = useAppDispatch()
  const isCode = useIsCodeView()
  const headingId = useId()
  const projects = useAppSelector(selectAllProjects)
  const status = useAppSelector(selectProjectsStatus)

  useEffect(() => {
    void dispatch(fetchProjects())
  }, [dispatch])

  const featured = projects.filter((project) => project.featured).slice(0, 3)

  return (
    <Box component="section" aria-labelledby={headingId} sx={{ py: 8 }}>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, justifyContent: 'space-between', alignItems: 'baseline', mb: 3.5 }}>
        <Typography
          id={headingId}
          variant="h2"
          sx={{
            fontSize: isCode ? 'clamp(28px, 4vw, 44px)' : 'clamp(40px, 5vw, 56px)',
            fontWeight: isCode ? 800 : 350,
            letterSpacing: isCode ? '-0.07em' : '-0.03em',
          }}
        >
          {isCode ? 'projects.slice(0, 3)' : (
            <>
              Selected <Box component="em" sx={{ fontWeight: 500 }}>work</Box>
            </>
          )}
        </Typography>
        <ArrowLink to="/projects">{isCode ? '/projects' : 'view all projects'}</ArrowLink>
      </Box>

      {status === 'loading' && <PageLoader />}
      {status === 'failed' && <Typography color="text.secondary">Projects could not be loaded.</Typography>}

      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 3.5 }}>
        {featured.map((project) => (
          <ProjectTile key={project.id} project={project} />
        ))}
      </Box>
    </Box>
  )
}

export default RecentMakes