import { LayoutDashboard, WalletCards, PieChart, Settings } from 'lucide-react'

const items = [
  { label: 'Dashboard', icon: LayoutDashboard },
  { label: 'Transactions', icon: WalletCards },
  { label: 'Insights', icon: PieChart },
  { label: 'Settings', icon: Settings },
]

function Sidebar() {
  return (
    <aside className="glass-panel hidden w-72 shrink-0 flex-col p-6 lg:flex">
      <div>
        <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Expense Tracker</p>
        <h1 className="mt-2 font-heading text-2xl font-semibold text-white">FinScope</h1>
      </div>

      <nav className="mt-10 space-y-2">
        {items.map((item, idx) => {
          const Icon = item.icon
          const isActive = idx === 0
          return (
            <button
              key={item.label}
              type="button"
              className={`flex w-full items-center gap-3 rounded-2xl border px-4 py-3 text-left text-sm transition-all duration-300 ${
                isActive
                  ? 'border-cyan-300/30 bg-cyan-400/15 text-cyan-100 shadow-lg shadow-cyan-900/30'
                  : 'border-transparent bg-white/5 text-slate-300 hover:border-slate-400/30 hover:bg-white/10'
              }`}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </button>
          )
        })}
      </nav>

      <div className="mt-auto rounded-2xl border border-white/10 bg-slate-900/60 p-4">
        <p className="text-xs text-slate-400">Tip</p>
        <p className="mt-1 text-sm text-slate-200">Set your monthly budget and track progress live.</p>
      </div>
    </aside>
  )
}

export default Sidebar