export const CATEGORIES = [
  { name: 'Food', color: 'bg-rose-500/20 text-rose-200 border-rose-400/40', type: 'expense' },
  { name: 'Travel', color: 'bg-sky-500/20 text-sky-200 border-sky-400/40', type: 'expense' },
  { name: 'Shopping', color: 'bg-violet-500/20 text-violet-200 border-violet-400/40', type: 'expense' },
  { name: 'Bills', color: 'bg-amber-500/20 text-amber-200 border-amber-400/40', type: 'expense' },
  { name: 'Health', color: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/40', type: 'expense' },
  { name: 'Entertainment', color: 'bg-fuchsia-500/20 text-fuchsia-200 border-fuchsia-400/40', type: 'expense' },
  { name: 'Education', color: 'bg-cyan-500/20 text-cyan-200 border-cyan-400/40', type: 'expense' },
  { name: 'Other', color: 'bg-slate-500/20 text-slate-200 border-slate-400/40', type: 'expense' },
  { name: 'Salary', color: 'bg-teal-500/20 text-teal-200 border-teal-400/40', type: 'income' },
  { name: 'Freelance', color: 'bg-indigo-500/20 text-indigo-200 border-indigo-400/40', type: 'income' },
  { name: 'Investment', color: 'bg-lime-500/20 text-lime-200 border-lime-400/40', type: 'income' },
]

export const CATEGORY_MAP = CATEGORIES.reduce((acc, category) => {
  acc[category.name] = category
  return acc
}, {})