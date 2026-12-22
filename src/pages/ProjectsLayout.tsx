import { useEffect } from 'react'
import { Outlet } from 'react-router-dom'
import { useAppDispatch } from '../app/hooks'
import { fetchProjects } from '../features/projects/projectsSlice'

// Parent route for /projects and /projects/:projectId.
// It loads the project data once, then renders whichever child page matches the URL.
// Each child page has its own <h1>, so this layout adds no heading of its own.
function ProjectsLayout() {
  const dispatch = useAppDispatch()

  useEffect(() => {
    void dispatch(fetchProjects())
  }, [dispatch])

  return <Outlet />
}

export default ProjectsLayout
