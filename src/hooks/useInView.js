import { useEffect, useRef, useState } from 'react'

import { observe } from '@/utils/observe'

export function useInView(once = false) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setInView(true)
      return
    }

    let done = false
    return observe(el, (entry) => {
      if (done) return
      if (entry.isIntersecting) {
        setInView(true)
        if (once) done = true
      } else if (!once) {
        setInView(false)
      }
    })
  }, [once])

  return [ref, inView]
}
