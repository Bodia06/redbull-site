let y = typeof window !== 'undefined' ? window.scrollY : 0
let dir = 1
let velocity = 0

let lastY = y
let raf = 0
const listeners = new Set()

function flush() {
  raf = 0
  const cur = window.scrollY
  const dy = cur - lastY
  if (dy > 0.5) dir = 1
  else if (dy < -0.5) dir = -1
  velocity = dy
  y = cur
  lastY = cur
  for (const fn of listeners) fn({ y, dir, velocity })
}

function onScroll() {
  if (!raf) raf = requestAnimationFrame(flush)
}

export function subscribeScroll(fn) {
  if (listeners.size === 0 && typeof window !== 'undefined') {
    lastY = window.scrollY
    y = lastY
    window.addEventListener('scroll', onScroll, { passive: true })
  }
  listeners.add(fn)
  fn({ y, dir, velocity })
  return () => {
    listeners.delete(fn)
    if (listeners.size === 0 && typeof window !== 'undefined') {
      window.removeEventListener('scroll', onScroll)
    }
  }
}

export function getScrollDir() {
  return dir
}
