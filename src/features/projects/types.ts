export type ProjectCategory = 'web' | 'mobile' | '3d' | 'ai' | 'ux'

export interface Project {
  id: string
  title: string
  summary: string
  category: ProjectCategory
  tech: string[]
  year: number
  featured: boolean
  repoUrl?: string
  demoUrl?: string
}

export const CATEGORY_LABELS: Record<ProjectCategory, string> = {
  web: 'Web',
  mobile: 'Mobile',
  '3d': '3D',
  ai: 'AI',
  ux: 'UX',
}