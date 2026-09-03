import { useEffect, useRef, useState } from 'react'

import { clamp01 } from '@/utils/clamp'

export function useScrollProgress(settleAt = 1) {
  const ref = useRef(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setProgress(1)
      return
    }

    let raf = 0
    let detached = false

    const detach = () => {
      if (detached) return
      detached = true
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      document.removeEventListener('visibilitychange', schedule)
    }

    const update = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const vh = window.innerHeight || 1
      const seen = vh - r.top
      const next = clamp01(seen / (r.height + vh))
      setProgress(next)
      if (next >= settleAt) detach()
    }
    const schedule = () => {
      if (!raf && !detached) raf = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    document.addEventListener('visibilitychange', schedule)

    return () => {
      detach()
      if (raf) cancelAnimationFrame(raf)
    }
  }, [settleAt])

  return [ref, progress]
}
