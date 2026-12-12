import { Typography } from '@mui/material'
import { usePageTitle } from '../hooks/usePageTitle'




function AboutPage() {
  usePageTitle('About')
  return <Typography variant="h3" component="h1">About</Typography>
}

export default AboutPage