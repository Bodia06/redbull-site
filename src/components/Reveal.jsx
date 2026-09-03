import { useEffect, useRef, useState } from 'react'

import { cn } from '@/utils/cn'
import { observe } from '@/utils/observe'
import { getScrollDir } from '@/utils/scroll'
import { REVEAL_VARIANTS } from '@/constants/constants'

function toTransform({ x = 0, y = 0, s }, dir) {
  const yy = y * (dir < 0 ? -1 : 1)
  let t = ''
  if (x) t += `translateX(${x}px) `
  if (yy) t += `translateY(${yy}px) `
  if (s != null) t += `scale(${s})`
  return t.trim() || 'none'
}

export function Reveal({
  as: Tag = 'div',
  children,
  className,
  delay = 0,
  variant = 'up',
  distance = 30,
}) {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)
  const [dir, setDir] = useState(1)
  const [settled, setSettled] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(true)
      setSettled(true)
      return
    }

    return observe(el, (entry) => {
      if (entry.isIntersecting) {
        setDir(getScrollDir())
        setShown(true)
        return
      }
      const rb = entry.rootBounds
      const b = entry.boundingClientRect
      const fullyOut = rb
        ? b.bottom <= rb.top || b.top >= rb.bottom
        : b.bottom <= 0 || b.top >= window.innerHeight
      if (fullyOut) {
        setShown(false)
        setSettled(false)
      }
    })
  }, [])

  useEffect(() => {
    if (!shown) return
    const id = window.setTimeout(() => setSettled(true), delay + 950)
    return () => window.clearTimeout(id)
  }, [shown, delay])

  const offset = toTransform((REVEAL_VARIANTS[variant] || REVEAL_VARIANTS.up)(distance), dir)

  return (
    <Tag
      ref={ref}
      className={cn(!settled && 'will-change-[transform,opacity,filter]', className)}
      style={{
        transitionProperty: 'opacity, transform, filter',
        transitionDuration: '0.7s, 0.85s, 0.6s',
        transitionTimingFunction:
          'cubic-bezier(0.16,1,0.3,1), cubic-bezier(0.16,1,0.3,1), ease-out',
        transitionDelay: shown ? `${delay}ms` : '0ms',
        opacity: shown ? 1 : 0,
        transform: shown ? 'none' : offset,
        filter: shown ? 'blur(0)' : 'blur(5px)',
      }}
    >
      {children}
    </Tag>
  )
}
