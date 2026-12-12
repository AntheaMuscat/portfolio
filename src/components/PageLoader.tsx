import { Box, CircularProgress } from '@mui/material'

function PageLoader() {
  return (
    <Box role="status" sx={{ display: 'grid', placeItems: 'center', minHeight: '40vh' }}>
      <CircularProgress aria-label="Loading page" />
    </Box>
  )
}

export default PageLoader