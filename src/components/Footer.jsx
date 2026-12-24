import { ArrowUp } from 'lucide-react'

import { footerSocials } from '@/data/data'
import { useI18n } from '@/i18n/I18nContext'
import { useContent } from '@/i18n/useContent'
import { FooterLink } from './ui/FooterLink'

export function Footer() {
  const { t } = useI18n()
  const { footerMore, siteNav } = useContent()
  const year = new Date().getFullYear()

  return (
    <footer className='relative overflow-hidden border-t border-white/10 bg-[#05060f]'>
      <div className='pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FFC900]/40 to-transparent' />
      <span
        aria-hidden='true'
        className='pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 select-none whitespace-nowrap font-display text-[clamp(3.5rem,17vw,11rem)] uppercase leading-none tracking-tighter text-white/[0.02]'
      >
        Redbull
      </span>

      <div className='relative mx-auto w-full max-w-5xl px-5 py-14 sm:px-8 sm:py-16 lg:px-10'>
        <div className='grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-[1.5fr_1fr_1fr] sm:gap-8'>
          <div className='col-span-2 sm:col-span-1'>
            <a
              href='#home'
              className='inline-block font-display text-2xl leading-none tracking-wide'
            >
              <span className='text-white'>RED</span>
              <span className='text-[#FFC900]'>BULL</span>
            </a>
            <p className='mt-4 max-w-xs font-body text-sm leading-relaxed text-white/55'>
              {t.footer.about}
            </p>
            <div className='mt-6 flex gap-2.5'>
              {footerSocials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target='_blank'
                  rel='noopener noreferrer'
                  aria-label={s.name}
                  className='grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-[#FFC900]/60 hover:bg-white/5 hover:text-[#FFC900]'
                >
                  <s.Icon className='h-[18px] w-[18px]' />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label={t.footer.sectionsLabel}>
            <p className='font-sans text-[11px] font-bold uppercase tracking-[0.22em] text-white/40'>
              {t.footer.sections}
            </p>
            <ul className='mt-4 space-y-2.5'>
              {siteNav.map((l) => (
                <FooterLink key={l.href} {...l} />
              ))}
            </ul>
          </nav>

          <nav aria-label={t.footer.moreLabel}>
            <p className='font-sans text-[11px] font-bold uppercase tracking-[0.22em] text-white/40'>
              {t.footer.more}
            </p>
            <ul className='mt-4 space-y-2.5'>
              {footerMore.map((l) => (
                <FooterLink key={l.label} {...l} />
              ))}
            </ul>
          </nav>
        </div>

        <div className='mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between'>
          <p className='text-center font-sans text-[11px] uppercase tracking-[0.14em] text-white/35 sm:text-left'>
            © {year} Red Bull · {t.footer.legal}
          </p>
          <a
            href='#home'
            className='group inline-flex items-center justify-center gap-1.5 self-center rounded-full border border-white/15 px-4 py-2 font-sans text-[11px] font-bold uppercase tracking-[0.16em] text-white/70 transition-colors hover:border-[#FFC900]/60 hover:text-white sm:self-auto'
          >
            {t.footer.top}
            <ArrowUp className='h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5' />
          </a>
        </div>
      </div>
    </footer>
  )
}
