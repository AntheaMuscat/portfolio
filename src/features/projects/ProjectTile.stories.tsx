import preview from '../../../.storybook/preview'
import ProjectTile from './ProjectTile'
import type { Project } from './types'

// A real project from projects.json, so the story looks like the live site
const smartWardrobe: Project = {
  id: 'smart-wardrobe',
  title: 'Smart Wardrobe',
  summary: 'An IoT wardrobe assistant that catalogues clothes and suggests outfits for the weather.',
  description: 'A Raspberry Pi camera photographs each item and adds it to a digital wardrobe.',
  category: 'web',
  tech: ['React', 'React Router', 'Bootstrap', 'Python', 'Raspberry Pi'],
  year: 2025,
  featured: true,
  cover: '/images/projects/smart-wardrobe.webp',
  coverAlt: "Smart Wardrobe's wardrobe page",
}

const meta = preview.meta({
  title: 'Projects/ProjectTile',
  component: ProjectTile,
  args: { project: smartWardrobe },
  decorators: [(Story) => <div style={{ maxWidth: 380 }}><Story /></div>],
})

export const Craft = meta.story()

export const Code = meta.story({
  globals: { theme: 'dark' },
})

// Different props: a very long title and summary
export const LongText = meta.story({
  args: {
    project: {
      ...smartWardrobe,
      title: 'A project with a much longer title than usual',
      summary: 'A longer summary to check that the text wraps neatly and the tile keeps its layout on every screen size.',
    },
  },
})

// Keyboard focus state
export const KeyboardFocus = meta.story({
  play: async ({ userEvent }) => {
    await userEvent.tab()
  },
})

export const Tablet = meta.story({
  globals: { viewport: { value: 'tablet', isRotated: false } },
})