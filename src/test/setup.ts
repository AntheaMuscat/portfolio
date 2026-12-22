import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

// Unmount whatever a test rendered, so tests never affect each other
afterEach(() => {
  cleanup()
})

// jsdom has no matchMedia. The theme slice and MUI call it, so give them a simple stand-in
if (!window.matchMedia) {
  window.matchMedia = (query: string) =>
    ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }) as MediaQueryList
}

// jsdom has no scrollIntoView either. The command palette uses it to keep the selected row in view
if (!Element.prototype.scrollIntoView) {
  Element.prototype.scrollIntoView = () => {}
}
