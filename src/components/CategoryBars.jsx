import { getCategory } from '../lib/categories'
import { useFinance } from '../context/useFinance'

export default function CategoryBars({ data, limit }) {
  const { t, fmtUSD } = useFinance()
  const total = data.reduce((s, d) => s + d.total, 0)
  const rows = limit ? data.slice(0, limit) : data
  const max = rows[0]?.total || 1

  return (
    <ul className="space-y-3.5">
      {rows.map(({ category, total: value }) => {
        const cat = getCategory(category)
        const Icon = cat.icon
        const pct = total ? Math.round((value / total) * 100) : 0
        return (
          <li key={category}>
            <div className="mb-1.5 flex items-center justify-between gap-2 text-sm">
              <span className="flex min-w-0 items-center gap-2 text-slate-200">
                <Icon size={15} style={{ color: cat.color }} className="shrink-0" />
                <span className="truncate">{t(`cat_${category}`)}</span>
              </span>
              <span className="shrink-0 text-slate-400">
                <span className="font-medium text-slate-200">{fmtUSD(value)}</span> · {pct}%
              </span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-slate-800">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{ width: `${Math.max((value / max) * 100, 3)}%`, backgroundColor: cat.color }}
              />
            </div>
          </li>
        )
      })}
    </ul>
  )
}
