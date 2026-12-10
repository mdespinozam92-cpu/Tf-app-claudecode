import { ChartColumn, House, Plus, User, Wallet } from 'lucide-react'
import { useFinance } from '../context/useFinance'

const LEFT = [
  { id: 'home', icon: House, label: 'nav_home' },
  { id: 'stats', icon: ChartColumn, label: 'nav_stats' },
]
const RIGHT = [
  { id: 'wallet', icon: Wallet, label: 'nav_wallet' },
  { id: 'profile', icon: User, label: 'nav_profile' },
]

export default function BottomNav({ tab, onChange, onAdd }) {
  const { t } = useFinance()

  const renderItem = ({ id, icon: Icon, label }) => {
    const active = tab === id
    return (
      <button
        key={id}
        type="button"
        onClick={() => onChange(id)}
        aria-current={active ? 'page' : undefined}
        className={`flex flex-1 flex-col items-center gap-1 py-2 text-[11px] font-medium transition ${
          active ? 'text-brand-pale' : 'text-slate-500 hover:text-slate-300'
        }`}
      >
        <Icon size={22} strokeWidth={active ? 2.4 : 2} />
        {t(label)}
      </button>
    )
  }

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-800/80 bg-slate-950/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-lg">
      <div className="relative mx-auto flex max-w-md items-center px-2 md:max-w-3xl">
        {LEFT.map(renderItem)}
        <div className="flex flex-1 justify-center">
          <button
            type="button"
            onClick={onAdd}
            aria-label={t('quick_add')}
            title={t('quick_add')}
            className="-mt-8 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-brand-light to-brand-dark text-white shadow-brand ring-4 ring-slate-950 transition hover:scale-105 active:scale-95"
          >
            <Plus size={28} strokeWidth={2.5} />
          </button>
        </div>
        {RIGHT.map(renderItem)}
      </div>
    </nav>
  )
}
