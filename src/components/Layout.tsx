import { Suspense } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import { AppBar, Box, Button, Container, Toolbar } from '@mui/material'
import ThemeToggle from '../features/theme/ThemeToggle'
import PageLoader from './PageLoader'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Contact' },
]

function Layout() {
  return (
    <>
      <AppBar position="sticky" color="default" elevation={0}>
        <Toolbar component="nav" aria-label="Main">
          <Box sx={{ display: 'flex', gap: 1, flexGrow: 1 }}>
            {links.map((item) => (
              <Button
                key={item.to}
                component={NavLink}
                to={item.to}
                end={item.to === '/'}
                color="inherit"
                sx={{ '&.active': { fontWeight: 700, textDecoration: 'underline' } }}
              >
                {item.label}
              </Button>
            ))}
          </Box>
          <ThemeToggle />
        </Toolbar>
      </AppBar>
      <Container component="main" sx={{ py: 4 }}>
        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
      </Container>
    </>
  )
}

export default Layout