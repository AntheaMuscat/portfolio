import { Typography } from '@mui/material'
import { useIsCodeView } from '../hooks/useIsCodeView'

interface SectionHeadingProps {
  id: string
  title: string
  codeTitle: string
}

// An h2 that reads as a serif heading on the Craft side and as code on the Code side
function SectionHeading({ id, title, codeTitle }: SectionHeadingProps) {
  const isCode = useIsCodeView()

  return (
    <Typography
      id={id}
      variant="h2"
      sx={{
        mb: 4,
        fontSize: isCode ? 'clamp(26px, 3.5vw, 40px)' : 'clamp(36px, 4.5vw, 56px)',
        fontWeight: isCode ? 800 : 350,
        letterSpacing: isCode ? '-0.06em' : '-0.03em',
      }}
    >
      {isCode ? codeTitle : title}
    </Typography>
  )
}

export default SectionHeading
