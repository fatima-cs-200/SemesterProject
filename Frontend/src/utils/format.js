const CURRENCY = 'USD'

export const formatPrice = (value) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: CURRENCY }).format(
    Number(value) || 0,
  )
