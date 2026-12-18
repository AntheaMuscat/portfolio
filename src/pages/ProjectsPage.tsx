import type { ReactNode } from 'react'
import { Alert, Box, Button, Typography } from '@mui/material'
import { useAppDispatch, useAppSelector } from '../app/hooks'
import PageHeader from '../components/PageHeader'
import PageLoader from '../components/PageLoader'
import { Token } from '../components/Syntax'
import ProjectFilters from '../features/projects/ProjectFilters'
import ProjectTile from '../features/projects/ProjectTile'
import {
  fetchProjects,
  selectAllProjects,
  selectProjectFilters,
  selectProjectsError,
  selectProjectsStatus,
  setCategoryFilter,
  setSortBy,
} from '../features/projects/projectsSlice'
import { useIsCodeView } from '../hooks/useIsCodeView'
import { usePageTitle } from '../hooks/usePageTitle'
import { syntax } from '../styles/syntax'
import { fonts } from '../styles/theme'

function ProjectsPage() {
  usePageTitle('Projects')
  const dispatch = useAppDispatch()
  const isCode = useIsCodeView()
  const projects = useAppSelector(selectAllProjects)
  const status = useAppSelector(selectProjectsStatus)
  const error = useAppSelector(selectProjectsError)
  const { category, sortBy } = useAppSelector(selectProjectFilters)

  // Filtered on every render for now: this is the Task 7 baseline to profile
  const visibleProjects = projects
    .filter((project) => category === 'all' || project.category === category)
    .sort((a, b) => {
      if (sortBy === 'title') return a.title.localeCompare(b.title)
      return sortBy === 'newest' ? b.year - a.year : a.year - b.year
    })

  let content: ReactNode
  if (status === 'failed') {
    content = (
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
  } else if (status !== 'succeeded') {
    content = <PageLoader />
  } else {
    content = (
      <>
        <ProjectFilters
          category={category}
          sortBy={sortBy}
          onCategoryChange={(value) => dispatch(setCategoryFilter(value))}
          onSortChange={(value) => dispatch(setSortBy(value))}
        />

        <Typography role="status" variant="body2" color="text.secondary" sx={{ mb: 5 }}>
          Showing {visibleProjects.length} of {projects.length} projects
        </Typography>

        {visibleProjects.length === 0 ? (
          <Typography>No projects in this category yet.</Typography>
        ) : (
          <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(320px, 100%), 1fr))', gap: '44px 28px' }}>
            {visibleProjects.map((project) => (
              <ProjectTile key={project.id} project={project} />
            ))}
          </Box>
        )}

        {isCode && (
          <Typography aria-hidden="true" sx={{ mt: 4, fontFamily: fonts.mono, fontSize: 13, color: syntax.comment }}>
            {'// filtered and sorted from the Redux store with useAppSelector'}
          </Typography>
        )}
      </>
    )
  }

  return (
    <>
      <PageHeader
        eyebrow="Selected projects across web, mobile and 3D"
        codeEyebrow="// src/pages/ProjectsPage.tsx"
        title={
          <>
            The{' '}
            <Box component="em" sx={{ fontWeight: 500, color: 'primary.main' }}>
              work.
            </Box>
          </>
        }
        codeTitle={
          <>
            &lt;<Token kind="tag">Work</Token> <Token kind="attr">n</Token>={`{${visibleProjects.length}}`} /&gt;
          </>
        }
      />
      {content}
    </>
  )
}

export default ProjectsPage