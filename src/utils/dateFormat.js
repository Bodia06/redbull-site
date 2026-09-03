export const fmtFull = new Intl.DateTimeFormat('uk-UA', { day: 'numeric', month: 'long' })

export const fmtLong = new Intl.DateTimeFormat('uk-UA', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
})

export const fmtDay = new Intl.DateTimeFormat('uk-UA', { day: '2-digit' })

const fmtMonth = new Intl.DateTimeFormat('uk-UA', { month: 'short' })

export const monthOf = (d) => fmtMonth.format(d).replace(/[^\p{L}\p{N}]+$/u, '')
