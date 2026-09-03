import { Droplets } from 'lucide-react'

import { cn } from '@/utils/cn'
import { clamp01 } from '@/utils/clamp'
import { useScrollProgress } from '@/hooks/useScrollProgress'
import { useInView } from '@/hooks/useInView'
import { benefitsItems } from '@/data/data'
import { Reveal } from './Reveal'

export function Benefits() {
  const [ref, p] = useScrollProgress(0.26)
  const [gridRef, beams] = useInView()

  const line = clamp01((p - 0.02) / 0.22)

  return (
    <section
      ref={ref}
      id='about'
      className='relative flex min-h-screen flex-col justify-center overflow-hidden px-6 py-24 sm:px-10'
    >
      <div className='pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-[#05060f]/10 via-[#0a0d24]/35 to-[#05060f]/15' />

      <div className='pointer-events-none absolute inset-x-0 top-0 h-px'>
        <div
          className='mx-auto h-full bg-gradient-to-r from-transparent via-[#E60028]/60 to-transparent'
          style={{ width: `${line * 100}%` }}
        />
      </div>

      <div className='relative mx-auto w-full max-w-6xl'>
        <div className='mx-auto max-w-2xl text-center'>
          <Reveal
            as='p'
            distance={16}
            className='flex items-center justify-center gap-3 font-sans text-xs font-semibold uppercase tracking-[0.35em] text-white/60'
          >
            <span className='h-px w-8 bg-gradient-to-r from-transparent to-[#FFC900]' />
            Що в банці
            <span className='h-px w-8 bg-gradient-to-l from-transparent to-[#FFC900]' />
          </Reveal>

          <h2 className='mt-6 font-display text-[clamp(2.25rem,6vw,4rem)] uppercase leading-[0.95] tracking-tight text-white drop-shadow-[0_2px_24px_rgba(0,0,0,0.55)]'>
            {['Формула,', 'що', 'окриляє'].map((word, i) => (
              <Reveal
                as='span'
                key={word}
                delay={120 + i * 110}
                distance={26}
                className={cn(
                  'inline-block',
                  word === 'окриляє' && 'text-[#FFC900]',
                )}
              >
                {word}
                {i < 2 ? ' ' : ''}
              </Reveal>
            ))}
          </h2>

          <Reveal
            as='p'
            delay={420}
            className='mx-auto mt-5 max-w-xl text-pretty font-body text-base leading-relaxed text-white/75 [text-shadow:0_1px_12px_rgba(0,0,0,0.5)] sm:text-lg'
          >
            Кожна банка Red Bull — це вивірений склад, який працює разом: додає
            енергії, загострює увагу й допомагає витримати темп цілий день.
          </Reveal>
        </div>

        <div
          ref={gridRef}
          className='mx-auto mt-12 grid max-w-5xl gap-3 sm:mt-16 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4'
        >
          {benefitsItems.map((it, i) => (
            <Reveal key={it.title} variant='scale' delay={i * 110}>
              <article className='group relative flex h-full flex-col items-center rounded-2xl border border-white/10 bg-[#0a0d24]/80 p-6 text-center transition-[transform,border-color,background-color] duration-300 hover:-translate-y-1.5 hover:border-white/20 hover:bg-[#0a0d24]/90'>
                {beams && (
                  <svg
                    aria-hidden='true'
                    className='pointer-events-none absolute inset-0 h-full w-full overflow-visible'
                  >
                    <rect
                      x='1'
                      y='1'
                      rx='15'
                      fill='none'
                      stroke='#FFC900'
                      strokeWidth='1.5'
                      strokeLinecap='round'
                      pathLength='100'
                      strokeDasharray='16 84'
                      className='opacity-70 [filter:drop-shadow(0_0_3px_rgba(255,201,0,0.65))]'
                      style={{
                        width: 'calc(100% - 2px)',
                        height: 'calc(100% - 2px)',
                        animation: `card-beam 5s linear ${i * -1.2}s infinite`,
                      }}
                    />
                  </svg>
                )}

                <span
                  aria-hidden='true'
                  className='absolute right-4 top-3 font-display text-3xl leading-none text-white/10'
                >
                  {String(i + 1).padStart(2, '0')}
                </span>

                <span className='relative grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-[#FFC900]/20 to-[#E60028]/10 text-[#FFC900] ring-1 ring-inset ring-white/10'>
                  <it.Icon className='h-6 w-6' strokeWidth={2.2} />
                </span>

                <h3 className='relative mt-5 font-display text-xl uppercase tracking-tight text-white'>
                  {it.title}
                </h3>
                <span
                  aria-hidden='true'
                  className='relative mt-3 h-px w-8 bg-[#FFC900]/40'
                />
                <p className='relative mt-3 text-sm leading-relaxed text-white/55'>
                  {it.text}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal
          delay={120}
          className='mx-auto mt-4 flex max-w-3xl flex-col items-center gap-3 rounded-2xl border border-white/10 bg-gradient-to-r from-[#001489]/25 to-[#E60028]/15 p-6 text-center sm:mt-5'
        >
          <div className='flex items-center gap-3'>
            <Droplets
              className='h-5 w-5 shrink-0 text-[#FFC900]'
              strokeWidth={2.2}
            />
            <p className='font-body text-sm text-white/75 sm:text-base'>
              <span className='font-sans font-bold uppercase tracking-wide text-white'>
                Red Bull Sugarfree
              </span>{' '}
              — той самий смак і формула, без цукру та калорій.
            </p>
          </div>
          <a
            href='#drinks'
            className='font-sans text-xs font-bold uppercase tracking-[0.14em] text-[#FFC900] transition-colors hover:text-white'
          >
            Усі смаки →
          </a>
        </Reveal>
      </div>
    </section>
  )
}
