import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { Box, InputBase, Modal, Typography } from '@mui/material'
import { keyframes } from '@emotion/react'
import SearchIcon from '@mui/icons-material/Search'
import { useAppDispatch, useAppSelector } from '../../app/hooks'
import { fetchProjects, selectAllProjects } from '../projects/projectsSlice'
import { CATEGORY_LABELS } from '../projects/types'
import {
  paletteClosed,
  paletteClosing,
  paletteOpened,
  selectPalette,
  setSplit,
} from '../theme/uiSlice'
import { useIsCodeView } from '../../hooks/useIsCodeView'
import { visuallyHidden } from '../../styles/visuallyHidden'

interface Command {
  id: string
  group: 'Pages' | 'Projects' | 'Actions'
  label: string
  hint: string
  run: () => void
}

// Springy curve: overshoots slightly, then settles
const SPRING = 'cubic-bezier(.2, .9, .25, 1.15)'

const backdropIn = keyframes`from { opacity: 0; backdrop-filter: blur(0); }`
const backdropOut = keyframes`to { opacity: 0; backdrop-filter: blur(0); }`
const panelIn = keyframes`
  from { opacity: 0; transform: translateY(-14px) scale(0.96); filter: blur(4px); }
`
const panelOut = keyframes`
  to { opacity: 0; transform: translateY(-6px) scale(0.98); filter: blur(2px); }
`
const rowIn = keyframes`from { opacity: 0; transform: translateY(6px); }`

// Shows the part of the label that matches the search in the accent colour
function Highlight({ text, query }: { text: string; query: string }) {
  const index = query ? text.toLowerCase().indexOf(query.toLowerCase()) : -1
  if (index === -1) return <>{text}</>
  return (
    <>
      {text.slice(0, index)}
      <Box component="mark" sx={{ bgcolor: 'transparent', color: 'primary.main', fontWeight: 600 }}>
        {text.slice(index, index + query.length)}
      </Box>
      {text.slice(index + query.length)}
    </>
  )
}

// The modal's content mounts each time it opens, so this focuses the search box on open.
// Defined outside the component so React only calls it on mount, not on every render
function focusOnMount(element: HTMLInputElement | null) {
  element?.focus()
}

function CommandPalette() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const isCode = useIsCodeView()
  const state = useAppSelector(selectPalette)
  const projects = useAppSelector(selectAllProjects)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const [skipRestore, setSkipRestore] = useState(false)
  const listRef = useRef<HTMLUListElement>(null)
  const indicatorRef = useRef<HTMLDivElement>(null)
  // The chosen command runs after the exit animation, so the palette folds away before the page changes
  const pendingRef = useRef<(() => void) | null>(null)

  // Ctrl+K (Cmd+K on Mac) opens and closes the palette from anywhere
  useEffect(() => {
    function onKeyDown(event: globalThis.KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        dispatch(state === 'open' ? paletteClosing() : paletteOpened())
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [dispatch, state])

  // Load the projects when it opens, in case no page has loaded them yet (the thunk skips it if they are loaded)
  useEffect(() => {
    if (state === 'open') void dispatch(fetchProjects())
  }, [state, dispatch])

  const go = (path: string) => () => {
    void navigate(path, { viewTransition: true })
  }

  const commands: Command[] = [
    { id: 'home', group: 'Pages', label: 'Home', hint: '/', run: go('/') },
    { id: 'about', group: 'Pages', label: 'About', hint: '/about', run: go('/about') },
    { id: 'work', group: 'Pages', label: 'Work', hint: '/projects', run: go('/projects') },
    { id: 'contact', group: 'Pages', label: 'Contact', hint: '/contact', run: go('/contact') },
    ...projects.map((project) => ({
      id: `project-${project.id}`,
      group: 'Projects' as const,
      label: project.title,
      hint: CATEGORY_LABELS[project.category],
      run: go(`/projects/${project.id}`),
    })),
    {
      id: 'code',
      group: 'Actions',
      label: 'Switch to Code view',
      hint: 'Full screen',
      run: () => dispatch(setSplit(100)),
    },
    {
      id: 'craft',
      group: 'Actions',
      label: 'Switch to Craft view',
      hint: 'Full screen',
      run: () => dispatch(setSplit(0)),
    },
    {
      id: 'both',
      group: 'Actions',
      label: 'Show both sides',
      hint: 'Split 50/50',
      run: () => dispatch(setSplit(50)),
    },
  ]

  const search = query.trim().toLowerCase()
  const results = commands.filter((command) =>
    `${command.label} ${command.hint} ${command.group}`.toLowerCase().includes(search),
  )
  const current = Math.min(active, Math.max(results.length - 1, 0))

  // Slide the highlight behind the selected row instead of jumping
  useLayoutEffect(() => {
    const row = listRef.current?.querySelector<HTMLElement>(`[data-index="${current}"]`)
    const indicator = indicatorRef.current
    if (!indicator) return
    if (!row) {
      indicator.style.opacity = '0'
      return
    }
    indicator.style.opacity = '1'
    indicator.style.transform = `translateY(${row.offsetTop}px)`
    indicator.style.height = `${row.offsetHeight}px`
    row.scrollIntoView({ block: 'nearest' })
  })

  function choose(command: Command | undefined) {
    if (!command) return
    pendingRef.current = command.run
    setSkipRestore(true) // the page will move focus itself after navigating
    dispatch(paletteClosing())
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    const last = results.length - 1
    if (event.key === 'ArrowDown') setActive(current >= last ? 0 : current + 1)
    else if (event.key === 'ArrowUp') setActive(current <= 0 ? last : current - 1)
    else if (event.key === 'Home') setActive(0)
    else if (event.key === 'End') setActive(last)
    else if (event.key === 'Enter') choose(results[current])
    else return
    event.preventDefault()
  }

  const closing = state === 'closing'
  let previousGroup = ''

  return (
    <Modal
      open={state !== 'closed'}
      onClose={() => dispatch(paletteClosing())}
      disableAutoFocus
      disableRestoreFocus={skipRestore}
      slotProps={{
        backdrop: {
          sx: {
            bgcolor: isCode ? 'rgba(5, 7, 10, 0.6)' : 'rgba(29, 26, 22, 0.35)',
            backdropFilter: 'blur(6px)',
            animation: `${closing ? backdropOut : backdropIn} ${closing ? '0.18s' : '0.25s'} ease both`,
          },
        },
      }}
    >
      <Box
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        onAnimationEnd={(event) => {
          if (event.target !== event.currentTarget || !closing) return
          dispatch(paletteClosed())
          // Reset for next time, then run the chosen command (if any)
          setQuery('')
          setActive(0)
          setSkipRestore(false)
          pendingRef.current?.()
          pendingRef.current = null
        }}
        sx={{
          position: 'relative',
          width: 'min(620px, calc(100% - 32px))',
          mx: 'auto',
          mt: '12vh',
          bgcolor: 'background.paper',
          color: 'text.primary',
          border: 1,
          borderColor: 'divider',
          borderRadius: 3,
          boxShadow: isCode ? '0 30px 80px rgba(0,0,0,0.6)' : '0 30px 80px rgba(29,26,22,0.25)',
          overflow: 'hidden',
          fontFamily: isCode ? '"JetBrains Mono Variable", monospace' : undefined,
          outline: 'none',
          transformOrigin: 'top center',
          animation: closing ? `${panelOut} 0.16s ease-in both` : `${panelIn} 0.34s ${SPRING} both`,
          // Keep a tiny duration (not none) so onAnimationEnd still fires and the palette can close
          '@media (prefers-reduced-motion: reduce)': { animationDuration: '1ms' },
        }}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1.5,
            px: 2.5,
            borderBottom: 1,
            borderColor: 'divider',
          }}
        >
          <SearchIcon sx={{ color: 'text.secondary' }} aria-hidden="true" />
          <InputBase
            inputRef={focusOnMount}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setActive(0)
            }}
            onKeyDown={handleKeyDown}
            placeholder={
              isCode ? '> search pages, projects, actions' : 'Search pages, projects and actions'
            }
            fullWidth
            inputProps={{
              role: 'combobox',
              'aria-label': 'Search',
              'aria-expanded': true,
              'aria-controls': 'palette-results',
              'aria-autocomplete': 'list',
              'aria-activedescendant': results.length ? `palette-option-${current}` : undefined,
            }}
            sx={{
              py: 2,
              fontSize: 17,
              fontFamily: 'inherit',
              '& input': { caretColor: (theme) => theme.palette.primary.main },
            }}
          />
          <Typography
            component="kbd"
            sx={{
              fontFamily: 'inherit',
              fontSize: 12,
              color: 'text.secondary',
              border: 1,
              borderColor: 'divider',
              borderRadius: 1,
              px: 0.75,
            }}
          >
            Esc
          </Typography>
        </Box>

        <Box sx={{ position: 'relative', maxHeight: 'min(380px, 55vh)', overflowY: 'auto', p: 1 }}>
          {/* The sliding highlight that sits behind the selected row */}
          <Box
            ref={indicatorRef}
            aria-hidden="true"
            sx={{
              position: 'absolute',
              left: 8,
              right: 8,
              top: 0,
              borderRadius: 2,
              bgcolor: 'action.selected',
              borderLeft: 3,
              borderColor: 'primary.main',
              transition: `transform 0.2s ${SPRING}, height 0.2s ease, opacity 0.15s ease`,
              '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
            }}
          />
          <Box
            component="ul"
            id="palette-results"
            role="listbox"
            aria-label="Results"
            ref={listRef}
            sx={{ position: 'relative', listStyle: 'none', m: 0, p: 0 }}
          >
            {results.map((command, index) => {
              const showGroup = command.group !== previousGroup
              previousGroup = command.group
              const selected = index === current
              return (
                <Box component="li" key={command.id} role="presentation">
                  {showGroup && (
                    <Typography
                      aria-hidden="true"
                      sx={{
                        px: 1.5,
                        pt: index === 0 ? 0.5 : 1.5,
                        pb: 0.5,
                        fontSize: 12,
                        fontFamily: 'inherit',
                        color: 'text.secondary',
                      }}
                    >
                      {command.group}
                    </Typography>
                  )}
                  <Box
                    id={`palette-option-${index}`}
                    data-index={index}
                    role="option"
                    aria-selected={selected}
                    onMouseMove={() => setActive(index)}
                    onClick={() => choose(command)}
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 2,
                      px: 1.5,
                      py: 1.25,
                      minHeight: 44,
                      cursor: 'pointer',
                      color: selected ? 'text.primary' : 'text.secondary',
                      transition: 'color 0.15s ease',
                      animation: `${rowIn} 0.3s ${SPRING} ${Math.min(index, 10) * 0.025}s both`,
                      '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
                    }}
                  >
                    <span>
                      <Highlight text={command.label} query={query.trim()} />
                    </span>
                    <Box
                      component="span"
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1,
                        fontSize: 13,
                        color: 'text.secondary',
                        flexShrink: 0,
                      }}
                    >
                      {command.hint}
                      <Box
                        component="span"
                        aria-hidden="true"
                        sx={{
                          opacity: selected ? 1 : 0,
                          transform: selected ? 'none' : 'translateX(-4px)',
                          transition: 'opacity 0.15s ease, transform 0.15s ease',
                          color: 'primary.main',
                        }}
                      >
                        ↵
                      </Box>
                    </Box>
                  </Box>
                </Box>
              )
            })}
          </Box>
          {results.length === 0 && (
            <Typography
              sx={{
                p: 3,
                textAlign: 'center',
                color: 'text.secondary',
                fontFamily: 'inherit',
                animation: `${rowIn} 0.25s ease both`,
              }}
            >
              No results for “{query.trim()}”
            </Typography>
          )}
        </Box>

        <Box component="p" role="status" sx={visuallyHidden}>
          {results.length} {results.length === 1 ? 'result' : 'results'}
        </Box>
      </Box>
    </Modal>
  )
}

export default CommandPalette
