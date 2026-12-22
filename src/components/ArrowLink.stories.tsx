import preview from '../../.storybook/preview'
import ArrowLink from './ArrowLink'

// meta: which component this file is about, and its default props
const meta = preview.meta({
  title: 'Components/ArrowLink',
  component: ArrowLink,
  args: {
    to: '/projects',
    children: 'See all projects',
  },
})

// Default look on the Craft side, using the args above
export const Craft = meta.story()

// The same link on the Code side: only the theme changes
export const Code = meta.story({
  globals: { theme: 'dark' },
})

// A different prop value: a long label, to check how it wraps
export const LongLabel = meta.story({
  args: {
    children: 'Read the full case study about how this project was designed and built',
  },
})