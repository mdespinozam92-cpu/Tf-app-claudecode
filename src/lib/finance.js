import { convert, toUSD } from './currency'

export function todayISO() {
  const d = new Date()
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10)
}

export function currentMonthKey() {
  return todayISO().slice(0, 7)
}

export function signed(tx) {
  return tx.type === 'income' ? Number(tx.amount) || 0 : -(Number(tx.amount) || 0)
}

export function sortTransactions(transactions) {
  return [...transactions].sort((a, b) => {
    if (a.date !== b.date) return a.date < b.date ? 1 : -1
    return (b.createdAt ?? 0) - (a.createdAt ?? 0)
  })
}

/** Saldo de una cuenta en su propia moneda. */
export function accountBalance(account, transactions, rates) {
  return transactions
    .filter((tx) => tx.accountId === account.id)
    .reduce(
      (sum, tx) => sum + convert(signed(tx), tx.currency, account.currency, rates),
      Number(account.initialBalance) || 0,
    )
}

export function computeTotals(accounts, transactions, rates) {
  const month = currentMonthKey()
  const balanceUSD = accounts.reduce(
    (sum, acc) => sum + toUSD(accountBalance(acc, transactions, rates), acc.currency, rates),
    0,
  )
  let monthIncomeUSD = 0
  let monthExpenseUSD = 0
  for (const tx of transactions) {
    if (!tx.date?.startsWith(month)) continue
    const usd = toUSD(tx.amount, tx.currency, rates)
    if (tx.type === 'income') monthIncomeUSD += usd
    else monthExpenseUSD += usd
  }
  return { balanceUSD, monthIncomeUSD, monthExpenseUSD }
}

/** Suma en USD por categoría. `fromDate` (YYYY-MM-DD) es opcional. */
export function totalsByCategory(transactions, rates, type = 'expense', fromDate = null) {
  const map = new Map()
  for (const tx of transactions) {
    if (tx.type !== type) continue
    if (fromDate && tx.date < fromDate) continue
    map.set(tx.category, (map.get(tx.category) ?? 0) + toUSD(tx.amount, tx.currency, rates))
  }
  return [...map.entries()]
    .map(([category, total]) => ({ category, total }))
    .sort((a, b) => b.total - a.total)
}

/** Serie de los últimos `months` meses (incluido el actual). */
export function monthlySeries(transactions, rates, months = 6, locale = 'es-VE') {
  const now = new Date()
  const series = []
  for (let i = months - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1)
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
    const label = d.toLocaleDateString(locale, { month: 'short' }).replace('.', '')
    series.push({ key, label: label.charAt(0).toUpperCase() + label.slice(1), income: 0, expense: 0 })
  }
  const index = new Map(series.map((s) => [s.key, s]))
  for (const tx of transactions) {
    const bucket = index.get(tx.date?.slice(0, 7))
    if (!bucket) continue
    const usd = toUSD(tx.amount, tx.currency, rates)
    if (tx.type === 'income') bucket.income += usd
    else bucket.expense += usd
  }
  return series.map((s) => ({ ...s, net: s.income - s.expense }))
}

export function firstDayMonthsAgo(months) {
  const now = new Date()
  const d = new Date(now.getFullYear(), now.getMonth() - (months - 1), 1)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-01`
}
