import { Bell, Plus, Search } from 'lucide-react'

function Header({ onOpenModal, searchValue, onSearchChange }) {
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })

  return (
    <header className="glass-panel flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 className="font-heading text-2xl font-semibold text-white">Dashboard</h2>
        <p className="mt-1 text-sm text-slate-400">{today}</p>
      </div>

      <div className="flex w-full items-center gap-3 sm:w-auto">
        <label className="relative flex-1 sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            value={searchValue}
            onChange={(event) => onSearchChange(event.target.value)}
            type="text"
            placeholder="Search by title"
            className="w-full rounded-xl border border-white/15 bg-white/5 py-2.5 pl-9 pr-3 text-sm text-slate-200 outline-none transition-all duration-300 placeholder:text-slate-500 focus:border-cyan-300/40 focus:bg-white/10"
          />
        </label>

        <button
          type="button"
          className="rounded-xl border border-white/15 bg-white/5 p-2.5 text-slate-200 transition-all duration-300 hover:bg-white/10"
          aria-label="Notifications"
        >
          <Bell className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={onOpenModal}
          className="flex items-center gap-2 rounded-xl border border-cyan-300/30 bg-cyan-400/15 px-4 py-2.5 text-sm font-medium text-cyan-100 transition-all duration-300 hover:bg-cyan-400/25"
        >
          <Plus className="h-4 w-4" />
          Add
        </button>
      </div>
    </header>
  )
}

export default Header