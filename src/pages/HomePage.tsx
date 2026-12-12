import { Typography } from '@mui/material'
import { usePageTitle } from '../hooks/usePageTitle'



function HomePage() {
  usePageTitle('Home')
  return <Typography variant="h3" component="h1">Home</Typography>
}

export default HomePage