import { useState } from 'react'
import { CURRENCIES } from '../lib/currency'
import { ACCOUNT_TYPES } from './accountTypes'
import { useFinance } from '../context/useFinance'

export default function AccountForm({ onDone }) {
  const { t, addAccount } = useFinance()
  const [form, setForm] = useState({ name: '', type: 'bank', currency: 'USD', initialBalance: '' })
  const [error, setError] = useState('')

  const submit = (e) => {
    e.preventDefault()
    if (!form.name.trim()) {
      setError(t('err_name'))
      return
    }
    addAccount({ ...form, name: form.name.trim(), initialBalance: Number(form.initialBalance) || 0 })
    onDone?.()
  }

  return (
    <form onSubmit={submit} className="space-y-4" noValidate>
      <div>
        <label className="field-label" htmlFor="acc-name">{t('account_name')}</label>
        <input
          id="acc-name"
          type="text"
          maxLength={30}
          autoFocus
          placeholder={t('account_name_ph')}
          value={form.name}
          onChange={(e) => {
            setForm({ ...form, name: e.target.value })
            setError('')
          }}
          className={`input ${error ? 'border-rose-500' : ''}`}
        />
        {error && <p className="mt-1 text-xs text-rose-400">{error}</p>}
      </div>

      <div>
        <span className="field-label">{t('account_type')}</span>
        <div className="grid grid-cols-5 gap-2">
          {Object.entries(ACCOUNT_TYPES).map(([id, { icon: Icon }]) => (
            <button
              key={id}
              type="button"
              onClick={() => setForm({ ...form, type: id })}
              className={`flex flex-col items-center gap-1 rounded-xl border px-1 py-2.5 text-[11px] transition ${
                form.type === id
                  ? 'border-brand bg-brand/15 text-brand-pale'
                  : 'border-slate-700 text-slate-400 hover:border-slate-600'
              }`}
            >
              <Icon size={18} />
              {t(`type_${id}`)}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="field-label" htmlFor="acc-currency">{t('currency')}</label>
          <select
            id="acc-currency"
            value={form.currency}
            onChange={(e) => setForm({ ...form, currency: e.target.value })}
            className="input"
          >
            {CURRENCIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="field-label" htmlFor="acc-initial">{t('initial_balance')}</label>
          <input
            id="acc-initial"
            type="number"
            inputMode="decimal"
            step="0.01"
            placeholder="0.00"
            value={form.initialBalance}
            onChange={(e) => setForm({ ...form, initialBalance: e.target.value })}
            className="input"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 pt-2">
        <button type="button" className="btn-ghost" onClick={onDone}>{t('cancel')}</button>
        <button type="submit" className="btn-primary">{t('save')}</button>
      </div>
    </form>
  )
}
