import { Trash2 } from 'lucide-react'
import { getCategory } from '../lib/categories'
import { toUSD } from '../lib/currency'
import { useFinance } from '../context/useFinance'

export default function TransactionItem({ tx, onDelete }) {
  const { t, fmt, fmtUSD, rates, accounts, locale, displayCurrency } = useFinance()
  const cat = getCategory(tx.category)
  const Icon = cat.icon
  const isIncome = tx.type === 'income'
  const account = accounts.find((a) => a.id === tx.accountId)
  const date = new Date(`${tx.date}T00:00:00`).toLocaleDateString(locale, { day: '2-digit', month: 'short' })
  const showConverted = tx.currency !== displayCurrency

  return (
    <li className="group flex items-center gap-3 py-3">
      <div
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
        style={{ backgroundColor: `${cat.color}22`, color: cat.color }}
      >
        <Icon size={18} />
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-slate-100">{tx.description}</p>
        <p className="truncate text-xs text-slate-500">
          {t(`cat_${tx.category}`)} · {date}
          {account ? ` · ${account.name}` : ''}
        </p>
      </div>
      <div className="text-right">
        <p className={`text-sm font-semibold ${isIncome ? 'text-emerald-400' : 'text-rose-400'}`}>
          {isIncome ? '+' : '-'}
          {fmt(Number(tx.amount), tx.currency)}
        </p>
        {showConverted && (
          <p className="text-[11px] text-slate-500">≈ {fmtUSD(toUSD(tx.amount, tx.currency, rates))}</p>
        )}
      </div>
      {onDelete && (
        <button
          type="button"
          onClick={() => onDelete(tx)}
          className="rounded-lg p-1.5 text-slate-600 transition hover:bg-rose-500/10 hover:text-rose-400"
          aria-label={t('delete')}
        >
          <Trash2 size={16} />
        </button>
      )}
    </li>
  )
}
