import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Menu, X } from 'lucide-react'

import { cn } from '@/utils/cn'
import { useI18n } from '@/i18n/I18nContext'
import { useContent } from '@/i18n/useContent'
import { LanguageSwitcher } from './ui/LanguageSwitcher'

export function SiteHeader() {
  const { t } = useI18n()
  const { siteNav } = useContent()
  const [active, setActive] = useState(0)
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const suppressObserverRef = useRef(false)
  const suppressTimerRef = useRef(0)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const ids = siteNav.map((n) => n.href.slice(1))
    const els = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean)
    if (!els.length || typeof IntersectionObserver === 'undefined') return

    const io = new IntersectionObserver(
      (entries) => {
        if (suppressObserverRef.current) return
        for (const en of entries) {
          if (!en.isIntersecting) continue
          const idx = ids.indexOf(en.target.id)
          if (idx !== -1) setActive(idx)
        }
      },
      { threshold: 0, rootMargin: '-42% 0px -52% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [siteNav])

  useEffect(() => {
    const onScrollEnd = () => {
      suppressObserverRef.current = false
    }
    window.addEventListener('scrollend', onScrollEnd)
    return () => {
      window.removeEventListener('scrollend', onScrollEnd)
      window.clearTimeout(suppressTimerRef.current)
    }
  }, [])

  const select = (idx) => {
    suppressObserverRef.current = true
    window.clearTimeout(suppressTimerRef.current)
    suppressTimerRef.current = window.setTimeout(() => {
      suppressObserverRef.current = false
    }, 1000)
    setActive(idx)
    setOpen(false)
  }

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 flex items-center justify-center px-6 transition-[padding,background-color,border-color,box-shadow] duration-300 sm:px-10',
          scrolled
            ? 'border-b border-white/10 bg-[#05060f]/85 py-3.5 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.6)]'
            : 'border-b border-transparent py-6',
        )}
      >
        <div
          className={cn(
            'pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#05060f]/70 via-[#05060f]/25 to-transparent transition-opacity duration-300',
            scrolled && 'opacity-0',
          )}
        />

        <a
          href='#home'
          onClick={() => select(0)}
          className='absolute left-6 top-1/2 z-10 -translate-y-1/2 select-none font-display text-xl leading-none tracking-wide sm:left-10'
        >
          <span className='text-white'>RED</span>
          <span className='text-[#FFC900]'>BULL</span>
        </a>

        <nav aria-label={t.header.mainNav} className='relative hidden lg:block'>
          <ul className='flex items-center gap-6 xl:gap-9'>
            {siteNav.map((item, idx) => {
              const isActive = active === idx
              return (
                <li key={item.label}>
                  <a
                    href={item.href}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => select(idx)}
                    className={cn(
                      'relative block py-1 font-sans text-[13px] font-semibold uppercase tracking-[0.18em] transition-colors duration-150',
                      isActive
                        ? 'text-[#FFC900]'
                        : 'text-white/60 hover:text-white',
                    )}
                  >
                    {item.label}
                    <span
                      aria-hidden='true'
                      className='pointer-events-none absolute inset-x-0 -bottom-1 h-[2px] bg-gradient-to-r from-[#E60028] to-[#FFC900] transition-transform duration-[400ms] ease-out motion-reduce:transition-none'
                      style={{
                        transformOrigin: 'left',
                        transform: isActive ? 'scaleX(1)' : 'scaleX(0)',
                      }}
                    />
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <LanguageSwitcher className='absolute right-16 top-1/2 z-10 -translate-y-1/2 sm:right-20 lg:right-10' />

        <button
          type='button'
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? t.header.closeMenu : t.header.openMenu}
          aria-expanded={open}
          className='absolute right-5 top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center text-white transition-colors hover:text-[#FFC900] sm:right-9 lg:hidden'
        >
          {open ? <X className='h-6 w-6' /> : <Menu className='h-6 w-6' />}
        </button>
      </header>

      <div
        aria-hidden={!open}
        onClick={(e) => {
          if (e.target === e.currentTarget) setOpen(false)
        }}
        className={cn(
          'fixed inset-0 z-40 flex flex-col bg-[#05060f] transition-opacity duration-300 lg:hidden',
          open
            ? 'pointer-events-auto opacity-100'
            : 'pointer-events-none opacity-0',
        )}
      >
        <div className='pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#E60028] via-[#FFC900] to-[#E60028]' />

        <nav
          aria-label={t.header.mobileNav}
          className='flex flex-1 flex-col justify-center px-8'
        >
          {siteNav.map((item, idx) => {
            const isActive = active === idx
            return (
              <a
                key={item.label}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                onClick={() => select(idx)}
                className={cn(
                  'group flex items-center justify-between border-b border-white/10 py-5 font-display text-[2rem] uppercase leading-none tracking-tight transition-all duration-300',
                  isActive ? 'text-[#FFC900]' : 'text-white/85 hover:text-white',
                  open ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0',
                )}
                style={{ transitionDelay: open ? `${100 + idx * 55}ms` : '0ms' }}
              >
                {item.label}
                <span
                  aria-hidden='true'
                  className='text-sm text-[#E60028] opacity-0 transition-opacity group-hover:opacity-100'
                >
                  ●
                </span>
              </a>
            )
          })}

          <a
            href='#drinks'
            onClick={() => setOpen(false)}
            className={cn(
              'mt-9 inline-flex items-center justify-center gap-2 self-start rounded-full bg-[#FFC900] px-7 py-3.5 font-sans text-sm font-bold uppercase tracking-[0.12em] text-[#0a1240] transition-all duration-300',
              open ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0',
            )}
            style={{
              transitionDelay: open ? `${100 + siteNav.length * 55}ms` : '0ms',
            }}
          >
            {t.header.buy}
            <ArrowRight className='h-4 w-4' />
          </a>
        </nav>
      </div>
    </>
  )
}
