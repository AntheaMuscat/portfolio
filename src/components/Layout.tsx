import { Suspense, useEffect, useRef } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { AppBar, Box, Button, Container, Toolbar, Typography } from '@mui/material'
import ThemeToggle from '../features/theme/ThemeToggle'
import PageLoader from './PageLoader'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Contact' },
]

function Layout() {
  const { pathname } = useLocation()
  const mainRef = useRef<HTMLDivElement>(null)
  const previousPath = useRef(pathname)

  useEffect(() => {
    if (previousPath.current !== pathname) {
      previousPath.current = pathname
      mainRef.current?.focus()
    }
  }, [pathname])

  return (
    <>
      <Button
        href="#main-content"
        variant="contained"
        sx={{
          position: 'absolute',
          left: 8,
          top: -48,
          zIndex: 2000,
          '&:focus': { top: 8 },
        }}
      >
        Skip to main content
      </Button>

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

      <Container
        component="main"
        id="main-content"
        ref={mainRef}
        tabIndex={-1}
        sx={{ py: 4, '&:focus': { outline: 'none' } }}
      >
        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
      </Container>

      <Box component="footer" sx={{ py: 3, textAlign: 'center' }}>
        <Typography variant="body2" color="text.secondary">
          © {new Date().getFullYear()} Anthea Muscat
        </Typography>
      </Box>
    </>
  )
}

export default Layout