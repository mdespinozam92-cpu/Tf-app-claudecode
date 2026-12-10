import { useState } from 'react'
import { ArrowDownRight, ArrowUpRight, ChevronRight, Eraser, Eye, EyeOff, RefreshCw } from 'lucide-react'
import TransactionItem from '../components/TransactionItem'
import CategoryBars from '../components/CategoryBars'
import EmptyState from '../components/EmptyState'
import { totalsByCategory, currentMonthKey } from '../lib/finance'
import { useFinance } from '../context/useFinance'

export default function Home({ onQuickAdd, onGoRates, onClear, onSeeAll }) {
  const { t, profile, totals, fmtUSD, sortedTransactions, transactions, rates, accounts, displayCurrency } = useFinance()
  const [hidden, setHidden] = useState(false)

  const recent = sortedTransactions.slice(0, 5)
  const categories = totalsByCategory(transactions, rates, 'expense', `${currentMonthKey()}-01`)
  const mask = (text) => (hidden ? '••••••' : text)
  const firstName = profile.name.trim().split(/\s+/)[0] || 'TF'

  const quickActions = [
    { label: t('income'), icon: ArrowUpRight, onClick: () => onQuickAdd('income'), cls: 'bg-emerald-500/15 text-emerald-400' },
    { label: t('expense'), icon: ArrowDownRight, onClick: () => onQuickAdd('expense'), cls: 'bg-rose-500/15 text-rose-400' },
    { label: t('qa_rates'), icon: RefreshCw, onClick: onGoRates, cls: 'bg-brand/15 text-brand-pale' },
    { label: t('qa_clear'), icon: Eraser, onClick: onClear, cls: 'bg-slate-700/40 text-slate-300' },
  ]

  return (
    <div className="space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-400">{t('welcome_sub')}</p>
          <h1 className="text-2xl font-bold tracking-tight text-white">
            {t('hello')}, {firstName} 👋
          </h1>
        </div>
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-light to-brand-dark text-sm font-extrabold text-white shadow-brand">
          TF
        </div>
      </header>

      <div className="grid gap-4 md:grid-cols-5">
        {/* Saldo total */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-dark via-brand to-brand-light p-6 shadow-brand md:col-span-3">
          <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10" />
          <div className="pointer-events-none absolute -bottom-16 -left-6 h-40 w-40 rounded-full bg-brand-pale/20" />
          <div className="relative">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-blue-100">{t('total_balance')}</p>
              <button
                type="button"
                onClick={() => setHidden((h) => !h)}
                className="rounded-full p-1.5 text-blue-100 transition hover:bg-white/15"
                aria-label={hidden ? t('show_balance') : t('hide_balance')}
              >
                {hidden ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            <p className="mt-2 break-all text-4xl font-extrabold tracking-tight text-white">
              {mask(fmtUSD(totals.balanceUSD))}
            </p>
            <p className="mt-1 text-xs text-blue-100/80">
              {displayCurrency} · {t('in_accounts', { n: accounts.length })}
            </p>
            <div className="mt-6 flex items-center justify-between text-xs font-semibold tracking-[0.25em] text-blue-100/70">
              <span>TF FINANCE</span>
              <span>•••• {String(accounts.length).padStart(2, '0')}</span>
            </div>
          </div>
        </section>

        {/* Ingresos / Gastos del mes */}
        <div className="grid grid-cols-2 gap-3 md:col-span-2 md:grid-cols-1">
          <div className="card flex flex-col justify-center">
            <div className="mb-2 flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400">
                <ArrowUpRight size={16} />
              </span>
              <span className="text-xs text-slate-400">{t('incomes')}</span>
            </div>
            <p className="truncate text-lg font-bold text-emerald-400">{mask(fmtUSD(totals.monthIncomeUSD))}</p>
            <p className="text-[11px] text-slate-500">{t('this_month')}</p>
          </div>
          <div className="card flex flex-col justify-center">
            <div className="mb-2 flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-500/15 text-rose-400">
                <ArrowDownRight size={16} />
              </span>
              <span className="text-xs text-slate-400">{t('expenses')}</span>
            </div>
            <p className="truncate text-lg font-bold text-rose-400">{mask(fmtUSD(totals.monthExpenseUSD))}</p>
            <p className="text-[11px] text-slate-500">{t('this_month')}</p>
          </div>
        </div>
      </div>

      {/* Accesos rápidos */}
      <section>
        <h2 className="mb-3 text-sm font-semibold text-slate-300">{t('quick_actions')}</h2>
        <div className="grid grid-cols-4 gap-3">
          {quickActions.map(({ label, icon: Icon, onClick, cls }) => (
            <button
              key={label}
              type="button"
              onClick={onClick}
              className="card flex flex-col items-center gap-2 !p-3 transition hover:border-slate-700 hover:bg-slate-800/70 active:scale-95"
            >
              <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${cls}`}>
                <Icon size={20} />
              </span>
              <span className="text-xs font-medium text-slate-300">{label}</span>
            </button>
          ))}
        </div>
      </section>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Últimos movimientos */}
        <section className="card">
          <div className="mb-1 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-200">{t('recent_movements')}</h2>
            {recent.length > 0 && (
              <button type="button" onClick={onSeeAll} className="flex items-center text-xs font-medium text-brand-pale hover:text-white">
                {t('see_all')} <ChevronRight size={14} />
              </button>
            )}
          </div>
          {recent.length ? (
            <ul className="divide-y divide-slate-800">
              {recent.map((tx) => (
                <TransactionItem key={tx.id} tx={tx} />
              ))}
            </ul>
          ) : (
            <EmptyState title={t('no_movements')} hint={t('no_movements_hint')} />
          )}
        </section>

        {/* Gastos por categoría */}
        <section className="card">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-200">{t('expenses_by_category')}</h2>
            <span className="text-xs text-slate-500">{t('this_month')}</span>
          </div>
          {categories.length ? (
            <CategoryBars data={categories} limit={6} />
          ) : (
            <EmptyState title={t('no_expenses_month')} />
          )}
        </section>
      </div>
    </div>
  )
}
