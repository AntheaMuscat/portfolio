import { useRef, useState, type MouseEvent } from 'react'
import { Box, ThemeProvider } from '@mui/material'
import { useAppDispatch, useAppSelector } from '../app/hooks'
import { selectSplit, selectThemeMode, setSplit, setTheme } from '../features/theme/uiSlice'
import { createAppTheme } from '../styles/theme'
import SitePane from './SitePane'
import SplitControls from './SplitControls'
import CommandPalette from '../features/palette/CommandPalette'

// Created once, outside the component: they never change, so no memoisation needed
const craftTheme = createAppTheme('light')
const codeTheme = createAppTheme('dark')
const EASE = '0.5s cubic-bezier(.2,.8,.2,1)'

function Layout() {
  const dispatch = useAppDispatch()
  const split = useAppSelector(selectSplit)
  const mode = useAppSelector(selectThemeMode)
  const containerRef = useRef<HTMLDivElement>(null)
  // While dragging, the position lives in local state; Redux is only updated on release
  const [dragValue, setDragValue] = useState<number | null>(null)
  const shown = dragValue ?? split
  const isDragging = dragValue !== null

  function valueFromPointer(clientX: number) {
    const rect = containerRef.current?.getBoundingClientRect()
    if (!rect) return split
    return Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100))
  }

  function commit(value: number) {
    dispatch(setSplit(value))
    setDragValue(null)
  }

  // Clicking the visible part of the inactive side makes that side active
  function handleClick(event: MouseEvent<HTMLDivElement>) {
    const side = valueFromPointer(event.clientX) < shown ? 'dark' : 'light'
    if (side !== mode) dispatch(setTheme(side))
  }

  return (
    <>
      {/* One palette for the whole site; it uses the active side's theme */}
      <CommandPalette />

      <ThemeProvider theme={codeTheme}>
        <SplitControls value={shown} onPreview={setDragValue} onCommit={commit} />
      </ThemeProvider>

      <Box
        ref={containerRef}
        onClick={handleClick}
        // minmax(0, 1fr) stops wide content (like the hero's code lines) from stretching the panes past the screen
        sx={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', position: 'relative', overflowX: 'clip' }}
      >
        <ThemeProvider theme={craftTheme}>
          <SitePane label="Craft view" inactive={mode === 'dark'} />
        </ThemeProvider>

        <ThemeProvider theme={codeTheme}>
          <Box
            sx={{
              gridArea: '1 / 1',
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 1fr)',
              clipPath: `inset(0 ${100 - shown}% 0 0)`,
              transition: isDragging ? 'none' : `clip-path ${EASE}`,
            }}
          >
            <SitePane label="Code view" inactive={mode === 'light'} />
          </Box>
        </ThemeProvider>

        {/* The divider line with its drag handle (mouse and touch only; the slider is the keyboard control) */}
        <Box
          aria-hidden="true"
          sx={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: `${shown}%`,
            width: 2,
            bgcolor: '#E2A13B',
            zIndex: 5,
            pointerEvents: 'none',
            transition: isDragging ? 'none' : `left ${EASE}`,
          }}
        >
          <Box
            onPointerDown={(event) => {
              event.currentTarget.setPointerCapture(event.pointerId)
              setDragValue(valueFromPointer(event.clientX))
            }}
            onPointerMove={(event) => {
              if (isDragging) setDragValue(valueFromPointer(event.clientX))
            }}
            onPointerUp={(event) => commit(valueFromPointer(event.clientX))}
            onClick={(event) => event.stopPropagation()}
            sx={{
              position: 'sticky',
              top: 150,
              display: 'inline-flex',
              transform: 'translateX(-50%)',
              borderRadius: 999,
              overflow: 'hidden',
              boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
              pointerEvents: 'auto',
              cursor: isDragging ? 'grabbing' : 'grab',
              touchAction: 'none',
              userSelect: 'none',
              font: '600 11px "JetBrains Mono Variable", monospace',
              letterSpacing: '0.08em',
            }}
          >
            <Box component="span" sx={{ px: 1.5, py: 1.25, bgcolor: '#0D1015', color: '#E2A13B' }}>
              ‹ CODE
            </Box>
            <Box component="span" sx={{ px: 1.5, py: 1.25, bgcolor: '#EDE7DC', color: '#2F5D50' }}>
              CRAFT ›
            </Box>
          </Box>
        </Box>
      </Box>
    </>
  )
}

export default Layout