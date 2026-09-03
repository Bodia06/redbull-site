import { useEffect, useRef } from 'react'

import { subscribeScroll } from '@/utils/scroll'

export function useParallax(factor = 0.12, max = 48) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let anchor = 0
    const measure = () => {
      const r = el.getBoundingClientRect()
      anchor = r.top + window.scrollY + r.height / 2
    }
    measure()

    let ticking = false
    const onResize = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        measure()
        ticking = false
      })
    }
    window.addEventListener('resize', onResize)

    el.style.willChange = 'transform'
    const unsub = subscribeScroll(({ y }) => {
      const viewportCenter = y + window.innerHeight / 2
      let d = (viewportCenter - anchor) * factor
      if (d > max) d = max
      else if (d < -max) d = -max
      el.style.transform = `translate3d(0, ${d.toFixed(1)}px, 0)`
    })

    return () => {
      window.removeEventListener('resize', onResize)
      unsub()
      el.style.willChange = ''
      el.style.transform = ''
    }
  }, [factor, max])

  return ref
}
