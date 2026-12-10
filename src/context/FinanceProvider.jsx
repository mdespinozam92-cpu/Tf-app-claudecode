import { useCallback, useEffect, useMemo, useState } from 'react'
import { FinanceContext } from './finance-context'
import { createDefaultState, loadState, saveState, uid } from '../lib/storage'
import { formatMoney, fromUSD } from '../lib/currency'
import { accountBalance, computeTotals, sortTransactions } from '../lib/finance'
import { localeFor, makeTranslator } from '../lib/i18n'

export function FinanceProvider({ children }) {
  const [state, setState] = useState(loadState)

  useEffect(() => {
    saveState(state)
  }, [state])

  useEffect(() => {
    document.documentElement.lang = state.profile.language
  }, [state.profile.language])

  const addTransaction = useCallback((tx) => {
    setState((s) => ({
      ...s,
      transactions: [
        ...s.transactions,
        { ...tx, id: uid(), amount: Number(tx.amount), createdAt: Date.now() },
      ],
    }))
  }, [])

  const deleteTransaction = useCallback((id) => {
    setState((s) => ({ ...s, transactions: s.transactions.filter((t) => t.id !== id) }))
  }, [])

  const clearTransactions = useCallback(() => {
    setState((s) => ({ ...s, transactions: [] }))
  }, [])

  const addAccount = useCallback((account) => {
    setState((s) => ({
      ...s,
      accounts: [
        ...s.accounts,
        { ...account, id: uid(), initialBalance: Number(account.initialBalance) || 0 },
      ],
    }))
  }, [])

  const deleteAccount = useCallback((id) => {
    setState((s) => {
      if (s.transactions.some((t) => t.accountId === id)) return s
      return { ...s, accounts: s.accounts.filter((a) => a.id !== id) }
    })
  }, [])

  const updateProfile = useCallback((patch) => {
    setState((s) => ({ ...s, profile: { ...s.profile, ...patch } }))
  }, [])

  const updateRates = useCallback((rates) => {
    setState((s) => ({ ...s, rates: { ...s.rates, ...rates } }))
  }, [])

  const resetAll = useCallback(() => {
    setState(createDefaultState())
  }, [])

  const value = useMemo(() => {
    const { profile, rates, accounts, transactions } = state
    const lang = profile.language
    const displayCurrency = profile.currency
    const t = makeTranslator(lang)
    const locale = localeFor(lang)

    const accountsWithBalance = accounts.map((acc) => ({
      ...acc,
      balance: accountBalance(acc, transactions, rates),
      movementCount: transactions.filter((tx) => tx.accountId === acc.id).length,
    }))

    return {
      ...state,
      t,
      lang,
      locale,
      displayCurrency,
      sortedTransactions: sortTransactions(transactions),
      accountsWithBalance,
      totals: computeTotals(accounts, transactions, rates),
      /** Convierte un monto en USD a la moneda principal y lo formatea. */
      fmtUSD: (usd) => formatMoney(fromUSD(usd, displayCurrency, rates), displayCurrency, lang),
      fmt: (amount, currency) => formatMoney(amount, currency, lang),
      toDisplay: (usd) => fromUSD(usd, displayCurrency, rates),
      addTransaction,
      deleteTransaction,
      clearTransactions,
      addAccount,
      deleteAccount,
      updateProfile,
      updateRates,
      resetAll,
    }
  }, [
    state,
    addTransaction,
    deleteTransaction,
    clearTransactions,
    addAccount,
    deleteAccount,
    updateProfile,
    updateRates,
    resetAll,
  ])

  return <FinanceContext.Provider value={value}>{children}</FinanceContext.Provider>
}
