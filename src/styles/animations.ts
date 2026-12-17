import { keyframes } from '@emotion/react'

const riseKeyframes = keyframes`
  from { opacity: 0; transform: translateY(28px); }
  to { opacity: 1; transform: none; }
`
export const marqueeKeyframes = keyframes`to { transform: translateX(-50%); }`
export const drawKeyframes = keyframes`to { stroke-dashoffset: 0; }`

// Fade-and-rise entrance. Switched off for people who ask for less motion
export function rise(delay = 0) {
  return {
    animation: `${riseKeyframes} 0.9s cubic-bezier(.2,.8,.2,1) ${delay}s both`,
    '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
  }
}