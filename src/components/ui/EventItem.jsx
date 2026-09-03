import { ChevronDown, Play } from 'lucide-react'

import { cn } from '@/utils/cn'
import { fmtDay, fmtLong, monthOf } from '@/utils/dateFormat'

export function EventItem({ e, open, onToggle }) {
  return (
    <div
      className={cn(
        'overflow-hidden rounded-2xl border transition-colors duration-200',
        open
          ? 'border-white/25 bg-[#0a0d24]/90'
          : 'border-white/10 bg-[#0a0d24]/65 hover:border-white/20 hover:bg-[#0a0d24]/85',
      )}
    >
      <button
        type='button'
        onClick={onToggle}
        aria-expanded={open}
        className='flex w-full items-center gap-3.5 p-3 text-left outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#FFC900]/50 sm:gap-5 sm:p-4'
      >
        <div
          className='grid shrink-0 place-items-center rounded-xl px-2.5 py-2 text-center sm:px-4 sm:py-2.5'
          style={{
            backgroundColor: `${e.color}1f`,
            boxShadow: `inset 0 0 0 1px ${e.color}44`,
          }}
        >
          <span className='font-display text-xl leading-none text-white sm:text-[1.7rem]'>
            {fmtDay.format(e.date)}
          </span>
          <span
            className='mt-0.5 font-sans text-[9px] font-bold uppercase tracking-wide sm:text-[10px]'
            style={{ color: e.color }}
          >
            {monthOf(e.date)}
          </span>
        </div>

        <div className='min-w-0 flex-1'>
          <div className='flex items-center gap-2'>
            <span
              className='inline-block h-1.5 w-1.5 shrink-0 rounded-full'
              style={{ background: e.color }}
            />
            <span className='truncate font-sans text-[10px] font-bold uppercase tracking-[0.16em] text-[#FFC900]'>
              {e.discipline}
            </span>
          </div>
          <h3 className='mt-1 font-display text-base uppercase leading-tight tracking-tight text-white sm:truncate sm:text-xl'>
            {e.name}
          </h3>
          <p className='mt-0.5 truncate font-sans text-[11px] uppercase tracking-wide text-white/50 sm:text-xs'>
            {e.flag} {e.place}
          </p>
        </div>

        <span
          className={cn(
            'grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-all duration-300 motion-reduce:transition-none',
            open
              ? 'rotate-180 border-[#FFC900]/40 bg-[#FFC900]/10 text-[#FFC900]'
              : 'border-white/15 text-white/45',
          )}
        >
          <ChevronDown className='h-4 w-4' />
        </span>
      </button>

      <div
        className={cn(
          'grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none',
          open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
        )}
      >
        <div className='overflow-hidden'>
          <div
            className={cn(
              'border-t px-3 pb-4 pt-4 transition-opacity duration-300 sm:px-4',
              open ? 'opacity-100 delay-100' : 'opacity-0',
            )}
            style={{ borderColor: `${e.color}33` }}
          >
            <div className='sm:flex sm:items-start sm:gap-8'>
              <p className='text-[13px] leading-relaxed text-white/75 sm:flex-1 sm:text-sm'>
                {e.about}
              </p>

              <dl className='mt-4 space-y-2 sm:mt-0 sm:w-52 sm:shrink-0 lg:w-60'>
                {[
                  ['Дата', fmtLong.format(e.date)],
                  ['Формат', e.format],
                  ['Трансляція', e.broadcast],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt className='font-sans text-[10px] uppercase tracking-[0.14em] text-white/40'>
                      {k}
                    </dt>
                    <dd className='font-sans text-[11px] uppercase leading-snug tracking-wide text-white/85'>
                      {v}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className='mt-5 flex flex-wrap gap-2.5'>
              <a
                href='#events'
                className='inline-flex items-center gap-1.5 rounded-full bg-[#FFC900] px-4 py-2 font-sans text-[11px] font-bold uppercase tracking-[0.1em] text-[#0a1240] transition-transform duration-200 hover:scale-[1.03] active:scale-95'
              >
                Купити квитки
              </a>
              <a
                href='#media'
                className='inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 font-sans text-[11px] font-bold uppercase tracking-[0.1em] text-white transition-colors duration-200 hover:border-white/50'
              >
                <Play className='h-3 w-3 fill-current' />
                Торішні хайлайти
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
