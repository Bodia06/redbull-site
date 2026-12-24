import { useState } from 'react'
import { ArrowRight } from 'lucide-react'

import { cn } from '@/utils/cn'
import { clamp01 } from '@/utils/clamp'
import { useScrollProgress } from '@/hooks/useScrollProgress'
import { useParallax } from '@/hooks/useParallax'
import { useI18n } from '@/i18n/I18nContext'
import { useContent } from '@/i18n/useContent'
import { Reveal } from './Reveal'
import { AthleteCard } from './ui/AthleteCard'

export function Athletes() {
  const { t } = useI18n()
  const { athletes: athletesData } = useContent()
  const athleteHighlights = t.athletes.highlights
  const [ref, p] = useScrollProgress(0.26)
  const orbRef = useParallax(0.2, 90)
  const line = clamp01((p - 0.02) / 0.22)

  const [openIndex, setOpenIndex] = useState(null)
  const toggle = (i) => setOpenIndex((cur) => (cur === i ? null : i))

  return (
    <section
      ref={ref}
      id='athletes'
      className='relative flex min-h-screen flex-col justify-center overflow-hidden px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24'
    >
      <div className='pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-[#05060f]/15 via-[#0a0d24]/40 to-[#05060f]/15' />
      <div
        ref={orbRef}
        className='pointer-events-none absolute inset-x-0 top-24 -z-10 mx-auto aspect-square w-[70vw] max-w-130 rounded-full bg-[radial-gradient(circle,rgba(230,0,40,0.16),transparent_70%)] blur-3xl'
      />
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
            {t.athletes.eyebrow}
            <span className='h-px w-6 bg-gradient-to-l from-transparent to-[#FFC900] sm:w-8' />
          </Reveal>

          <h2 className='mt-5 font-display text-[clamp(2rem,7vw,4rem)] uppercase leading-[0.95] tracking-tight text-white drop-shadow-[0_2px_24px_rgba(0,0,0,0.55)] sm:mt-6'>
            {t.athletes.title.map((word, i, arr) => (
              <Reveal
                as='span'
                key={word}
                delay={120 + i * 100}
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
            delay={460}
            className='mx-auto mt-4 max-w-md text-pretty font-body text-[15px] leading-relaxed text-white/75 [text-shadow:0_1px_12px_rgba(0,0,0,0.5)] sm:mt-5 sm:max-w-xl sm:text-lg'
          >
            {t.athletes.text}
          </Reveal>
        </div>

        <div className='mx-auto mt-10 grid max-w-md grid-cols-1 gap-4 sm:mt-14 sm:max-w-2xl sm:grid-cols-2 sm:gap-5 lg:mt-16 lg:max-w-5xl lg:grid-cols-3 lg:gap-6'>
          {athletesData.map((a, i) => (
            <Reveal key={i} variant='scale' delay={Math.min(i, 3) * 80}>
              <AthleteCard
                a={a}
                flipped={openIndex === i}
                onToggle={() => toggle(i)}
              />
            </Reveal>
          ))}
        </div>

        <Reveal
          delay={120}
          className='relative mx-auto mt-8 max-w-3xl overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#001489]/30 via-[#0a0d24]/55 to-[#E60028]/20 sm:mt-10'
        >
          <span
            aria-hidden='true'
            className='pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FFC900]/50 to-transparent'
          />
          <div className='flex flex-col divide-y divide-white/10 sm:flex-row sm:divide-x sm:divide-y-0'>
            <div className='grid flex-1 grid-cols-3 divide-x divide-white/10'>
              {athleteHighlights.map((s) => (
                <div
                  key={s.label}
                  className='flex flex-col items-center px-2 py-5 text-center sm:px-4 sm:py-7'
                >
                  <span className='font-display text-[clamp(1.65rem,6vw,2.5rem)] leading-none text-white'>
                    {s.num}
                  </span>
                  <span className='mt-2 font-sans text-[9px] font-semibold uppercase leading-tight tracking-[0.16em] text-white/55 sm:text-[11px]'>
                    {s.label}
                  </span>
                </div>
              ))}
            </div>

            <a
              href='#events'
              className='group flex items-center justify-center gap-2 bg-white/[0.02] px-6 py-4 font-sans text-[11px] font-bold uppercase tracking-[0.16em] text-[#FFC900] transition-colors hover:bg-white/[0.06] hover:text-white sm:shrink-0 sm:px-8 sm:py-0'
            >
              {t.athletes.calendar}
              <ArrowRight className='h-4 w-4 transition-transform duration-200 group-hover:translate-x-1' />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
