import { Trash2 } from 'lucide-react'
import { ACCOUNT_TYPES } from './accountTypes'
import { toUSD } from '../lib/currency'
import { useFinance } from '../context/useFinance'

export default function AccountCard({ account, onDelete }) {
  const { t, fmt, fmtUSD, rates, displayCurrency } = useFinance()
  const meta = ACCOUNT_TYPES[account.type] ?? ACCOUNT_TYPES.other
  const Icon = meta.icon
  const canDelete = account.movementCount === 0

  return (
    <div className={`relative overflow-hidden rounded-2xl border border-slate-800 bg-gradient-to-br ${meta.gradient} p-4`}>
      <div className="flex items-start justify-between">
        <div className={`flex h-10 w-10 items-center justify-center rounded-xl bg-slate-950/40 ${meta.accent}`}>
          <Icon size={20} />
        </div>
        <button
          type="button"
          onClick={() => canDelete && onDelete(account)}
          disabled={!canDelete}
          title={canDelete ? t('delete') : t('account_has_movements')}
          aria-label={t('delete')}
          className="rounded-lg p-1.5 text-slate-500 transition enabled:hover:bg-rose-500/10 enabled:hover:text-rose-400 disabled:cursor-not-allowed disabled:opacity-30"
        >
          <Trash2 size={15} />
        </button>
      </div>
      <p className="mt-4 truncate text-sm font-medium text-slate-300">{account.name}</p>
      <p className={`truncate text-xl font-bold ${account.balance < 0 ? 'text-rose-300' : 'text-white'}`}>
        {fmt(account.balance, account.currency)}
      </p>
      <div className="mt-1 flex items-center justify-between text-[11px] text-slate-400">
        <span>{t('movements_count', { n: account.movementCount })}</span>
        {account.currency !== displayCurrency && (
          <span>≈ {fmtUSD(toUSD(account.balance, account.currency, rates))}</span>
        )}
      </div>
    </div>
  )
}
