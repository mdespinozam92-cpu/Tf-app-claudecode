import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import { FinanceProvider } from './context/FinanceProvider'
import { useFinance } from './context/useFinance'
import BottomNav from './components/BottomNav'
import Modal from './components/Modal'
import ConfirmDialog from './components/ConfirmDialog'
import TransactionForm from './components/TransactionForm'
import Home from './pages/Home'
import Wallet from './pages/Wallet'
import Profile from './pages/Profile'

// Recharts es la dependencia más pesada: se carga solo al abrir Estadísticas.
const Stats = lazy(() => import('./pages/Stats'))

function Shell() {
  const { t, clearTransactions } = useFinance()
  const [tab, setTab] = useState('home')
  const [walletTab, setWalletTab] = useState('accounts')
  const [quickAdd, setQuickAdd] = useState(null) // 'income' | 'expense' | null
  const [confirmClear, setConfirmClear] = useState(false)
  const [focusRates, setFocusRates] = useState(false)

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [tab])

  const closeQuickAdd = useCallback(() => setQuickAdd(null), [])
  const handleFocusHandled = useCallback(() => setFocusRates(false), [])

  const goRates = () => {
    setTab('profile')
    setFocusRates(true)
  }

  const seeAllMovements = () => {
    setWalletTab('movements')
    setTab('wallet')
  }

  return (
    <div className="min-h-screen bg-slate-950 bg-[radial-gradient(ellipse_at_top,rgba(0,87,255,0.12),transparent_55%)]">
      <main className="mx-auto max-w-md px-4 pb-32 pt-6 md:max-w-3xl md:px-6 md:pt-10">
        {tab === 'home' && (
          <Home
            onQuickAdd={setQuickAdd}
            onGoRates={goRates}
            onClear={() => setConfirmClear(true)}
            onSeeAll={seeAllMovements}
          />
        )}
        {tab === 'stats' && (
          <Suspense fallback={<div className="py-24 text-center text-sm text-slate-500">…</div>}>
            <Stats />
          </Suspense>
        )}
        {tab === 'wallet' && <Wallet tab={walletTab} onTabChange={setWalletTab} />}
        {tab === 'profile' && <Profile focusRates={focusRates} onFocusHandled={handleFocusHandled} />}
      </main>

      <BottomNav tab={tab} onChange={setTab} onAdd={() => setQuickAdd('expense')} />

      <Modal open={!!quickAdd} onClose={closeQuickAdd} title={t('new_movement')}>
        {quickAdd && <TransactionForm key={quickAdd} initialType={quickAdd} onSaved={closeQuickAdd} />}
      </Modal>

      <ConfirmDialog
        open={confirmClear}
        title={t('clear_tx_title')}
        message={t('clear_tx_msg')}
        confirmLabel={t('qa_clear')}
        onCancel={() => setConfirmClear(false)}
        onConfirm={() => {
          clearTransactions()
          setConfirmClear(false)
        }}
      />
    </div>
  )
}

export default function App() {
  return (
    <FinanceProvider>
      <Shell />
    </FinanceProvider>
  )
}
