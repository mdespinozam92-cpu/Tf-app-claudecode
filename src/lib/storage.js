const STORAGE_KEY = 'tf-finance-v1'

export const DEFAULT_ACCOUNTS = [
  { id: 'cash', name: 'Efectivo', type: 'cash', currency: 'USD', initialBalance: 0 },
  { id: 'bank', name: 'Banco', type: 'bank', currency: 'Bs', initialBalance: 0 },
  { id: 'binance', name: 'Binance', type: 'crypto', currency: 'USDT', initialBalance: 0 },
  { id: 'paypal', name: 'PayPal', type: 'paypal', currency: 'USD', initialBalance: 0 },
]

// Tasas expresadas en Bs por 1 unidad de cada moneda. Son valores de ejemplo:
// el usuario las ajusta en Perfil > Tasas de cambio.
export const DEFAULT_RATES = { USD: 40, EUR: 43.5, USDT: 41 }

export function createDefaultState() {
  return {
    profile: { name: 'Usuario TF', language: 'es', currency: 'USD' },
    rates: { ...DEFAULT_RATES },
    accounts: DEFAULT_ACCOUNTS.map((a) => ({ ...a })),
    transactions: [],
  }
}

export function loadState() {
  const defaults = createDefaultState()
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return defaults
    const parsed = JSON.parse(raw)
    return {
      profile: { ...defaults.profile, ...parsed.profile },
      rates: { ...defaults.rates, ...parsed.rates },
      accounts: Array.isArray(parsed.accounts) ? parsed.accounts : defaults.accounts,
      transactions: Array.isArray(parsed.transactions) ? parsed.transactions : [],
    }
  } catch {
    return defaults
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // Almacenamiento lleno o bloqueado: la app sigue funcionando en memoria.
  }
}

export function uid() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID()
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`
}
