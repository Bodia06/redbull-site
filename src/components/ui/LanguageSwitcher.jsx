import { cn } from '@/utils/cn'
import { LANGUAGES, useI18n } from '@/i18n/I18nContext'

export function LanguageSwitcher({ className }) {
  const { lang, setLang, t } = useI18n()

  return (
    <div
      role='group'
      aria-label={t.header.language}
      className={cn(
        'flex items-center gap-0.5 rounded-full border border-white/15 bg-white/[0.04] p-0.5',
        className,
      )}
    >
      {LANGUAGES.map((l) => {
        const active = l.code === lang
        return (
          <button
            key={l.code}
            type='button'
            lang={l.code}
            title={l.name}
            aria-pressed={active}
            onClick={() => setLang(l.code)}
            className={cn(
              'rounded-full px-1.5 py-1 font-sans text-[10px] font-bold uppercase tracking-[0.08em] transition-colors duration-150 min-[380px]:px-2 sm:px-2.5 sm:text-[11px] sm:tracking-[0.12em]',
              active
                ? 'bg-[#FFC900] text-[#0a1240]'
                : 'text-white/60 hover:text-white',
            )}
          >
            {l.label}
          </button>
        )
      })}
    </div>
  )
}
