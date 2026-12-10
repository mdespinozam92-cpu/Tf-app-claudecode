import { useState } from 'react'
import { ArrowDownRight, ArrowUpRight, Check } from 'lucide-react'
import SegmentedControl from './SegmentedControl'
import { CATEGORIES } from '../lib/categories'
import { CURRENCIES } from '../lib/currency'
import { todayISO } from '../lib/finance'
import { useFinance } from '../context/useFinance'

function emptyForm(type, accounts) {
  const account = accounts[0]
  return {
    type,
    date: todayISO(),
    description: '',
    category: CATEGORIES[type][0].id,
    amount: '',
    currency: account?.currency ?? 'USD',
    accountId: account?.id ?? '',
  }
}

export default function TransactionForm({ initialType = 'expense', onSaved, compact = false }) {
  const { t, accounts, addTransaction } = useFinance()
  const [form, setForm] = useState(() => emptyForm(initialType, accounts))
  const [errors, setErrors] = useState({})
  const [justSaved, setJustSaved] = useState(false)

  const set = (patch) => {
    setForm((f) => ({ ...f, ...patch }))
    setJustSaved(false)
  }

  const setType = (type) => set({ type, category: CATEGORIES[type][0].id })

  const setAccount = (accountId) => {
    const acc = accounts.find((a) => a.id === accountId)
    set({ accountId, ...(acc ? { currency: acc.currency } : {}) })
  }

  const submit = (e) => {
    e.preventDefault()
    const next = {}
    if (!form.description.trim()) next.description = t('err_description')
    if (!(Number(form.amount) > 0)) next.amount = t('err_amount')
    if (!accounts.some((a) => a.id === form.accountId)) next.accountId = t('err_account')
    setErrors(next)
    if (Object.keys(next).length) return

    addTransaction({ ...form, description: form.description.trim(), amount: Number(form.amount) })
    setForm((f) => ({ ...emptyForm(f.type, accounts), accountId: f.accountId, currency: f.currency, date: f.date }))
    setJustSaved(true)
    onSaved?.()
  }

  const isIncome = form.type === 'income'

  return (
    <form onSubmit={submit} className="space-y-4" noValidate>
      <SegmentedControl
        value={form.type}
        onChange={setType}
        options={[
          {
            value: 'income',
            label: t('income'),
            icon: <ArrowUpRight size={16} />,
            activeClass: 'bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-500/40',
          },
          {
            value: 'expense',
            label: t('expense'),
            icon: <ArrowDownRight size={16} />,
            activeClass: 'bg-rose-500/15 text-rose-300 ring-1 ring-rose-500/40',
          },
        ]}
      />

      <div className="grid grid-cols-[1fr_auto] gap-3">
        <div>
          <label className="field-label" htmlFor="tx-amount">{t('amount')}</label>
          <input
            id="tx-amount"
            type="number"
            inputMode="decimal"
            min="0"
            step="0.01"
            placeholder="0.00"
            value={form.amount}
            onChange={(e) => set({ amount: e.target.value })}
            className={`input text-lg font-semibold ${errors.amount ? 'border-rose-500' : ''}`}
            autoFocus={!compact}
          />
        </div>
        <div>
          <label className="field-label" htmlFor="tx-currency">{t('currency')}</label>
          <select
            id="tx-currency"
            value={form.currency}
            onChange={(e) => set({ currency: e.target.value })}
            className="input h-[46px] w-28"
          >
            {CURRENCIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
        {errors.amount && <p className="col-span-2 -mt-1 text-xs text-rose-400">{errors.amount}</p>}
      </div>

      <div>
        <label className="field-label" htmlFor="tx-description">{t('description')}</label>
        <input
          id="tx-description"
          type="text"
          maxLength={80}
          placeholder={t('description_ph')}
          value={form.description}
          onChange={(e) => set({ description: e.target.value })}
          className={`input ${errors.description ? 'border-rose-500' : ''}`}
        />
        {errors.description && <p className="mt-1 text-xs text-rose-400">{errors.description}</p>}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="field-label" htmlFor="tx-category">{t('category')}</label>
          <select
            id="tx-category"
            value={form.category}
            onChange={(e) => set({ category: e.target.value })}
            className="input"
          >
            {CATEGORIES[form.type].map((c) => (
              <option key={c.id} value={c.id}>{t(`cat_${c.id}`)}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="field-label" htmlFor="tx-date">{t('date')}</label>
          <input
            id="tx-date"
            type="date"
            value={form.date}
            max={todayISO()}
            onChange={(e) => set({ date: e.target.value || todayISO() })}
            className="input"
          />
        </div>
      </div>

      <div>
        <label className="field-label" htmlFor="tx-account">{t('account')}</label>
        <select
          id="tx-account"
          value={form.accountId}
          onChange={(e) => setAccount(e.target.value)}
          className={`input ${errors.accountId ? 'border-rose-500' : ''}`}
        >
          {accounts.length === 0 && <option value="">—</option>}
          {accounts.map((a) => (
            <option key={a.id} value={a.id}>{a.name} ({a.currency})</option>
          ))}
        </select>
        {errors.accountId && <p className="mt-1 text-xs text-rose-400">{errors.accountId}</p>}
      </div>

      <button
        type="submit"
        className={`btn-primary w-full py-3 ${isIncome ? '!bg-emerald-600 hover:!bg-emerald-500 !shadow-none' : ''}`}
      >
        {justSaved ? <Check size={18} /> : null}
        {justSaved ? t('movement_saved') : `${t('register')} ${t(isIncome ? 'income' : 'expense').toLowerCase()}`}
      </button>
    </form>
  )
}
