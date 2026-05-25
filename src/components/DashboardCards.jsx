import { ArrowDownCircle, ArrowUpCircle, Wallet } from 'lucide-react'
import { formatCurrency } from '../utils/formatters'

function DashboardCards({ balance, income, expenses }) {
  const cards = [
    {
      title: 'Total Balance',
      value: formatCurrency(balance),
      icon: Wallet,
      tone: 'border-cyan-300/30 text-cyan-100 bg-cyan-400/10',
    },
    {
      title: 'Income',
      value: formatCurrency(income),
      icon: ArrowUpCircle,
      tone: 'border-emerald-300/30 text-emerald-100 bg-emerald-400/10',
    },
    {
      title: 'Expenses',
      value: formatCurrency(expenses),
      icon: ArrowDownCircle,
      tone: 'border-rose-300/30 text-rose-100 bg-rose-400/10',
    },
  ]

  return (
    <section className="grid gap-4 md:grid-cols-3">
      {cards.map((card) => {
        const Icon = card.icon
        return (
          <article
            key={card.title}
            className="glass-panel rounded-2xl p-5 transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/10"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-300">{card.title}</p>
              <span className={`rounded-xl border p-2 ${card.tone}`}>
                <Icon className="h-4 w-4" />
              </span>
            </div>
            <p className="mt-4 font-heading text-3xl font-semibold text-white">{card.value}</p>
          </article>
        )
      })}
    </section>
  )
}

export default DashboardCards