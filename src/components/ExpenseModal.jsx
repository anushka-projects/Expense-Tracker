import { useEffect, useMemo, useState } from 'react'
import { X } from 'lucide-react'

const emptyForm = {
  title: '',
  amount: '',
  category: 'Food',
  date: new Date().toISOString().split('T')[0],
}

function ExpenseModal({ isOpen, onClose, onSave, categories, editingTransaction }) {
  const [form, setForm] = useState(emptyForm)

  useEffect(() => {
    if (editingTransaction) {
      setForm({
        title: editingTransaction.title,
        amount: String(editingTransaction.amount),
        category: editingTransaction.category,
        date: editingTransaction.date,
      })
      return
    }

    if (isOpen) {
      setForm({ ...emptyForm, category: categories[0]?.name ?? 'Food' })
    }
  }, [editingTransaction, isOpen, categories])

  const isValid = useMemo(() => {
    return form.title.trim().length > 0 && Number(form.amount) > 0 && form.date && form.category
  }, [form])

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!isValid) return

    onSave({
      title: form.title.trim(),
      amount: Number(form.amount),
      category: form.category,
      date: form.date,
    })
  }

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm transition-all duration-300 ${
        isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
      }`}
    >
      <form
        onSubmit={handleSubmit}
        className={`w-full max-w-lg rounded-2xl border border-white/15 bg-slate-900/95 p-6 shadow-2xl shadow-slate-950/50 transition-all duration-300 ${
          isOpen ? 'translate-y-0 scale-100' : 'translate-y-2 scale-[0.98]'
        }`}
      >
        <div className="flex items-center justify-between">
          <h3 className="font-heading text-xl font-semibold text-white">
            {editingTransaction ? 'Edit Transaction' : 'Add Transaction'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-white/15 bg-white/5 p-2 text-slate-200 transition-all duration-300 hover:bg-white/10"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 grid gap-4">
          <label className="text-sm text-slate-300">
            Title
            <input
              type="text"
              value={form.title}
              onChange={(event) => setForm((prev) => ({ ...prev, title: event.target.value }))}
              className="mt-2 w-full rounded-xl border border-white/15 bg-white/5 px-3 py-2.5 text-slate-200 outline-none transition-all duration-300 focus:border-cyan-300/40"
              placeholder="Groceries"
            />
          </label>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-sm text-slate-300">
              Amount
              <input
                type="number"
                min="0"
                value={form.amount}
                onChange={(event) => setForm((prev) => ({ ...prev, amount: event.target.value }))}
                className="mt-2 w-full rounded-xl border border-white/15 bg-white/5 px-3 py-2.5 text-slate-200 outline-none transition-all duration-300 focus:border-cyan-300/40"
                placeholder="120"
              />
            </label>

            <label className="text-sm text-slate-300">
              Date
              <input
                type="date"
                value={form.date}
                onChange={(event) => setForm((prev) => ({ ...prev, date: event.target.value }))}
                className="mt-2 w-full rounded-xl border border-white/15 bg-white/5 px-3 py-2.5 text-slate-200 outline-none transition-all duration-300 focus:border-cyan-300/40"
              />
            </label>
          </div>

          <label className="text-sm text-slate-300">
            Category
            <select
              value={form.category}
              onChange={(event) => setForm((prev) => ({ ...prev, category: event.target.value }))}
              className="mt-2 w-full rounded-xl border border-white/15 bg-white/5 px-3 py-2.5 text-slate-200 outline-none transition-all duration-300 focus:border-cyan-300/40"
            >
              {categories.map((category) => (
                <option key={category.name} value={category.name} className="bg-slate-900">
                  {category.name}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-slate-200 transition-all duration-300 hover:bg-white/10"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={!isValid}
            className="rounded-xl border border-cyan-300/30 bg-cyan-400/15 px-4 py-2.5 text-sm font-medium text-cyan-100 transition-all duration-300 hover:bg-cyan-400/25 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {editingTransaction ? 'Update' : 'Save'}
          </button>
        </div>
      </form>
    </div>
  )
}

export default ExpenseModal