// Currency Formatting Utilities

export const DEFAULT_CURRENCY = process.env.DEFAULT_CURRENCY || 'CHF'
export const DEFAULT_LOCALE = 'de-CH' // Swiss German by default

/**
 * Format amount as Swiss Francs (CHF)
 */
export function formatCurrency(
  amount: number,
  currency: string = DEFAULT_CURRENCY,
  locale: string = DEFAULT_LOCALE
): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount)
}

/**
 * Format amount without currency symbol
 */
export function formatAmount(amount: number, locale: string = DEFAULT_LOCALE): string {
  return new Intl.NumberFormat(locale, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount)
}

/**
 * Calculate change for cash payment
 */
export function calculateChange(total: number, cashReceived: number): number {
  return Math.round((cashReceived - total) * 100) / 100
}

/**
 * Parse currency input (handle different formats)
 */
export function parseCurrencyInput(input: string): number {
  // Remove currency symbols and spaces
  const cleaned = input.replace(/[^\d.,-]/g, '')

  // Handle European format (1.234,56) and US format (1,234.56)
  const hasComma = cleaned.includes(',')
  const hasDot = cleaned.includes('.')

  let normalized = cleaned

  if (hasComma && hasDot) {
    // Both present: determine which is decimal separator
    const lastComma = cleaned.lastIndexOf(',')
    const lastDot = cleaned.lastIndexOf('.')

    if (lastComma > lastDot) {
      // European: 1.234,56
      normalized = cleaned.replace(/\./g, '').replace(',', '.')
    } else {
      // US: 1,234.56
      normalized = cleaned.replace(/,/g, '')
    }
  } else if (hasComma) {
    // Only comma: assume decimal separator
    normalized = cleaned.replace(',', '.')
  }

  return parseFloat(normalized) || 0
}
