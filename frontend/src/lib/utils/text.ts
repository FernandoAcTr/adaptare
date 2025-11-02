export function sentenceCase(str: string) {
  if (!str) return ''

  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase()
}

export function formatMoney(amount: number) {
  if (amount == undefined) return ''
  return Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount)
}

export function formatNumber(amount: number) {
  if (amount == undefined) return ''
  return Intl.NumberFormat('en-US').format(amount)
}
