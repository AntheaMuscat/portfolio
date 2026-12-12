import { Link as RouterLink } from 'react-router-dom'
import { Box, Button, Typography } from '@mui/material'

function RouterError() {
  return (
    <Box role="alert" sx={{ p: 4, textAlign: 'center' }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Something went wrong
      </Typography>
      <Typography sx={{ mb: 3 }}>
        This page failed to load. Check your connection and try again.
      </Typography>
      <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
        <Button variant="contained" onClick={() => window.location.reload()}>
          Try again
        </Button>
        <Button component={RouterLink} to="/">Go home</Button>
      </Box>
    </Box>
  )
}

export default RouterError