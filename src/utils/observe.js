const callbacks = new WeakMap()
let observer = null

function ensure() {
  if (observer) return observer
  if (typeof IntersectionObserver === 'undefined') return null
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const cb = callbacks.get(entry.target)
        if (cb) cb(entry)
      }
    },
    { rootMargin: '0px 0px -10% 0px', threshold: [0, 0.01, 0.5, 1] },
  )
  return observer
}

export function observe(el, cb) {
  if (!el) return () => {}
  const obs = ensure()
  if (!obs) {
    cb({ isIntersecting: true, intersectionRatio: 1 })
    return () => {}
  }
  callbacks.set(el, cb)
  obs.observe(el)
  return () => {
    obs.unobserve(el)
    callbacks.delete(el)
  }
}
