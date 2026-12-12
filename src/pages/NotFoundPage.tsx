import { Typography } from '@mui/material'
import { usePageTitle } from '../hooks/usePageTitle'



function NotFoundPage() {
  usePageTitle('Not Found')
  return <Typography variant="h3" component="h1">Not Found</Typography>
}

export default NotFoundPage