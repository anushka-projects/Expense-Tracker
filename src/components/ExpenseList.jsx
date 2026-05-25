import { CATEGORY_MAP } from '../constants/categories'
import { formatCurrency, formatDate } from '../utils/formatters'
import { Pencil, Trash2, WalletMinimal } from 'lucide-react'

function ExpenseList({
  transactions,
  selectedCategory,
  setSelectedCategory,
  startDate,
  setStartDate,
  endDate,
  setEndDate,
  onEdit,
  onDelete,
}) {
  const categories = ['All', ...Object.keys(CATEGORY_MAP)]

  return (
    <section className="glass-panel rounded-2xl p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="font-heading text-lg font-semibold text-white">Recent Transactions</h3>
          <p className="mt-1 text-sm text-slate-400">Track and manage every entry.</p>
        </div>

        <div className="grid gap-2 sm:grid-cols-3">
          <select
            value={selectedCategory}
            onChange={(event) => setSelectedCategory(event.target.value)}
            className="rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-sm text-slate-200 outline-none transition-all duration-300 focus:border-cyan-300/40"
          >
            {categories.map((category) => (
              <option key={category} value={category} className="bg-slate-900">
                {category}
              </option>
            ))}
          </select>

          <input
            type="date"
            value={startDate}
            onChange={(event) => setStartDate(event.target.value)}
            className="rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-sm text-slate-200 outline-none transition-all duration-300 focus:border-cyan-300/40"
          />

          <input
            type="date"
            value={endDate}
            onChange={(event) => setEndDate(event.target.value)}
            className="rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-sm text-slate-200 outline-none transition-all duration-300 focus:border-cyan-300/40"
          />
        </div>
      </div>

      {transactions.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-white/15 bg-white/5 p-10 text-center">
          <WalletMinimal className="mx-auto h-8 w-8 text-slate-500" />
          <h4 className="mt-3 font-heading text-lg text-white">No transactions found</h4>
          <p className="mt-1 text-sm text-slate-400">Try changing filters or add a new expense.</p>
        </div>
      ) : (
        <div className="mt-5 overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="border-b border-white/10 text-slate-400">
                <th className="pb-3 font-medium">Title</th>
                <th className="pb-3 font-medium">Category</th>
                <th className="pb-3 font-medium">Date</th>
                <th className="pb-3 text-right font-medium">Amount</th>
                <th className="pb-3 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((item) => {
                const category = CATEGORY_MAP[item.category] || CATEGORY_MAP.Other
                const isIncome = category.type === 'income'
                return (
                  <tr key={item.id} className="border-b border-white/5 text-slate-200 transition-all duration-300 hover:bg-white/5">
                    <td className="py-3">{item.title}</td>
                    <td className="py-3">
                      <span className={`rounded-full border px-2.5 py-1 text-xs ${category.color}`}>{item.category}</span>
                    </td>
                    <td className="py-3 text-slate-400">{formatDate(item.date)}</td>
                    <td className={`py-3 text-right font-medium ${isIncome ? 'text-emerald-300' : 'text-rose-300'}`}>
                      {isIncome ? '+' : '-'}{formatCurrency(item.amount)}
                    </td>
                    <td className="py-3">
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => onEdit(item)}
                          className="rounded-lg border border-white/15 bg-white/5 p-2 text-slate-300 transition-all duration-300 hover:bg-white/10"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onDelete(item.id)}
                          className="rounded-lg border border-rose-300/20 bg-rose-400/10 p-2 text-rose-200 transition-all duration-300 hover:bg-rose-400/20"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}

export default ExpenseList