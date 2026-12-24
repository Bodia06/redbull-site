import { useMemo, useState } from 'react'
import { ArrowRight } from 'lucide-react'

import { cn } from '@/utils/cn'
import { clamp01 } from '@/utils/clamp'
import { useScrollProgress } from '@/hooks/useScrollProgress'
import { DAY_MS } from '@/constants/constants'
import { useI18n } from '@/i18n/I18nContext'
import { useContent } from '@/i18n/useContent'
import { Reveal } from './Reveal'
import { FeaturedEvent } from './ui/FeaturedEvent'
import { EventItem } from './ui/EventItem'

const START = Date.now()

export function Events() {
  const { t } = useI18n()
  const { events: eventsData } = useContent()
  const events = useMemo(
    () =>
      eventsData.map((e) => ({
        ...e,
        date: new Date(START + e.inDays * DAY_MS)
      })),
    [eventsData],
  )

  const [ref, p] = useScrollProgress(0.26)
  const line = clamp01((p - 0.02) / 0.22)

  const [openIdx, setOpenIdx] = useState(null)

  return (
    <section
      ref={ref}
      id='events'
      className='relative flex min-h-screen flex-col justify-center overflow-hidden px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24'
    >
      <div className='pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-[#05060f]/15 via-[#0a0d24]/40 to-[#05060f]/15' />
      <div className='pointer-events-none absolute inset-x-0 top-0 h-px'>
        <div
          className='mx-auto h-full bg-gradient-to-r from-transparent via-[#E60028]/60 to-transparent'
          style={{ width: `${line * 100}%` }}
        />
      </div>

      <div className='relative mx-auto w-full max-w-5xl'>
        <div className='mx-auto max-w-2xl text-center'>
          <Reveal
            as='p'
            distance={16}
            className='flex items-center justify-center gap-3 font-sans text-[11px] font-semibold uppercase tracking-[0.35em] text-white/60 sm:text-xs'
          >
            <span className='h-px w-6 bg-gradient-to-r from-transparent to-[#FFC900] sm:w-8' />
            {t.events.eyebrow}
            <span className='h-px w-6 bg-gradient-to-l from-transparent to-[#FFC900] sm:w-8' />
          </Reveal>

          <h2 className='mt-5 font-display text-[clamp(2rem,7vw,4rem)] uppercase leading-[0.95] tracking-tight text-white drop-shadow-[0_2px_24px_rgba(0,0,0,0.55)] sm:mt-6'>
            {t.events.title.map((word, i, arr) => (
              <Reveal
                as='span'
                key={word}
                delay={120 + i * 110}
                distance={26}
                className={cn(
                  'inline-block',
                  i < arr.length - 1 && 'mr-[0.28em]',
                  i === arr.length - 1 && 'text-[#FFC900]',
                )}
              >
                {word}
              </Reveal>
            ))}
          </h2>

          <Reveal
            as='p'
            delay={420}
            className='mx-auto mt-4 max-w-md text-pretty font-body text-[15px] leading-relaxed text-white/75 [text-shadow:0_1px_12px_rgba(0,0,0,0.5)] sm:mt-5 sm:max-w-xl sm:text-lg'
          >
            {t.events.text}
          </Reveal>
        </div>

        <Reveal delay={200} className='mt-10 sm:mt-12 lg:mt-14'>
          <FeaturedEvent e={events[0]} />
        </Reveal>

        <div className='mx-auto mt-3 max-w-3xl space-y-2.5 sm:mt-4 sm:space-y-3'>
          {events.slice(1).map((e, i) => (
            <Reveal key={e.name} delay={i * 80} distance={18}>
              <EventItem
                e={e}
                open={openIdx === i}
                onToggle={() => setOpenIdx((v) => (v === i ? null : i))}
              />
            </Reveal>
          ))}
        </div>

        <Reveal delay={120} className='mt-7 text-center sm:mt-8'>
          <a
            href='#athletes'
            className='group inline-flex items-center gap-2 font-sans text-xs font-bold uppercase tracking-[0.16em] text-[#FFC900] transition-colors hover:text-white'
          >
            {t.events.whoPerforms}
            <ArrowRight className='h-4 w-4 transition-transform duration-200 group-hover:translate-x-1' />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
