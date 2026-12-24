import { useI18n } from '@/i18n/I18nContext'

export function AthleteCard({ a, flipped, onToggle }) {
  const { t } = useI18n()

  return (
    <div
      className='aspect-[4/5] w-full cursor-pointer select-none [perspective:1200px]'
      role='button'
      tabIndex={0}
      aria-pressed={flipped}
      aria-label={t.athletes.aria(a.name, a.discipline, flipped)}
      onClick={onToggle}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onToggle()
        }
      }}
    >
      <div
        className='relative h-full w-full transition-transform duration-[650ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none'
        style={{
          transformStyle: 'preserve-3d',
          WebkitTransformStyle: 'preserve-3d',
          willChange: 'transform',
          transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
        }}
      >
        <div
          className='absolute inset-0 overflow-hidden rounded-2xl border border-white/10 bg-[#0a0d24]'
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transform: 'translateZ(1px)',
          }}
        >
          <img
            src={a.photo}
            alt={`${a.name} — ${a.discipline}`}
            loading='lazy'
            width='560'
            height='760'
            className='absolute inset-0 h-full w-full object-cover object-[center_25%] grayscale-[0.15]'
          />
          <div className='absolute inset-0 bg-gradient-to-t from-[#05060f] via-[#05060f]/35 to-transparent' />
          <div
            className='absolute inset-x-0 bottom-0 h-1'
            style={{ background: a.color }}
          />

          <span
            className='absolute left-3 top-3 grid h-8 w-8 place-items-center rounded-full ring-1 ring-inset ring-white/20 sm:h-9 sm:w-9'
            style={{ background: `${a.color}d9`, color: '#fff' }}
          >
            <a.Icon className='h-4 w-4' strokeWidth={2.4} />
          </span>

          <div className='absolute inset-x-0 bottom-0 p-4 sm:p-5'>
            <p className='font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-[#FFC900] sm:text-[11px]'>
              {a.discipline}
            </p>
            <h3 className='mt-1 font-display text-xl uppercase leading-[0.95] tracking-tight text-white [text-shadow:0_2px_14px_rgba(0,0,0,0.8)] sm:text-2xl'>
              {a.name}
            </h3>
            <p className='mt-1 font-sans text-[11px] uppercase tracking-wide text-white/65 sm:text-xs'>
              {a.flag} {a.country}
            </p>
          </div>
        </div>

        <div
          className='absolute inset-0 overflow-hidden rounded-2xl border'
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transform: 'rotateY(180deg) translateZ(1px)',
            borderColor: `${a.color}55`,
            backgroundColor: '#0a0d24',
          }}
        >
          <img
            src={a.photo}
            alt=''
            loading='lazy'
            className='absolute inset-0 h-full w-full object-cover object-[center_25%] opacity-20 grayscale'
          />
          <div
            className='absolute inset-0'
            style={{
              background: `linear-gradient(158deg, ${a.color}3d, #0a0d24 62%)`,
            }}
          />

          <div className='relative flex h-full flex-col justify-between p-5 sm:p-6'>
            <div className='flex items-center gap-3'>
              <img
                src={a.photo}
                alt=''
                loading='lazy'
                className='h-12 w-12 shrink-0 rounded-full border-2 object-cover object-[center_25%]'
                style={{ borderColor: `${a.color}99` }}
              />
              <div className='min-w-0'>
                <p className='font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-[#FFC900] sm:text-[11px]'>
                  {a.discipline}
                </p>
                <h3 className='truncate font-display text-base uppercase leading-tight tracking-tight text-white sm:text-lg'>
                  {a.name}
                </h3>
                <p className='font-sans text-[10px] uppercase tracking-wide text-white/55 sm:text-[11px]'>
                  {a.flag} {a.country}
                </p>
              </div>
            </div>

            <p className='my-4 text-[13px] leading-snug text-white/85 sm:text-sm sm:leading-relaxed'>
              {a.line}
            </p>

            <div className='grid grid-cols-2 gap-x-3 gap-y-2 border-t border-white/15 pt-4'>
              {a.stats.map((st) => (
                <div key={st.k} className='min-w-0'>
                  <span className='flex items-baseline gap-1 whitespace-nowrap'>
                    <span
                      className='font-display text-[1.6rem] leading-none sm:text-[1.75rem]'
                      style={{ color: a.color }}
                    >
                      {st.v}
                    </span>
                    {st.unit && (
                      <span className='font-sans text-[10px] font-semibold uppercase tracking-wide text-white/60'>
                        {st.unit}
                      </span>
                    )}
                  </span>
                  <span className='mt-1.5 block font-sans text-[9px] uppercase leading-tight tracking-[0.1em] text-white/55 sm:text-[10px]'>
                    {st.k}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
