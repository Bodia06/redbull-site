import { ArrowRight } from 'lucide-react'

import { HERO_SPARKS } from '@/constants/constants'
import { useI18n } from '@/i18n/I18nContext'
import { useContent } from '@/i18n/useContent'
import { Bull } from './ui/Bull'

export function Hero() {
  const { t } = useI18n()
  const { heroStats } = useContent()

  return (
    <section
      id='home'
      className='relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-24 sm:px-10'
    >
      <div
        className='clash-stage flex w-full max-w-4xl flex-col items-center'
        style={{ animation: 'clash-shake 0.45s ease-in-out 1s both' }}
      >
        <div className='relative h-[clamp(150px,26vh,260px)] w-full max-w-md sm:max-w-lg'>
          <div className='pointer-events-none absolute left-1/2 top-[34%] -translate-x-1/2 -translate-y-1/2'>
            <div className='relative grid place-items-center'>
              <div
                className='clash-sun col-start-1 row-start-1 aspect-square w-[clamp(180px,46vw,300px)] rounded-full bg-[radial-gradient(circle,rgba(255,201,0,0.45),transparent_70%)] blur-2xl'
                style={{ animation: 'clash-sun 1.15s ease-out 1.15s both' }}
              />
              <div
                className='clash-sun col-start-1 row-start-1 aspect-square w-[clamp(130px,32vw,210px)] rounded-full bg-[radial-gradient(circle,#FFD84D,#FFC400_55%,#F5A300_100%)]'
                style={{
                  animation: 'clash-sun 1s cubic-bezier(.2,.7,.2,1) 1.15s both',
                }}
              />
            </div>
          </div>

          <Bull side='left' />
          <Bull side='right' />

          <div
            className='pointer-events-none absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,#fff,rgba(255,255,255,0.6)_35%,transparent_72%)]'
            style={{ animation: 'clash-flash 0.55s ease-out 1s both' }}
          />
          <div
            className='pointer-events-none absolute left-1/2 top-1/2 h-40 w-40 rounded-full border-[3px] border-white/85'
            style={{ animation: 'clash-shock 0.6s ease-out 1s both' }}
          />
          <div
            className='pointer-events-none absolute left-1/2 top-1/2 h-40 w-40 rounded-full border-2 border-[#FFC900]/70'
            style={{ animation: 'clash-shock 0.7s ease-out 1.05s both' }}
          />
          {HERO_SPARKS.map((s, i) => (
            <span
              key={i}
              className='pointer-events-none absolute left-1/2 top-1/2 rounded-full'
              style={{
                width: s.size,
                height: s.size,
                background: s.color,
                boxShadow: `0 0 8px ${s.color}`,
                '--a': s.a,
                '--d': s.d,
                animation: `clash-spark 0.62s ease-out ${s.delay} both`,
              }}
            />
          ))}
        </div>

        <div className='relative z-10 mt-3 flex w-full flex-col items-center text-center sm:mt-5'>
          <p
            className='hero-rise font-sans text-[10px] font-semibold uppercase tracking-[0.3em] text-white/70 sm:text-xs sm:tracking-[0.42em]'
            style={{ animationDelay: '1.45s' }}
          >
            {t.hero.eyebrow}
          </p>

          <h1
            className='hero-rise mt-2 font-display text-[clamp(2.5rem,11vw,7.5rem)] uppercase leading-[0.85] tracking-tight text-white drop-shadow-[0_4px_30px_rgba(0,0,0,0.6)] sm:mt-3'
            style={{ animationDelay: '1.55s' }}
          >
            Red <span className='text-[#FFC900]'>Bull</span>
          </h1>

          <p
            className='hero-rise mt-3 max-w-[16ch] text-balance font-sans text-[clamp(0.95rem,3.6vw,1.6rem)] font-bold uppercase leading-tight tracking-[0.14em] text-white/85 sm:mt-4 sm:max-w-none sm:tracking-[0.28em]'
            style={{ animationDelay: '1.68s' }}
          >
            {t.hero.tagline}
          </p>

          <p
            className='hero-rise mt-4 max-w-[32ch] text-pretty font-body text-sm leading-relaxed text-white/70 sm:mt-5 sm:max-w-md sm:text-base'
            style={{ animationDelay: '1.8s' }}
          >
            {t.hero.text}
          </p>

          <div
            className='hero-rise mt-7 flex w-full max-w-xs flex-col gap-3 sm:mt-9 sm:w-auto sm:max-w-none sm:flex-row'
            style={{ animationDelay: '1.92s' }}
          >
            <a
              href='#drinks'
              className='group inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#FFC900] px-6 py-3.5 font-sans text-sm font-bold uppercase tracking-[0.1em] text-[#0a1240] transition-transform duration-200 hover:scale-[1.03] active:scale-95 sm:w-auto sm:px-8 sm:tracking-[0.12em]'
            >
              {t.hero.buy}
              <ArrowRight className='h-4 w-4 transition-transform duration-200 group-hover:translate-x-1' />
            </a>
            <a
              href='#about'
              className='inline-flex w-full items-center justify-center whitespace-nowrap rounded-full border border-white/25 px-6 py-3.5 font-sans text-sm font-bold uppercase tracking-[0.1em] text-white transition-colors duration-200 hover:border-white/60 hover:bg-white/5 sm:w-auto sm:px-8 sm:tracking-[0.12em]'
            >
              {t.hero.more}
            </a>
          </div>

          <dl
            className='hero-rise mt-8 grid w-full max-w-[22rem] grid-cols-3 gap-2 sm:mt-11 sm:max-w-lg sm:gap-3'
            style={{ animationDelay: '2.04s' }}
          >
            {heroStats.map((s, i) => (
              <div
                key={i}
                className='group relative flex flex-col items-center gap-2 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.06] px-1.5 py-3.5 transition-colors duration-200 hover:border-white/20 hover:bg-white/[0.1] sm:px-3 sm:py-4'
              >
                <span className='pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FFC900]/60 to-transparent' />

                <span className='grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#FFC900]/10 text-[#FFC900] ring-1 ring-inset ring-[#FFC900]/25 sm:h-9 sm:w-9'>
                  <s.Icon
                    className='h-4 w-4 sm:h-4.5 sm:w-4.5'
                    strokeWidth={2.4}
                  />
                </span>

                <dt className='flex items-baseline gap-0.5 leading-none text-white'>
                  <span className='font-display text-base sm:text-xl'>
                    {s.num}
                  </span>
                  {s.unit && (
                    <span className='font-sans text-[11px] font-semibold text-white/60'>
                      {s.unit}
                    </span>
                  )}
                </dt>
                <dd className='whitespace-nowrap font-sans text-[9px] uppercase tracking-wide text-white/45 sm:text-[10px]'>
                  {s.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
