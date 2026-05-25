import { PiggyBank } from 'lucide-react'
import { formatCurrency } from '../utils/formatters'

function BudgetTracker({ budget, spent, onChangeBudget }) {
  const progress = budget > 0 ? Math.min((spent / budget) * 100, 100) : 0

  return (
    <section className="glass-panel rounded-2xl p-5">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h3 className="font-heading text-lg font-semibold text-white">Budget Tracker</h3>
          <p className="mt-1 text-sm text-slate-400">Monthly spending progress</p>
        </div>
        <PiggyBank className="h-5 w-5 text-cyan-200" />
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <label className="text-sm text-slate-300">
          Monthly Budget
          <input
            type="number"
            min="0"
            value={budget}
            onChange={(event) => onChangeBudget(Number(event.target.value) || 0)}
            className="mt-2 w-full rounded-xl border border-white/15 bg-white/5 px-3 py-2.5 text-slate-200 outline-none transition-all duration-300 focus:border-cyan-300/40 focus:bg-white/10"
          />
        </label>

        <div className="rounded-xl border border-white/10 bg-white/5 p-3 text-sm">
          <p className="text-slate-400">This Month</p>
          <p className="mt-1 font-medium text-white">{formatCurrency(spent)} spent</p>
          <p className="text-slate-400">{formatCurrency(Math.max(budget - spent, 0))} remaining</p>
        </div>
      </div>

      <div className="mt-4 h-3 rounded-full bg-slate-800">
        <div
          className={`h-full rounded-full transition-all duration-300 ${
            progress >= 100 ? 'bg-rose-400' : 'bg-cyan-400'
          }`}
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className="mt-2 text-xs text-slate-400">{progress.toFixed(0)}% of budget used</p>
    </section>
  )
}

export default BudgetTracker