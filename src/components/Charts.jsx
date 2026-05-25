import { BarChart3, PieChart as PieChartIcon } from 'lucide-react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

const PIE_COLORS = ['#34d399', '#22d3ee', '#38bdf8', '#818cf8', '#f472b6', '#fbbf24', '#fb7185', '#a3e635']

function Charts({ pieData, monthlyData }) {
  return (
    <section className="grid gap-4 xl:grid-cols-2">
      <article className="glass-panel rounded-2xl p-5">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="font-heading text-lg font-semibold text-white">Category Wise Expenses</h3>
          <PieChartIcon className="h-5 w-5 text-cyan-200" />
        </div>

        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={pieData} dataKey="value" nameKey="name" innerRadius={72} outerRadius={98} paddingAngle={3}>
                {pieData.map((entry, index) => (
                  <Cell key={entry.name} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  borderRadius: '0.75rem',
                  border: '1px solid rgba(255,255,255,0.1)',
                  backgroundColor: 'rgba(2,6,23,0.95)',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </article>

      <article className="glass-panel rounded-2xl p-5">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="font-heading text-lg font-semibold text-white">Monthly Expenses</h3>
          <BarChart3 className="h-5 w-5 text-cyan-200" />
        </div>

        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={monthlyData}>
              <CartesianGrid stroke="rgba(148,163,184,0.15)" vertical={false} />
              <XAxis dataKey="month" stroke="#94a3b8" tickLine={false} axisLine={false} />
              <YAxis stroke="#94a3b8" tickLine={false} axisLine={false} width={42} />
              <Tooltip
                contentStyle={{
                  borderRadius: '0.75rem',
                  border: '1px solid rgba(255,255,255,0.1)',
                  backgroundColor: 'rgba(2,6,23,0.95)',
                }}
              />
              <Bar dataKey="amount" fill="#22d3ee" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </article>
    </section>
  )
}

export default Charts