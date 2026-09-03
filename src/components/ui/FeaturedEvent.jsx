import { MapPin, Play } from 'lucide-react'

import { fmtFull } from '@/utils/dateFormat'
import { useInView } from '@/hooks/useInView'
import { useParallax } from '@/hooks/useParallax'
import { useCountdown } from '@/hooks/useCountdown'

export function FeaturedEvent({ e }) {
  const [ref, inView] = useInView()
  const bgRef = useParallax(0.06, 34)
  const { parts, done } = useCountdown(e.date.getTime(), inView)

  return (
    <article
      ref={ref}
      className='relative min-h-[25rem] overflow-hidden rounded-3xl border border-white/10 bg-[#0a0d24] sm:min-h-[22rem]'
    >
      <div ref={bgRef} className='absolute inset-0'>
        <img
          src={e.photo}
          alt={e.name}
          loading='lazy'
          className='h-full w-full scale-[1.2] object-cover object-center'
        />
      </div>
      <div className='absolute inset-0 bg-gradient-to-t from-[#05060f] via-[#05060f]/85 to-[#05060f]/45' />
      <div className='absolute inset-0 bg-gradient-to-r from-[#05060f]/95 via-[#05060f]/45 to-transparent' />
      <div
        className='absolute inset-x-0 bottom-0 h-1'
        style={{ background: e.color }}
      />

      <div className='relative flex h-full flex-col justify-end gap-5 p-5 sm:gap-6 sm:p-7 md:flex-row md:items-end md:justify-between md:p-8 lg:p-10'>
        <div className='md:max-w-sm lg:max-w-md'>
          <div className='flex items-center gap-2'>
            <span className='relative flex h-2 w-2'>
              <span
                className='absolute inline-flex h-full w-full animate-ping rounded-full opacity-75'
                style={{ background: e.color }}
              />
              <span
                className='relative inline-flex h-2 w-2 rounded-full'
                style={{ background: e.color }}
              />
            </span>
            <span className='font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-[#FFC900] sm:text-[11px]'>
              Головна подія туру
            </span>
          </div>

          <h3 className='mt-3 font-display text-[clamp(1.9rem,6.5vw,3.25rem)] uppercase leading-[0.9] tracking-tight text-white drop-shadow-[0_2px_20px_rgba(0,0,0,0.65)]'>
            {e.name}
          </h3>

          <div className='mt-3 space-y-1 font-sans text-xs uppercase tracking-wide sm:text-[13px]'>
            <p className='flex items-center gap-2 text-white/80'>
              <MapPin className='h-4 w-4 shrink-0 text-[#FFC900]' />
              {e.flag} {e.place}
            </p>
            <p className='pl-6 text-white/55'>
              {fmtFull.format(e.date)} · {e.discipline}
            </p>
          </div>

          <div className='mt-5 flex flex-wrap gap-2.5 sm:mt-6 sm:gap-3'>
            <a
              href='#events'
              className='inline-flex items-center gap-2 rounded-full bg-[#FFC900] px-5 py-2.5 font-sans text-[11px] font-bold uppercase tracking-[0.12em] text-[#0a1240] transition-transform duration-200 hover:scale-[1.03] active:scale-95 sm:px-6 sm:py-3 sm:text-xs'
            >
              Купити квитки
            </a>
            <a
              href='#media'
              className='inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-2.5 font-sans text-[11px] font-bold uppercase tracking-[0.12em] text-white transition-colors duration-200 hover:border-white/60 hover:bg-white/5 sm:px-5 sm:py-3 sm:text-xs'
            >
              <Play className='h-3.5 w-3.5 fill-current' />
              Хайлайти
            </a>
          </div>
        </div>

        <div className='shrink-0'>
          <p className='mb-2 font-sans text-[10px] uppercase tracking-[0.2em] text-white/60'>
            {done ? 'Уже почалося' : 'До старту'}
          </p>
          <div className='flex w-full divide-x divide-white/10 overflow-hidden rounded-xl border border-white/10 bg-[#05060f]/65 sm:w-auto'>
            {parts.map((part) => (
              <div
                key={part.k}
                className='flex-1 px-2 py-2.5 text-center sm:flex-none sm:min-w-[4.25rem] sm:px-3 sm:py-3'
              >
                <span className='block font-display text-[1.65rem] leading-none tabular-nums text-white sm:text-[1.9rem]'>
                  {String(part.v).padStart(2, '0')}
                </span>
                <span className='mt-1 block font-sans text-[9px] uppercase tracking-[0.12em] text-white/50'>
                  {part.k}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </article>
  )
}
