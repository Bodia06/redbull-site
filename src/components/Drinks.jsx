import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

import { cn } from '@/utils/cn'
import { DRINKS_AUTOPLAY_MS, DRINKS_TRANSITION_MS } from '@/constants/constants'
import { useI18n } from '@/i18n/I18nContext'
import { useContent } from '@/i18n/useContent'
import { Reveal } from './Reveal'
import { DrinkSlide } from './ui/DrinkSlide'

export function Drinks() {
  const { t } = useI18n()
  const { flavors: flavorsData } = useContent()
  const [view, setView] = useState({ cur: 0, prev: null, dir: 1 })
  const [paused, setPaused] = useState(false)
  const [inView, setInView] = useState(false)
  const touchX = useRef(null)
  const timer = useRef(0)
  const rootRef = useRef(null)
  const n = flavorsData.length

  const busy = view.prev !== null
  const f = flavorsData[view.cur]

  const change = useCallback(
    (nextIndex, d) => {
      if (busy || nextIndex < 0 || nextIndex >= n || nextIndex === view.cur) return
      setView({ cur: nextIndex, prev: view.cur, dir: d })
      window.clearTimeout(timer.current)
      timer.current = window.setTimeout(
        () => setView((v) => ({ ...v, prev: null })),
        DRINKS_TRANSITION_MS,
      )
    },
    [busy, n, view.cur],
  )
  const prev = () => change(view.cur - 1, -1)
  const next = () => change(view.cur + 1, 1)
  const canPrev = view.cur > 0
  const canNext = view.cur < n - 1

  useEffect(() => {
    const el = rootRef.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: '-20% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (paused || !inView) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = window.setTimeout(() => {
      if (document.hidden || view.prev !== null) return
      const nextIndex = view.cur >= n - 1 ? 0 : view.cur + 1
      change(nextIndex, 1)
    }, DRINKS_AUTOPLAY_MS)
    return () => window.clearTimeout(id)
  }, [paused, inView, view, n, change])

  useEffect(() => () => window.clearTimeout(timer.current), [])

  return (
    <section
      ref={rootRef}
      id='drinks'
      className='relative flex min-h-screen flex-col justify-center overflow-hidden py-20 sm:py-24'
    >
      <div className='pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-[#05060f]/15 via-[#0a0d24]/40 to-[#05060f]/15' />
      <div className='pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E60028]/50 to-transparent' />

      <div
        className='pointer-events-none absolute left-1/2 top-1/2 -z-10 aspect-square w-[80vw] max-w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[80px] transition-[background] duration-700'
        style={{ background: `radial-gradient(circle, ${f.glow}55, transparent 70%)` }}
      />

      <div className='px-6 sm:px-10'>
        <Reveal as='p' distance={16} className='mx-auto max-w-2xl text-center'>
          <span className='flex items-center justify-center gap-3 font-sans text-xs font-semibold uppercase tracking-[0.35em] text-white/60'>
            <span className='h-px w-8 bg-gradient-to-r from-transparent to-[#FFC900]' />
            {t.drinks.eyebrow}
            <span className='h-px w-8 bg-gradient-to-l from-transparent to-[#FFC900]' />
          </span>
        </Reveal>
        <Reveal
          as='h2'
          delay={120}
          className='mx-auto mt-6 max-w-2xl text-center font-display text-[clamp(2.25rem,6vw,4rem)] uppercase leading-[0.95] tracking-tight text-white drop-shadow-[0_2px_24px_rgba(0,0,0,0.55)]'
        >
          {t.drinks.titleLead}{' '}
          <span className='text-[#FFC900]'>{t.drinks.titleAccent}</span>
        </Reveal>
      </div>

      <Reveal delay={200} className='mt-10 w-full sm:mt-14'>
        <div
          role='group'
          aria-roledescription={t.drinks.carousel}
          aria-label={t.drinks.carouselLabel}
          aria-live='polite'
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') next()
            else if (e.key === 'ArrowLeft') prev()
          }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
          onTouchStart={(e) => {
            touchX.current = e.touches[0].clientX
          }}
          onTouchEnd={(e) => {
            if (touchX.current == null) return
            const dx = e.changedTouches[0].clientX - touchX.current
            touchX.current = null
            if (dx < -44) next()
            else if (dx > 44) prev()
          }}
          className='mx-auto w-full max-w-5xl rounded-3xl outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#FFC900]/50'
        >
          <div className='relative overflow-hidden px-6 py-10 sm:px-10 sm:py-12'>
            <div
              key={view.cur}
              style={{
                animation: busy
                  ? `drink-in ${DRINKS_TRANSITION_MS}ms cubic-bezier(0.22,1,0.36,1) both`
                  : undefined,
                ['--slide-from']: view.dir === 1 ? '32px' : '-32px',
              }}
            >
              <DrinkSlide flavor={f} />
            </div>

            {view.prev !== null && (
              <div
                key={`prev-${view.prev}`}
                aria-hidden='true'
                className='pointer-events-none absolute inset-x-6 top-10 sm:inset-x-10 sm:top-12'
                style={{
                  animation: `drink-out ${DRINKS_TRANSITION_MS}ms cubic-bezier(0.22,1,0.36,1) both`,
                  ['--slide-to']: view.dir === 1 ? '-32px' : '32px',
                }}
              >
                <DrinkSlide flavor={flavorsData[view.prev]} />
              </div>
            )}
          </div>

          <div className='mt-6 flex items-center justify-center gap-4 sm:mt-8 sm:gap-6'>
            <button
              type='button'
              onClick={prev}
              aria-label={t.drinks.prev}
              tabIndex={canPrev ? 0 : -1}
              className={cn(
                'grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/15 text-white/70 transition-all duration-200 hover:border-white/45 hover:bg-white/5 hover:text-white active:scale-95',
                !canPrev && 'pointer-events-none opacity-0',
              )}
            >
              <ChevronLeft className='h-5 w-5' />
            </button>

            <span className='min-w-[4rem] text-center font-display text-sm uppercase tracking-[0.2em] text-white/55 tabular-nums'>
              <span className='text-white'>{String(view.cur + 1).padStart(2, '0')}</span>
              <span className='mx-1.5 text-white/25'>/</span>
              {String(n).padStart(2, '0')}
            </span>

            <button
              type='button'
              onClick={next}
              aria-label={t.drinks.next}
              tabIndex={canNext ? 0 : -1}
              className={cn(
                'grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/15 text-white/70 transition-all duration-200 hover:border-white/45 hover:bg-white/5 hover:text-white active:scale-95',
                !canNext && 'pointer-events-none opacity-0',
              )}
            >
              <ChevronRight className='h-5 w-5' />
            </button>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
