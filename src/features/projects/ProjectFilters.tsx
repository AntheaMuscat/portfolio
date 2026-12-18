import { useId } from 'react'
import { Box, Button, FormControl, InputLabel, MenuItem, Select, type SelectChangeEvent } from '@mui/material'
import { useIsCodeView } from '../../hooks/useIsCodeView'
import { fonts } from '../../styles/theme'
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
  const isCode = useIsCodeView()
  const sortLabelId = useId()

  return (
    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
      <Box role="group" aria-label="Filter projects by category" sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
        {CATEGORY_OPTIONS.map((option) => {
          const selected = option === category
          return (
            <Button
              key={option}
              aria-pressed={selected}
              onClick={() => onCategoryChange(option)}
              variant={selected ? 'contained' : 'outlined'}
              disableElevation
              sx={{
                minHeight: 44,
                px: isCode ? 1.75 : 2.5,
                borderRadius: isCode ? 1 : 999,
                fontFamily: isCode ? fonts.mono : fonts.serif,
                fontStyle: isCode ? 'normal' : 'italic',
                fontWeight: 400,
                fontSize: isCode ? 14 : 18,
                ...(!selected && { color: 'text.primary', borderColor: isCode ? 'divider' : 'text.primary' }),
              }}
            >
              {isCode ? option : option === 'all' ? 'Everything' : CATEGORY_LABELS[option]}
            </Button>
          )
        })}
      </Box>

      <FormControl size="small" sx={{ minWidth: 170 }}>
        <InputLabel id={sortLabelId}>Sort by</InputLabel>
        <Select
          labelId={sortLabelId}
          label="Sort by"
          value={sortBy}
          onChange={(event: SelectChangeEvent<SortOption>) => onSortChange(event.target.value as SortOption)}
        >
          <MenuItem value="newest">Newest first</MenuItem>
          <MenuItem value="oldest">Oldest first</MenuItem>
          <MenuItem value="title">Title (A–Z)</MenuItem>
        </Select>
      </FormControl>
    </Box>
  )
}

export default ProjectFilters