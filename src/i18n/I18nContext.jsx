import { createContext, useContext, useEffect, useMemo, useState } from 'react'

import uk from './locales/uk'
import en from './locales/en'
import pl from './locales/pl'

export const LANGUAGES = [
  { code: 'uk', label: 'UA', name: 'Українська' },
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'pl', label: 'PL', name: 'Polski' }
]

const DICTIONARIES = { uk, en, pl }
const STORAGE_KEY = 'redbull-lang'
const isLang = (v) => v in DICTIONARIES

function detectLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (isLang(saved)) return saved
  } catch {}
  const browser = (navigator.language || '').slice(0, 2).toLowerCase()
  return isLang(browser) ? browser : 'en'
}

const I18nContext = createContext(null)

export function I18nProvider({ children }) {
  const [lang, setLangState] = useState(detectLang)

  const setLang = (next) => {
    if (!isLang(next)) return
    setLangState(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {}
  }

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const value = useMemo(
    () => ({ lang, setLang, t: DICTIONARIES[lang] }),
    [lang]
  )

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n must be used inside I18nProvider')
  return ctx
}
