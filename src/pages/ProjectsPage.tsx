import { Alert, Button, Grid, Typography } from '@mui/material'
import { useAppDispatch, useAppSelector } from '../app/hooks'
import PageLoader from '../components/PageLoader'
import ProjectCard from '../features/projects/ProjectCard'
import ProjectFilters from '../features/projects/ProjectFilters'
import {
  fetchProjects,
  selectAllProjects,
  selectProjectFilters,
  selectProjectsError,
  selectProjectsStatus,
  setCategoryFilter,
  setSortBy,
} from '../features/projects/projectsSlice'
import { usePageTitle } from '../hooks/usePageTitle'



function ProjectsPage() {
  usePageTitle('Projects')
  const dispatch = useAppDispatch()
  const projects = useAppSelector(selectAllProjects)
  const status = useAppSelector(selectProjectsStatus)
  const error = useAppSelector(selectProjectsError)
  const { category, sortBy } = useAppSelector(selectProjectFilters)

  if (status === 'idle' || status === 'loading') return <PageLoader />

  if (status === 'failed') {
    return (
      <Alert
        severity="error"
        action={
          <Button color="inherit" onClick={() => void dispatch(fetchProjects())}>
            Retry
          </Button>
        }
      >
        {error}
      </Alert>
    )
  }

  const visibleProjects = projects
    .filter((project) => category === 'all' || project.category === category)
    .sort((a, b) => {
      if (sortBy === 'title') return a.title.localeCompare(b.title)
      return sortBy === 'newest' ? b.year - a.year : a.year - b.year
    })

  return (
    <>
      <ProjectFilters
        category={category}
        sortBy={sortBy}
        onCategoryChange={(value) => dispatch(setCategoryFilter(value))}
        onSortChange={(value) => dispatch(setSortBy(value))}
      />

      <Typography role="status" variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        Showing {visibleProjects.length} of {projects.length} projects
      </Typography>

      {visibleProjects.length === 0 ? (
        <Typography>No projects in this category yet.</Typography>
      ) : (
        <Grid container spacing={3}>
          {visibleProjects.map((project) => (
            <Grid key={project.id} size={{ xs: 12, sm: 6, md: 4 }}>
              <ProjectCard project={project} />
            </Grid>
          ))}
        </Grid>
      )}
    </>
  )
}

export default ProjectsPage