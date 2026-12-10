export default function SegmentedControl({ options, value, onChange, className = '' }) {
  return (
    <div className={`flex rounded-xl border border-slate-800 bg-slate-900 p-1 ${className}`} role="tablist">
      {options.map((opt) => {
        const active = opt.value === value
        return (
          <button
            key={opt.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.value)}
            className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition ${
              active ? opt.activeClass ?? 'bg-brand text-white shadow-brand' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {opt.icon}
            {opt.label}
          </button>
        )
      })}
    </div>
  )
}
