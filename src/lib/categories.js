import {
  Briefcase,
  Laptop,
  TrendingUp,
  Store,
  Gift,
  CirclePlus,
  Utensils,
  Car,
  House,
  Zap,
  HeartPulse,
  Clapperboard,
  ShoppingCart,
  GraduationCap,
  Ellipsis,
} from 'lucide-react'

export const CATEGORIES = {
  income: [
    { id: 'salary', icon: Briefcase, color: '#22c55e' },
    { id: 'freelance', icon: Laptop, color: '#10b981' },
    { id: 'investments', icon: TrendingUp, color: '#14b8a6' },
    { id: 'sales', icon: Store, color: '#06b6d4' },
    { id: 'gifts', icon: Gift, color: '#84cc16' },
    { id: 'other_income', icon: CirclePlus, color: '#a3e635' },
  ],
  expense: [
    { id: 'food', icon: Utensils, color: '#0057FF' },
    { id: 'transport', icon: Car, color: '#3D7FFF' },
    { id: 'housing', icon: House, color: '#7AABFF' },
    { id: 'utilities', icon: Zap, color: '#f59e0b' },
    { id: 'health', icon: HeartPulse, color: '#f43f5e' },
    { id: 'entertainment', icon: Clapperboard, color: '#a855f7' },
    { id: 'shopping', icon: ShoppingCart, color: '#ec4899' },
    { id: 'education', icon: GraduationCap, color: '#8b5cf6' },
    { id: 'other_expense', icon: Ellipsis, color: '#64748b' },
  ],
}

const ALL = [...CATEGORIES.income, ...CATEGORIES.expense]

export function getCategory(id) {
  return ALL.find((c) => c.id === id) ?? { id, icon: Ellipsis, color: '#64748b' }
}
