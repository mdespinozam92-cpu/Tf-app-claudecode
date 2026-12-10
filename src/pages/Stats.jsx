import { useState } from 'react'
import { Bar, BarChart, CartesianGrid, Cell, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import PageHeader from '../components/PageHeader'
import SegmentedControl from '../components/SegmentedControl'
import CategoryBars from '../components/CategoryBars'
import EmptyState from '../components/EmptyState'
import { firstDayMonthsAgo, monthlySeries, totalsByCategory } from '../lib/finance'
import { formatCompact } from '../lib/currency'
import { getCategory } from '../lib/categories'
import { useFinance } from '../context/useFinance'

const MONTHS = 6

const tooltipStyle = {
  contentStyle: {
    background: '#0f172a',
    border: '1px solid #1e293b',
    borderRadius: 12,
    fontSize: 12,
    color: '#e2e8f0',
  },
  labelStyle: { color: '#94a3b8', marginBottom: 4 },
  cursor: { fill: 'rgba(148, 163, 184, 0.08)' },
}

export default function Stats() {
  const { t, transactions, rates, locale, lang, displayCurrency, fmt, fmtUSD, toDisplay } = useFinance()
  const [breakdownType, setBreakdownType] = useState('expense')

  const series = monthlySeries(transactions, rates, MONTHS, locale).map((m) => ({
    ...m,
    incomeD: toDisplay(m.income),
    expenseD: toDisplay(m.expense),
  }))
  const totalIncome = series.reduce((s, m) => s + m.income, 0)
  const totalExpense = series.reduce((s, m) => s + m.expense, 0)
  const net = totalIncome - totalExpense
  const savingsRate = totalIncome > 0 ? Math.round((net / totalIncome) * 100) : 0
  const hasSeries = totalIncome > 0 || totalExpense > 0

  const breakdown = totalsByCategory(transactions, rates, breakdownType, firstDayMonthsAgo(MONTHS))
  const breakdownChart = breakdown.map((d) => ({
    name: t(`cat_${d.category}`),
    value: toDisplay(d.total),
    color: getCategory(d.category).color,
  }))

  const money = (v) => formatCompact(v, displayCurrency, lang)
  const tooltipMoney = (v) => fmt(Number(v), displayCurrency)

  return (
    <div className="space-y-5">
      <PageHeader title={t('stats_title')} subtitle={t('stats_sub', { cur: displayCurrency })} />

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <div className="card">
          <p className="text-xs text-slate-400">{t('incomes')}</p>
          <p className="mt-1 truncate text-lg font-bold text-emerald-400">{fmtUSD(totalIncome)}</p>
        </div>
        <div className="card">
          <p className="text-xs text-slate-400">{t('expenses')}</p>
          <p className="mt-1 truncate text-lg font-bold text-rose-400">{fmtUSD(totalExpense)}</p>
        </div>
        <div className="card">
          <p className="text-xs text-slate-400">{t('net')}</p>
          <p className={`mt-1 truncate text-lg font-bold ${net >= 0 ? 'text-white' : 'text-rose-400'}`}>{fmtUSD(net)}</p>
        </div>
        <div className="card">
          <p className="text-xs text-slate-400">{t('savings_rate')}</p>
          <p className="mt-1 text-lg font-bold text-brand-pale">{savingsRate}%</p>
        </div>
      </div>

      <section className="card">
        <h2 className="mb-4 text-sm font-semibold text-slate-200">{t('monthly_revenue')}</h2>
        {hasSeries ? (
          <div className="h-64 md:h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={series} margin={{ top: 4, right: 4, left: -8, bottom: 0 }} barGap={4}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="label" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={money} width={56} />
                <Tooltip {...tooltipStyle} formatter={(v) => tooltipMoney(v)} />
                <Legend wrapperStyle={{ fontSize: 12, color: '#94a3b8' }} iconType="circle" iconSize={8} />
                <Bar dataKey="incomeD" name={t('incomes')} fill="#0057FF" radius={[6, 6, 0, 0]} maxBarSize={28} />
                <Bar dataKey="expenseD" name={t('expenses')} fill="#7AABFF" radius={[6, 6, 0, 0]} maxBarSize={28} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <EmptyState title={t('no_data')} hint={t('no_movements_hint')} />
        )}
      </section>

      <section className="card">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-sm font-semibold text-slate-200">{t('category_breakdown')}</h2>
          <SegmentedControl
            className="w-full sm:w-56"
            value={breakdownType}
            onChange={setBreakdownType}
            options={[
              { value: 'expense', label: t('expenses') },
              { value: 'income', label: t('incomes') },
            ]}
          />
        </div>
        {breakdownChart.length ? (
          <div className="grid gap-6 md:grid-cols-2 md:items-center">
            <div style={{ height: Math.max(breakdownChart.length * 40, 120) }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={breakdownChart} layout="vertical" margin={{ top: 0, right: 8, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" horizontal={false} />
                  <XAxis type="number" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={money} />
                  <YAxis type="category" dataKey="name" tick={{ fill: '#cbd5e1', fontSize: 12 }} axisLine={false} tickLine={false} width={104} />
                  <Tooltip {...tooltipStyle} formatter={(v) => [tooltipMoney(v), t('amount')]} />
                  <Bar dataKey="value" radius={[0, 6, 6, 0]} maxBarSize={22}>
                    {breakdownChart.map((d) => (
                      <Cell key={d.name} fill={d.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <CategoryBars data={breakdown} />
          </div>
        ) : (
          <EmptyState title={t('no_data')} />
        )}
      </section>
    </div>
  )
}
