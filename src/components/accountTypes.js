import { Banknote, Bitcoin, CreditCard, Landmark, PiggyBank } from 'lucide-react'

export const ACCOUNT_TYPES = {
  cash: { icon: Banknote, gradient: 'from-emerald-600/30 to-emerald-900/10', accent: 'text-emerald-300' },
  bank: { icon: Landmark, gradient: 'from-brand/40 to-brand-dark/10', accent: 'text-brand-pale' },
  crypto: { icon: Bitcoin, gradient: 'from-amber-500/30 to-amber-900/10', accent: 'text-amber-300' },
  paypal: { icon: CreditCard, gradient: 'from-sky-500/30 to-sky-900/10', accent: 'text-sky-300' },
  other: { icon: PiggyBank, gradient: 'from-violet-500/30 to-violet-900/10', accent: 'text-violet-300' },
}
