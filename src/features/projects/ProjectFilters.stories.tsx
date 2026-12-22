import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import ProjectFilters from './ProjectFilters'

const meta = preview.meta({
  title: 'Projects/ProjectFilters',
  component: ProjectFilters,
  args: {
    category: 'all',
    sortBy: 'newest',
    onCategoryChange: fn(),
    onSortChange: fn(),
  },
})

export const Default = meta.story()

// Active state on another button
export const UxSelected = meta.story({
  args: { category: 'ux', sortBy: 'title' },
})

export const Code = meta.story({
  args: { category: 'web' },
  globals: { theme: 'dark' },
})

// Focus state: the play function presses Tab once, like a keyboard user
export const KeyboardFocus = meta.story({
  play: async ({ userEvent }) => {
    await userEvent.tab()
  },
})

// Responsive: on a phone the buttons wrap onto several lines
export const Mobile = meta.story({
  globals: { viewport: { value: 'mobile1', isRotated: false } },
})