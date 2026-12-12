import { Link as RouterLink } from 'react-router-dom'
import { Card, CardActionArea, CardContent, Chip, Stack, Typography } from '@mui/material'
import { CATEGORY_LABELS, type Project } from './types'

interface ProjectCardProps {
  project: Project
}

function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Card variant="outlined" sx={{ height: '100%' }}>
      <CardActionArea component={RouterLink} to={`/projects/${project.id}`} sx={{ height: '100%' }}>
        <CardContent>
          <Typography variant="overline" color="text.secondary">
            {CATEGORY_LABELS[project.category]} · {project.year}
          </Typography>
          <Typography variant="h6" component="h2" gutterBottom>
            {project.title}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            {project.summary}
          </Typography>
          <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
            {project.tech.map((tech) => (
              <Chip key={tech} label={tech} size="small" />
            ))}
          </Stack>
        </CardContent>
      </CardActionArea>
    </Card>
  )
}

export default ProjectCard