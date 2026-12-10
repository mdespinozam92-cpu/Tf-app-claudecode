export const CURRENCIES = ['USD', 'EUR', 'Bs', 'USDT']

// rates = { USD, EUR, USDT } en Bs por 1 unidad.
function bsPerUnit(currency, rates) {
  if (currency === 'Bs') return 1
  const value = Number(rates?.[currency])
  return Number.isFinite(value) && value > 0 ? value : 0
}

export function toUSD(amount, currency, rates) {
  const value = Number(amount) || 0
  if (currency === 'USD') return value
  const usd = bsPerUnit('USD', rates)
  const unit = bsPerUnit(currency, rates)
  if (!usd || !unit) return 0
  return (value * unit) / usd
}

export function fromUSD(usdAmount, currency, rates) {
  const value = Number(usdAmount) || 0
  if (currency === 'USD') return value
  const usd = bsPerUnit('USD', rates)
  const unit = bsPerUnit(currency, rates)
  if (!usd || !unit) return 0
  return (value * usd) / unit
}

export function convert(amount, from, to, rates) {
  if (from === to) return Number(amount) || 0
  return fromUSD(toUSD(amount, from, rates), to, rates)
}

export function formatMoney(value, currency = 'USD', lang = 'es') {
  const num = Number.isFinite(value) ? value : 0
  const formatted = new Intl.NumberFormat(lang === 'en' ? 'en-US' : 'es-VE', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Math.abs(num))
  const sign = num < 0 ? '-' : ''
  if (currency === 'USD') return `${sign}$${formatted}`
  if (currency === 'EUR') return `${sign}€${formatted}`
  return `${sign}${formatted} ${currency}`
}

export function formatCompact(value, currency = 'USD', lang = 'es') {
  const num = Number.isFinite(value) ? value : 0
  const formatted = new Intl.NumberFormat(lang === 'en' ? 'en-US' : 'es-VE', {
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(num)
  if (currency === 'USD') return `$${formatted}`
  if (currency === 'EUR') return `€${formatted}`
  return `${formatted}`
}
