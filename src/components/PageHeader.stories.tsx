import preview from '../../.storybook/preview'
import PageHeader from './PageHeader'

const meta = preview.meta({
  title: 'Components/PageHeader',
  component: PageHeader,
  args: {
    eyebrow: 'Get in touch',
    codeEyebrow: '// contact',
    title: "Let's talk.",
    codeTitle: 'new Message()',
  },
})

export const Craft = meta.story()

export const Code = meta.story({
  globals: { theme: 'dark' },
})

// Different props: the Projects page header
export const ProjectsPage = meta.story({
  args: {
    eyebrow: 'Selected work',
    codeEyebrow: '// projects',
    title: 'Projects.',
    codeTitle: 'projects.map()',
  },
})

// Responsive: the title shrinks with clamp() on a phone
export const Mobile = meta.story({
  globals: { viewport: { value: 'mobile1', isRotated: false } },
})