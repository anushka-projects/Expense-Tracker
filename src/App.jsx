import { useEffect, useMemo, useState } from 'react'
import './index.css'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import DashboardCards from './components/DashboardCards'
import BudgetTracker from './components/BudgetTracker'
import Charts from './components/Charts'
import ExpenseList from './components/ExpenseList'
import ExpenseModal from './components/ExpenseModal'
import Toast from './components/Toast'
import { CATEGORIES, CATEGORY_MAP } from './constants/categories'
import { monthLabel } from './utils/formatters'

const STORAGE_KEYS = {
  transactions: 'expense-tracker-transactions-v1',
  budget: 'expense-tracker-budget-v1',
}

function App() {
  const [transactions, setTransactions] = useState([])
  const [budget, setBudget] = useState(3000)
  const [isModalOpen, setModalOpen] = useState(false)
  const [editingTransaction, setEditingTransaction] = useState(null)
  const [searchValue, setSearchValue] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [toastMessage, setToastMessage] = useState('')

  useEffect(() => {
    try {
      const storedTransactions = JSON.parse(localStorage.getItem(STORAGE_KEYS.transactions) || '[]')
      const storedBudget = Number(localStorage.getItem(STORAGE_KEYS.budget))

      if (Array.isArray(storedTransactions)) setTransactions(storedTransactions)
      if (Number.isFinite(storedBudget) && storedBudget >= 0) setBudget(storedBudget)
    } catch {
      setTransactions([])
    }
  }, [])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.transactions, JSON.stringify(transactions))
  }, [transactions])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.budget, String(budget))
  }, [budget])

  useEffect(() => {
    if (!toastMessage) return
    const timeout = setTimeout(() => setToastMessage(''), 2200)
    return () => clearTimeout(timeout)
  }, [toastMessage])

  const filteredTransactions = useMemo(() => {
    return transactions
      .filter((item) => item.title.toLowerCase().includes(searchValue.toLowerCase()))
      .filter((item) => (selectedCategory === 'All' ? true : item.category === selectedCategory))
      .filter((item) => (startDate ? item.date >= startDate : true))
      .filter((item) => (endDate ? item.date <= endDate : true))
      .sort((a, b) => (a.date < b.date ? 1 : -1))
  }, [transactions, searchValue, selectedCategory, startDate, endDate])

  const metrics = useMemo(() => {
    return transactions.reduce(
      (acc, item) => {
        const categoryType = CATEGORY_MAP[item.category]?.type || 'expense'
        if (categoryType === 'income') {
          acc.income += item.amount
        } else {
          acc.expenses += item.amount
        }
        return acc
      },
      { income: 0, expenses: 0 },
    )
  }, [transactions])

  const monthlyExpense = useMemo(() => {
    const now = new Date()
    return transactions.reduce((sum, item) => {
      const categoryType = CATEGORY_MAP[item.category]?.type || 'expense'
      const itemDate = new Date(item.date)
      const isCurrentMonth = itemDate.getMonth() === now.getMonth() && itemDate.getFullYear() === now.getFullYear()
      if (isCurrentMonth && categoryType === 'expense') {
        return sum + item.amount
      }
      return sum
    }, 0)
  }, [transactions])

  const pieData = useMemo(() => {
    const byCategory = {}
    transactions.forEach((item) => {
      const categoryType = CATEGORY_MAP[item.category]?.type || 'expense'
      if (categoryType === 'income') return
      byCategory[item.category] = (byCategory[item.category] || 0) + item.amount
    })

    return Object.entries(byCategory).map(([name, value]) => ({ name, value }))
  }, [transactions])

  const monthlyData = useMemo(() => {
    const byMonth = {}
    transactions.forEach((item) => {
      const categoryType = CATEGORY_MAP[item.category]?.type || 'expense'
      if (categoryType === 'income') return
      const key = item.date.slice(0, 7)
      byMonth[key] = (byMonth[key] || 0) + item.amount
    })

    return Object.entries(byMonth)
      .sort(([a], [b]) => (a > b ? 1 : -1))
      .slice(-8)
      .map(([month, amount]) => ({
        month: monthLabel(`${month}-01`),
        amount,
      }))
  }, [transactions])

  const handleSaveTransaction = (formData) => {
    if (editingTransaction) {
      setTransactions((prev) => prev.map((item) => (item.id === editingTransaction.id ? { ...item, ...formData } : item)))
      setToastMessage('Transaction updated')
    } else {
      setTransactions((prev) => [...prev, { id: crypto.randomUUID(), ...formData }])
      setToastMessage('Transaction added')
    }

    setModalOpen(false)
    setEditingTransaction(null)
  }

  const handleDeleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((item) => item.id !== id))
    setToastMessage('Transaction deleted')
  }

  return (
    <div className="min-h-screen bg-app px-3 py-4 text-slate-100 sm:px-5 lg:px-8">
      <div className="mx-auto flex w-full max-w-[1400px] gap-4">
        <Sidebar />

        <main className="flex-1 space-y-4">
          <Header onOpenModal={() => setModalOpen(true)} searchValue={searchValue} onSearchChange={setSearchValue} />

          <DashboardCards
            balance={metrics.income - metrics.expenses}
            income={metrics.income}
            expenses={metrics.expenses}
          />

          <div className="grid gap-4 xl:grid-cols-[1.2fr_1fr]">
            <BudgetTracker budget={budget} spent={monthlyExpense} onChangeBudget={setBudget} />
            <Charts
              pieData={pieData.length ? pieData : [{ name: 'No Data', value: 1 }]}
              monthlyData={monthlyData.length ? monthlyData : [{ month: 'N/A', amount: 0 }]}
            />
          </div>

          <ExpenseList
            transactions={filteredTransactions}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            startDate={startDate}
            setStartDate={setStartDate}
            endDate={endDate}
            setEndDate={setEndDate}
            onEdit={(item) => {
              setEditingTransaction(item)
              setModalOpen(true)
            }}
            onDelete={handleDeleteTransaction}
          />
        </main>
      </div>

      <ExpenseModal
        isOpen={isModalOpen}
        onClose={() => {
          setModalOpen(false)
          setEditingTransaction(null)
        }}
        onSave={handleSaveTransaction}
        categories={CATEGORIES}
        editingTransaction={editingTransaction}
      />

      <Toast message={toastMessage} onClose={() => setToastMessage('')} />
    </div>
  )
}

export default App