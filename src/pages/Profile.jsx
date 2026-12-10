import { useEffect, useRef, useState } from 'react'
import { Check, Coins, Globe, Pencil, RefreshCw, ShieldCheck, TriangleAlert, X } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import ConfirmDialog from '../components/ConfirmDialog'
import { CURRENCIES } from '../lib/currency'
import { LANGUAGES } from '../lib/i18n'
import { createDefaultState } from '../lib/storage'
import { useFinance } from '../context/useFinance'

const RATE_KEYS = ['USD', 'EUR', 'USDT']

export default function Profile({ focusRates, onFocusHandled }) {
  const { t, profile, rates, updateProfile, updateRates, resetAll, transactions, accounts } = useFinance()

  const [editingName, setEditingName] = useState(false)
  const [nameDraft, setNameDraft] = useState(profile.name)
  const [rateDraft, setRateDraft] = useState(() => Object.fromEntries(RATE_KEYS.map((k) => [k, String(rates[k])])))
  const [rateStatus, setRateStatus] = useState(null) // 'saved' | 'error' | null
  const [confirmReset, setConfirmReset] = useState(false)
  const ratesRef = useRef(null)
  const firstRateInput = useRef(null)

  useEffect(() => {
    if (!focusRates) return
    ratesRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    firstRateInput.current?.focus({ preventScroll: true })
    onFocusHandled?.()
  }, [focusRates, onFocusHandled])

  const initials =
    profile.name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() ?? '')
      .join('') || 'TF'

  const saveName = () => {
    const name = nameDraft.trim()
    if (name) updateProfile({ name })
    else setNameDraft(profile.name)
    setEditingName(false)
  }

  const saveRates = (e) => {
    e.preventDefault()
    const parsed = Object.fromEntries(RATE_KEYS.map((k) => [k, Number(rateDraft[k])]))
    if (RATE_KEYS.some((k) => !(parsed[k] > 0))) {
      setRateStatus('error')
      return
    }
    updateRates(parsed)
    setRateStatus('saved')
  }

  const handleReset = () => {
    resetAll()
    setConfirmReset(false)
    const defaults = createDefaultState()
    setNameDraft(defaults.profile.name)
    setRateDraft(Object.fromEntries(RATE_KEYS.map((k) => [k, String(defaults.rates[k])])))
    setRateStatus(null)
  }

  return (
    <div className="space-y-5">
      <PageHeader title={t('profile_title')} subtitle={t('profile_sub')} />

      {/* Nombre */}
      <section className="card flex items-center gap-4">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-light to-brand-dark text-xl font-bold text-white shadow-brand">
          {initials}
        </div>
        <div className="min-w-0 flex-1">
          <p className="field-label !mb-1">{t('name')}</p>
          {editingName ? (
            <div className="flex gap-2">
              <input
                autoFocus
                maxLength={40}
                value={nameDraft}
                onChange={(e) => setNameDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') saveName()
                  if (e.key === 'Escape') {
                    setNameDraft(profile.name)
                    setEditingName(false)
                  }
                }}
                className="input !py-2"
                aria-label={t('name')}
              />
              <button type="button" onClick={saveName} className="rounded-xl bg-brand p-2 text-white" aria-label={t('save')}>
                <Check size={18} />
              </button>
              <button
                type="button"
                onClick={() => {
                  setNameDraft(profile.name)
                  setEditingName(false)
                }}
                className="rounded-xl border border-slate-700 p-2 text-slate-300"
                aria-label={t('cancel')}
              >
                <X size={18} />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <p className="truncate text-lg font-semibold text-white">{profile.name}</p>
              <button
                type="button"
                onClick={() => setEditingName(true)}
                className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-800 hover:text-brand-pale"
                aria-label={t('edit')}
              >
                <Pencil size={16} />
              </button>
            </div>
          )}
          <p className="mt-0.5 text-xs text-slate-500">
            {t('in_accounts', { n: accounts.length })} · {t('movements_count', { n: transactions.length })}
          </p>
        </div>
      </section>

      <div className="grid gap-5 md:grid-cols-2 md:items-start">
        {/* Preferencias */}
        <section className="card space-y-4">
          <h2 className="text-sm font-semibold text-slate-200">{t('preferences')}</h2>
          <div>
            <label className="field-label flex items-center gap-1.5" htmlFor="pref-lang">
              <Globe size={13} /> {t('language')}
            </label>
            <select
              id="pref-lang"
              value={profile.language}
              onChange={(e) => updateProfile({ language: e.target.value })}
              className="input"
            >
              {LANGUAGES.map((l) => (
                <option key={l.id} value={l.id}>{l.label}</option>
              ))}
            </select>
          </div>
          <div>
            <span className="field-label flex items-center gap-1.5">
              <Coins size={13} /> {t('display_currency')}
            </span>
            <div className="grid grid-cols-4 gap-2">
              {CURRENCIES.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => updateProfile({ currency: c })}
                  className={`rounded-xl border py-2 text-sm font-semibold transition ${
                    profile.currency === c
                      ? 'border-brand bg-brand/15 text-brand-pale'
                      : 'border-slate-700 text-slate-400 hover:border-slate-600'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
            <p className="mt-1.5 text-xs text-slate-500">{t('display_currency_hint')}</p>
          </div>
        </section>

        {/* Tasas */}
        <section ref={ratesRef} id="rates" className="card scroll-mt-6">
          <h2 className="flex items-center gap-2 text-sm font-semibold text-slate-200">
            <RefreshCw size={15} className="text-brand-pale" /> {t('exchange_rates')}
          </h2>
          <p className="mb-4 mt-1 text-xs text-slate-500">{t('rates_hint')}</p>
          <form onSubmit={saveRates} className="space-y-3" noValidate>
            {RATE_KEYS.map((k, i) => (
              <div key={k} className="flex items-center gap-3">
                <label htmlFor={`rate-${k}`} className="w-20 shrink-0 text-sm font-medium text-slate-300">
                  1 {k}
                </label>
                <div className="relative flex-1">
                  <input
                    ref={i === 0 ? firstRateInput : undefined}
                    id={`rate-${k}`}
                    type="number"
                    inputMode="decimal"
                    min="0"
                    step="0.0001"
                    value={rateDraft[k]}
                    onChange={(e) => {
                      setRateDraft({ ...rateDraft, [k]: e.target.value })
                      setRateStatus(null)
                    }}
                    className="input pr-12"
                  />
                  <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-500">Bs</span>
                </div>
              </div>
            ))}
            {rateStatus === 'error' && <p className="text-xs text-rose-400">{t('err_rates')}</p>}
            <button type="submit" className="btn-primary w-full">
              {rateStatus === 'saved' ? <Check size={16} /> : null}
              {rateStatus === 'saved' ? t('saved') : t('save_rates')}
            </button>
          </form>
        </section>
      </div>

      {/* Zona de riesgo */}
      <section className="rounded-2xl border border-rose-500/30 bg-rose-500/5 p-4">
        <h2 className="flex items-center gap-2 text-sm font-semibold text-rose-300">
          <TriangleAlert size={16} /> {t('danger_zone')}
        </h2>
        <p className="mb-4 mt-1 text-xs text-slate-400">{t('danger_hint')}</p>
        <button type="button" className="btn-danger w-full md:w-auto" onClick={() => setConfirmReset(true)}>
          {t('reset_all')}
        </button>
      </section>

      <p className="flex items-center justify-center gap-1.5 pb-2 text-center text-xs text-slate-600">
        <ShieldCheck size={13} /> {t('data_local')}
      </p>

      <ConfirmDialog
        open={confirmReset}
        title={t('reset_title')}
        message={t('reset_msg')}
        confirmLabel={t('reset_all')}
        onCancel={() => setConfirmReset(false)}
        onConfirm={handleReset}
      />
    </div>
  )
}
