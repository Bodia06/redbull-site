import { Play } from 'lucide-react'

import { cn } from '@/utils/cn'
import { clamp01 } from '@/utils/clamp'
import { useScrollProgress } from '@/hooks/useScrollProgress'
import { useParallax } from '@/hooks/useParallax'
import { mediaSocials } from '@/data/data'
import { useI18n } from '@/i18n/I18nContext'
import { useContent } from '@/i18n/useContent'
import { Reveal } from './Reveal'

export function Media() {
  const { t } = useI18n()
  const { mediaClips, mediaFeatured } = useContent()
  const [ref, p] = useScrollProgress(0.26)
  const featRef = useParallax(0.055, 30)
  const line = clamp01((p - 0.02) / 0.22)

  return (
    <section
      ref={ref}
      id='media'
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
            {t.media.eyebrow}
            <span className='h-px w-6 bg-gradient-to-l from-transparent to-[#FFC900] sm:w-8' />
          </Reveal>

          <h2 className='mt-5 font-display text-[clamp(2rem,7vw,4rem)] uppercase leading-[0.95] tracking-tight text-white drop-shadow-[0_2px_24px_rgba(0,0,0,0.55)] sm:mt-6'>
            {t.media.title.map((word, i, arr) => (
              <Reveal
                as='span'
                key={word}
                delay={120 + i * 90}
                distance={24}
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
            {t.media.text}
          </Reveal>
        </div>

        <div className='mt-10 grid gap-4 sm:mt-14 lg:grid-cols-[1.55fr_1fr] lg:items-start lg:gap-6'>
          <Reveal variant='scale'>
            <a
              href={mediaFeatured.href}
              target='_blank'
              rel='noopener noreferrer'
              aria-label={t.media.watch(mediaFeatured.title)}
              className='group relative block overflow-hidden rounded-2xl border border-white/10 bg-[#0a0d24]'
            >
              <div className='relative aspect-video'>
                <div ref={featRef} className='absolute inset-0'>
                  <img
                    src={mediaFeatured.photo}
                    alt={t.media.videoAlt(mediaFeatured.title, mediaFeatured.tag)}
                    loading='lazy'
                    className='h-full w-full scale-[1.2] object-cover transition-transform duration-500 group-hover:scale-[1.24]'
                  />
                </div>
                <div className='absolute inset-0 bg-gradient-to-t from-[#05060f] via-[#05060f]/25 to-[#05060f]/10' />

                <span className='absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-[#05060f]/85 px-3 py-1 font-sans text-[10px] font-bold uppercase tracking-[0.15em] text-white'>
                  <span className='h-1.5 w-1.5 rounded-full bg-[#E60028]' />
                  Red Bull TV
                </span>

                <span className='absolute right-4 top-4 rounded-md bg-[#05060f]/80 px-2 py-1 font-sans text-[11px] font-semibold tabular-nums text-white'>
                  {mediaFeatured.duration}
                </span>

                <span className='absolute left-1/2 top-[42%] grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#FFC900] text-[#0a1240] shadow-[0_8px_30px_rgba(0,0,0,0.45)] ring-4 ring-white/10 transition-transform duration-300 group-hover:scale-110 sm:h-[4.5rem] sm:w-[4.5rem]'>
                  <Play className='h-6 w-6 translate-x-[8%] fill-current' />
                </span>
              </div>

              <div className='relative border-t border-white/10 bg-[#0a0d24] p-4 sm:p-5'>
                <span
                  className='font-sans text-[10px] font-bold uppercase tracking-[0.2em]'
                  style={{ color: mediaFeatured.color }}
                >
                  {mediaFeatured.tag}
                </span>
                <h3 className='mt-1 font-display text-lg uppercase leading-tight tracking-tight text-white sm:text-2xl'>
                  {mediaFeatured.title}
                </h3>
                <p className='mt-1 font-sans text-[11px] uppercase tracking-wide text-white/50'>
                  {mediaFeatured.views}
                </p>
              </div>
            </a>
          </Reveal>

          <Reveal delay={120} className='overflow-hidden rounded-2xl border border-white/10 bg-[#0a0d24]/60'>
            <p className='border-b border-white/10 px-4 py-3 font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-white/50'>
              {t.media.more}
            </p>
            <ul className='divide-y divide-white/[0.07]'>
              {mediaClips.map((c) => (
                <li key={c.title}>
                  <a
                    href={c.href}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='group flex items-center gap-3 p-2.5 transition-colors hover:bg-white/[0.04] sm:p-3'
                  >
                    <span className='relative aspect-video w-28 shrink-0 overflow-hidden rounded-lg sm:w-32'>
                      <img
                        src={c.photo}
                        alt={t.media.videoAlt(c.title, c.tag)}
                        loading='lazy'
                        className='absolute inset-0 h-full w-full object-cover object-[center_35%]'
                      />
                      <span className='absolute inset-0 grid place-items-center bg-black/25 opacity-0 transition-opacity group-hover:opacity-100'>
                        <span className='grid h-7 w-7 place-items-center rounded-full bg-[#FFC900] text-[#0a1240]'>
                          <Play className='h-3 w-3 translate-x-[8%] fill-current' />
                        </span>
                      </span>
                      <span className='absolute bottom-1 right-1 rounded bg-black/80 px-1 py-0.5 font-sans text-[9px] font-semibold tabular-nums text-white'>
                        {c.duration}
                      </span>
                    </span>

                    <span className='min-w-0 flex-1'>
                      <span
                        className='block font-sans text-[9px] font-bold uppercase tracking-[0.18em]'
                        style={{ color: c.color }}
                      >
                        {c.tag}
                      </span>
                      <span className='mt-0.5 block truncate font-display text-[15px] uppercase leading-tight tracking-tight text-white transition-colors group-hover:text-[#FFC900] sm:text-base'>
                        {c.title}
                      </span>
                      <span className='mt-0.5 block font-sans text-[10px] uppercase tracking-wide text-white/40'>
                        {c.views}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <a
              href='https://www.youtube.com/@redbull'
              target='_blank'
              rel='noopener noreferrer'
              className='block border-t border-white/10 px-4 py-3 text-center font-sans text-[11px] font-bold uppercase tracking-[0.16em] text-[#FFC900] transition-colors hover:bg-white/[0.04] hover:text-white'
            >
              {t.media.all}
            </a>
          </Reveal>
        </div>

        <Reveal
          delay={120}
          className='mx-auto mt-4 flex max-w-3xl flex-col items-center gap-4 rounded-2xl border border-white/10 bg-gradient-to-r from-[#001489]/25 to-[#E60028]/15 p-5 text-center sm:mt-6 sm:flex-row sm:justify-between sm:p-6 sm:text-left'
        >
          <div>
            <p className='font-sans text-sm font-bold uppercase tracking-[0.12em] text-white'>
              {t.media.ctaTitle}
            </p>
            <p className='mt-1 font-sans text-xs text-white/55'>
              {t.media.ctaText}
            </p>
          </div>
          <div className='flex shrink-0 items-center gap-3'>
            {mediaSocials.map((s, i) => (
              <a
                key={i}
                href={s.href}
                className='inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 font-sans text-xs font-semibold uppercase tracking-wide text-white/85 transition-colors hover:border-[#FFC900]/60 hover:bg-white/5 hover:text-white'
              >
                <s.Icon className='h-4 w-4 text-[#FFC900]' />
                {s.handle}
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
