import { useState } from 'react'
import { ArrowLeftRight, Plus, Wallet as WalletIcon } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import SegmentedControl from '../components/SegmentedControl'
import AccountCard from '../components/AccountCard'
import AccountForm from '../components/AccountForm'
import TransactionForm from '../components/TransactionForm'
import TransactionItem from '../components/TransactionItem'
import EmptyState from '../components/EmptyState'
import Modal from '../components/Modal'
import ConfirmDialog from '../components/ConfirmDialog'
import { useFinance } from '../context/useFinance'

export default function Wallet({ tab, onTabChange }) {
  const { t, accountsWithBalance, sortedTransactions, deleteAccount, deleteTransaction, totals, fmtUSD } = useFinance()
  const [showAccountForm, setShowAccountForm] = useState(false)
  const [accountToDelete, setAccountToDelete] = useState(null)
  const [txToDelete, setTxToDelete] = useState(null)
  const [filter, setFilter] = useState('all')

  const filtered = filter === 'all' ? sortedTransactions : sortedTransactions.filter((tx) => tx.type === filter)

  return (
    <div className="space-y-5">
      <PageHeader
        title={t('wallet_title')}
        subtitle={t('wallet_sub')}
        right={
          <div className="text-right">
            <p className="text-[11px] uppercase tracking-wide text-slate-500">{t('total_balance')}</p>
            <p className="text-lg font-bold text-white">{fmtUSD(totals.balanceUSD)}</p>
          </div>
        }
      />

      <SegmentedControl
        value={tab}
        onChange={onTabChange}
        options={[
          { value: 'accounts', label: t('accounts'), icon: <WalletIcon size={16} /> },
          { value: 'movements', label: t('movements'), icon: <ArrowLeftRight size={16} /> },
        ]}
      />

      {tab === 'accounts' ? (
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
          {accountsWithBalance.map((acc) => (
            <AccountCard key={acc.id} account={acc} onDelete={setAccountToDelete} />
          ))}
          <button
            type="button"
            onClick={() => setShowAccountForm(true)}
            className="flex min-h-[148px] flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-slate-700 text-slate-400 transition hover:border-brand hover:bg-brand/5 hover:text-brand-pale"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-800">
              <Plus size={20} />
            </span>
            <span className="text-sm font-medium">{t('add_account')}</span>
          </button>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:items-start">
          <section className="card md:sticky md:top-6">
            <h2 className="mb-4 text-sm font-semibold text-slate-200">{t('new_movement')}</h2>
            <TransactionForm compact />
          </section>

          <section className="card">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-semibold text-slate-200">
                {t('all_movements')} <span className="text-slate-500">({filtered.length})</span>
              </h2>
              <div className="flex gap-1 text-xs">
                {[
                  ['all', t('all')],
                  ['income', t('incomes')],
                  ['expense', t('expenses')],
                ].map(([value, label]) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setFilter(value)}
                    className={`rounded-full px-3 py-1 font-medium transition ${
                      filter === value ? 'bg-brand text-white' : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
            {filtered.length ? (
              <ul className="divide-y divide-slate-800">
                {filtered.map((tx) => (
                  <TransactionItem key={tx.id} tx={tx} onDelete={setTxToDelete} />
                ))}
              </ul>
            ) : (
              <EmptyState title={t('no_movements')} hint={t('no_movements_hint')} />
            )}
          </section>
        </div>
      )}

      <Modal open={showAccountForm} onClose={() => setShowAccountForm(false)} title={t('new_account')}>
        <AccountForm onDone={() => setShowAccountForm(false)} />
      </Modal>

      <ConfirmDialog
        open={!!accountToDelete}
        title={t('delete_account_title')}
        message={t('delete_account_msg', { name: accountToDelete?.name ?? '' })}
        confirmLabel={t('delete')}
        onCancel={() => setAccountToDelete(null)}
        onConfirm={() => {
          deleteAccount(accountToDelete.id)
          setAccountToDelete(null)
        }}
      />

      <ConfirmDialog
        open={!!txToDelete}
        title={t('delete_tx_title')}
        message={t('delete_tx_msg', { name: txToDelete?.description ?? '' })}
        confirmLabel={t('delete')}
        onCancel={() => setTxToDelete(null)}
        onConfirm={() => {
          deleteTransaction(txToDelete.id)
          setTxToDelete(null)
        }}
      />
    </div>
  )
}
