const options: Intl.NumberFormatOptions = { style: 'currency', currency: 'UAH' }

const wholeFormatter = new Intl.NumberFormat('uk-UA', { ...options, maximumFractionDigits: 0 })
const fractionalFormatter = new Intl.NumberFormat('uk-UA', {
  ...options,
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

export const formatPrice = (amount: number) =>
  Number.isInteger(amount) ? wholeFormatter.format(amount) : fractionalFormatter.format(amount)
