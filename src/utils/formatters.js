const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

const dateFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
})

export const formatCurrency = (value) => currencyFormatter.format(Number(value) || 0)

export const formatDate = (value) => {
  if (!value) return '-'
  return dateFormatter.format(new Date(value))
}

export const monthLabel = (value) => {
  const date = new Date(value)
  return date.toLocaleDateString('en-US', { month: 'short' })
}