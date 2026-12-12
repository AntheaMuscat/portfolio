import { Link as RouterLink, useParams } from 'react-router-dom'
import { Button, Typography } from '@mui/material'
import { useAppSelector } from '../app/hooks'
import PageLoader from '../components/PageLoader'
import { usePageTitle } from '../hooks/usePageTitle'
import { selectProjectById, selectProjectsStatus } from '../features/projects/projectsSlice'



function ProjectDetailPage() {
  const { projectId = '' } = useParams<{ projectId: string }>()
  const status = useAppSelector(selectProjectsStatus)
  const project = useAppSelector((state) => selectProjectById(state, projectId))
  usePageTitle(project?.title ?? 'Project')

  if (status === 'idle' || status === 'loading') return <PageLoader />

  if (!project) {
    return (
      <>
        <Typography variant="h4" component="h2">Project not found</Typography>
        <Button component={RouterLink} to="/projects">Back to all projects</Button>
      </>
    )
  }

  return (
    <article>
      <Typography variant="h4" component="h2" gutterBottom>
        {project.title}
      </Typography>
      <Typography sx={{ mb: 2 }}>{project.summary}</Typography>
      <Typography sx={{ mb: 3 }}>Built with: {project.tech.join(', ')}</Typography>
      <Button component={RouterLink} to="/projects">Back to all projects</Button>
    </article>
  )
}

export default ProjectDetailPage