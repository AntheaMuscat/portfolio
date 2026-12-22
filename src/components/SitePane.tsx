import { Suspense, useEffect, useId, useRef } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { Box, Button, Container, Typography } from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'
import { useAppDispatch } from '../app/hooks'
import { paletteOpened } from '../features/theme/uiSlice'
import { useIsCodeView } from '../hooks/useIsCodeView'
import PageLoader from './PageLoader'

const links = [
  { to: '/', label: 'Home', codeLabel: '/' },
  { to: '/about', label: 'About', codeLabel: '/about' },
  { to: '/projects', label: 'Work', codeLabel: '/projects' },
  { to: '/contact', label: 'Contact', codeLabel: '/contact' },
]

interface SitePaneProps {
  label: string
  inactive: boolean
}

function SitePane({ label, inactive }: SitePaneProps) {
  const isCode = useIsCodeView()
  const dispatch = useAppDispatch()
  const mainId = useId()
  const { pathname } = useLocation()
  const mainRef = useRef<HTMLDivElement>(null)
  const previousPath = useRef(pathname)

  // After navigating, move focus to this side's main content (if it's the active side)
  useEffect(() => {
    if (previousPath.current !== pathname) {
      previousPath.current = pathname
      if (!inactive) mainRef.current?.focus()
    }
  }, [pathname, inactive])

  return (
    <Box
      role="region"
      aria-label={label}
      inert={inactive}
      sx={{
        gridArea: '1 / 1',
        minHeight: '100vh',
        // Each pane gets its own stacking layer, so things with a z-index (like MUI field labels)
        // in the Craft pane can't show through on top of the Code pane
        isolation: 'isolate',
        display: 'flex',
        flexDirection: 'column',
        bgcolor: 'background.default',
        color: 'text.primary',
      }}
    >
      <Button
        href={`#${mainId}`}
        variant="contained"
        sx={{ position: 'absolute', left: 8, top: -48, zIndex: 2000, '&:focus': { top: 8 } }}
      >
        Skip to main content
      </Button>

      <Container
        component="header"
        sx={{
          minHeight: 88,
          display: 'flex',
          flexWrap: 'wrap',
          gap: 2,
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Typography
          variant="h6"
          component={NavLink}
          to="/"
          viewTransition
          sx={{ color: 'text.primary', textDecoration: 'none', fontStyle: isCode ? 'normal' : 'italic' }}
        >
          {isCode ? '<App />' : 'Anthea'}
        </Typography>

        <Box component="nav" aria-label="Main" sx={{ display: 'flex', flexWrap: 'wrap', gap: { xs: 0.5, sm: 2 } }}>
          {links.map((item) => (
            <Button
              key={item.to}
              component={NavLink}
              to={item.to}
              end={item.to === '/'}
              viewTransition
              color="inherit"
              sx={{
                '&.active': {
                  textDecoration: 'underline',
                  textDecorationColor: (theme) => theme.palette.primary.main,
                  textDecorationThickness: 2,
                  textUnderlineOffset: 6,
                },
              }}
            >
              {isCode ? item.codeLabel : item.label}
            </Button>
          ))}
          <Button
            color="inherit"
            startIcon={<SearchIcon />}
            aria-keyshortcuts="Control+K Meta+K"
            onClick={() => dispatch(paletteOpened())}
            sx={{ color: 'text.secondary' }}
          >
            {isCode ? '⌘K' : 'Search'}
          </Button>
        </Box>
      </Container>

      <Container
        component="main"
        id={mainId}
        ref={mainRef}
        tabIndex={-1}
        sx={{ flex: 1, py: 4, '&:focus': { outline: 'none' } }}
      >
        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
      </Container>

      <Box component="footer" sx={{ py: 3, textAlign: 'center' }}>
        <Typography variant="body2" color="text.secondary">
          {isCode ? '// ' : ''}© {new Date().getFullYear()} Anthea Muscat
        </Typography>
      </Box>
    </Box>
  )
}

export default SitePane