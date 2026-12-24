import { useEffect, useState } from 'react'

import { DAY_MS } from '@/constants/constants'
import { useI18n } from '@/i18n/I18nContext'

export function useCountdown(target, active = true) {
  const { t } = useI18n()
  const labels = t.events.countdown
  const [left, setLeft] = useState(() => Math.max(0, target - Date.now()))

  useEffect(() => {
    if (!active) return
    const tick = () => setLeft(Math.max(0, target - Date.now()))
    tick()
    let id = window.setInterval(tick, 1000)
    const onVis = () => {
      if (document.hidden) {
        window.clearInterval(id)
        id = 0
      } else if (!id) {
        tick()
        id = window.setInterval(tick, 1000)
      }
    }
    document.addEventListener('visibilitychange', onVis)
    return () => {
      window.clearInterval(id)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [target, active])

  return {
    done: left === 0,
    parts: [
      { v: Math.floor(left / DAY_MS), k: labels[0] },
      { v: Math.floor((left % DAY_MS) / 3_600_000), k: labels[1] },
      { v: Math.floor((left % 3_600_000) / 60_000), k: labels[2] },
      { v: Math.floor((left % 60_000) / 1000), k: labels[3] },
    ],
  }
}
