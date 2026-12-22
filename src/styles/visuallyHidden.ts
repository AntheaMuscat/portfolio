// Hides text visually but keeps it for screen readers (e.g. "opens in a new tab").
// Sizes are written as '1px' strings: in MUI's sx, a plain 1 means 100%, which made these spans huge
export const visuallyHidden = {
  position: 'absolute',
  width: '1px',
  height: '1px',
  margin: '-1px',
  padding: 0,
  border: 0,
  overflow: 'hidden',
  clip: 'rect(0 0 0 0)',
  whiteSpace: 'nowrap',
} as const
