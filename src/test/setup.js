import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach, expect, vi } from 'vitest'
import * as axeMatchers from 'vitest-axe/matchers'

expect.extend(axeMatchers)
afterEach(cleanup)

// --- browser APIs jsdom doesn't implement ---------------------------------

/** Media queries: everything false by default; tests can override `window.__media`. */
window.__media = {}
window.matchMedia = vi.fn((query) => ({
  matches: Boolean(window.__media[query]),
  media: query,
  addEventListener: vi.fn(),
  removeEventListener: vi.fn(),
}))

/** IntersectionObserver that reports every observed node as visible immediately. */
class IO {
  constructor(cb) {
    this.cb = cb
  }
  observe(node) {
    this.cb([{ target: node, isIntersecting: true }], this)
  }
  unobserve() {}
  disconnect() {}
}
window.IntersectionObserver = IO

window.ResizeObserver = class {
  observe() {}
  unobserve() {}
  disconnect() {}
}

window.scrollTo = vi.fn()
Element.prototype.scrollIntoView = vi.fn()

// <dialog> methods are missing in jsdom
HTMLDialogElement.prototype.showModal ??= function showModal() {
  this.open = true
}
HTMLDialogElement.prototype.close ??= function close() {
  this.open = false
  this.dispatchEvent(new Event('close'))
}
