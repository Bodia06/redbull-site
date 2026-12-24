const LOCALES = { uk: 'uk-UA', en: 'en-GB', pl: 'pl-PL' }
const cache = {}

export function getDateFormats(lang) {
  if (cache[lang]) return cache[lang]

  const locale = LOCALES[lang] ?? LOCALES.en
  const fmtMonth = new Intl.DateTimeFormat(locale, { month: 'short' })

  cache[lang] = {
    fmtFull: new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long' }),
    fmtLong: new Intl.DateTimeFormat(locale, {
      weekday: 'long',
      day: 'numeric',
      month: 'long'
    }),
    fmtDay: new Intl.DateTimeFormat(locale, { day: '2-digit' }),
    monthOf: (d) => fmtMonth.format(d).replace(/[^\p{L}\p{N}]+$/u, '')
  }
  return cache[lang]
}
