import { Outlet } from 'react-router-dom'
import { Typography } from '@mui/material'
   import { useEffect } from 'react'
import { useAppDispatch } from '../app/hooks'
import { fetchProjects } from '../features/projects/projectsSlice'




function ProjectsLayout() {

const dispatch = useAppDispatch()

useEffect(() => {
  void dispatch(fetchProjects())
}, [dispatch])
  return (
    <section aria-labelledby="projects-heading">
      <Typography id="projects-heading" variant="h3" component="h1">
        Projects
      </Typography>
      <Outlet />
    </section>
  )
}

export default ProjectsLayout