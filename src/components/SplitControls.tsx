import { Box, Slider, ToggleButton, ToggleButtonGroup } from '@mui/material'
import ThemeToggle from '../features/theme/ThemeToggle'

interface SplitControlsProps {
  value: number
  onPreview: (value: number) => void
  onCommit: (value: number) => void
}

const PRESETS = { code: 100, half: 50, craft: 0 } as const
type Preset = keyof typeof PRESETS

function SplitControls({ value, onPreview, onCommit }: SplitControlsProps) {
  const preset = value === 100 ? 'code' : value === 50 ? 'half' : value === 0 ? 'craft' : null

  return (
    <Box
      role="group"
      aria-label="View"
      sx={{
        position: 'fixed',
        right: 24,
        bottom: 24,
        zIndex: 1200,
        display: 'flex',
        alignItems: 'center',
        gap: 1.5,
        p: 0.5,
        pl: 1.5,
        bgcolor: 'background.default',
        border: 1,
        borderColor: 'divider',
        borderRadius: 999,
      }}
    >
      <ToggleButtonGroup
        exclusive
        size="small"
        value={preset}
        aria-label="Preset views"
        onChange={(_, next: Preset | null) => {
          if (next) onCommit(PRESETS[next])
        }}
      >
        <ToggleButton value="code">code</ToggleButton>
        <ToggleButton value="half" aria-label="Half and half">½</ToggleButton>
        <ToggleButton value="craft">craft</ToggleButton>
      </ToggleButtonGroup>
      <Slider
        value={value}
        aria-label="Balance between code view and craft view"
        onChange={(_, next) => onPreview(next as number)}
        onChangeCommitted={(_, next) => onCommit(next as number)}
        sx={{ width: 90 }}
      />
      <ThemeToggle />
    </Box>
  )
}

export default SplitControls