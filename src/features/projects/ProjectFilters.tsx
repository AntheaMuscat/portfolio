import {
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  ToggleButton,
  ToggleButtonGroup,
  type SelectChangeEvent,
} from '@mui/material'
import type { SortOption } from './projectsSlice'
import { CATEGORY_LABELS, type ProjectCategory } from './types'

type CategoryFilter = ProjectCategory | 'all'

interface ProjectFiltersProps {
  category: CategoryFilter
  sortBy: SortOption
  onCategoryChange: (category: CategoryFilter) => void
  onSortChange: (sortBy: SortOption) => void
}

const CATEGORY_OPTIONS: CategoryFilter[] = ['all', 'web', 'mobile', '3d', 'ai', 'ux']

function ProjectFilters({ category, sortBy, onCategoryChange, onSortChange }: ProjectFiltersProps) {
  return (
    <Stack
      direction={{ xs: 'column', sm: 'row' }}
      spacing={2}
      sx={{ mb: 3, justifyContent: 'space-between', alignItems: { sm: 'center' } }}
    >
      <ToggleButtonGroup
        value={category}
        exclusive
        size="small"
        aria-label="Filter projects by category"
        onChange={(_, value: CategoryFilter | null) => {
          if (value) onCategoryChange(value)
        }}
      >
        {CATEGORY_OPTIONS.map((option) => (
          <ToggleButton key={option} value={option}>
            {option === 'all' ? 'All' : CATEGORY_LABELS[option]}
          </ToggleButton>
        ))}
      </ToggleButtonGroup>

      <FormControl size="small" sx={{ minWidth: 170 }}>
        <InputLabel id="project-sort-label">Sort by</InputLabel>
        <Select
          labelId="project-sort-label"
          label="Sort by"
          value={sortBy}
          onChange={(event: SelectChangeEvent<SortOption>) =>
            onSortChange(event.target.value as SortOption)
          }
        >
          <MenuItem value="newest">Newest first</MenuItem>
          <MenuItem value="oldest">Oldest first</MenuItem>
          <MenuItem value="title">Title (A–Z)</MenuItem>
        </Select>
      </FormControl>
    </Stack>
  )
}

export default ProjectFilters