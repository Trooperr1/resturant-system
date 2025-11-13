// Swiss VAT Utilities

import { VatRate } from '@prisma/client'

// Swiss VAT rates
export const VAT_RATES = {
  STANDARD: 0.077,  // 7.7% - most food items, alcohol
  REDUCED: 0.025,   // 2.5% - takeaway food, non-alcoholic drinks
} as const

/**
 * Calculate VAT amount from a subtotal
 */
export function calculateVatAmount(subtotal: number, vatRate: VatRate): number {
  const rate = vatRate === 'STANDARD' ? VAT_RATES.STANDARD : VAT_RATES.REDUCED
  return Math.round(subtotal * rate * 100) / 100 // Round to 2 decimals
}

/**
 * Calculate total including VAT
 */
export function calculateTotalWithVat(subtotal: number, vatRate: VatRate): number {
  const vatAmount = calculateVatAmount(subtotal, vatRate)
  return Math.round((subtotal + vatAmount) * 100) / 100
}

/**
 * Extract VAT from a total amount (reverse calculation)
 */
export function extractVatFromTotal(total: number, vatRate: VatRate): {
  subtotal: number
  vatAmount: number
} {
  const rate = vatRate === 'STANDARD' ? VAT_RATES.STANDARD : VAT_RATES.REDUCED
  const subtotal = total / (1 + rate)
  const vatAmount = total - subtotal

  return {
    subtotal: Math.round(subtotal * 100) / 100,
    vatAmount: Math.round(vatAmount * 100) / 100,
  }
}

/**
 * Get VAT rate as percentage string
 */
export function getVatRateLabel(vatRate: VatRate): string {
  return vatRate === 'STANDARD' ? '7.7%' : '2.5%'
}

/**
 * Calculate order totals with mixed VAT rates
 */
export interface OrderItemWithVat {
  subtotal: number
  vatRate: VatRate
}

export interface OrderTotals {
  subtotal: number
  vatStandard: number
  vatReduced: number
  totalVat: number
  total: number
}

export function calculateOrderTotals(
  items: OrderItemWithVat[],
  discountAmount: number = 0
): OrderTotals {
  // Calculate subtotals by VAT rate
  const standardItems = items.filter(item => item.vatRate === 'STANDARD')
  const reducedItems = items.filter(item => item.vatRate === 'REDUCED')

  const standardSubtotal = standardItems.reduce((sum, item) => sum + item.subtotal, 0)
  const reducedSubtotal = reducedItems.reduce((sum, item) => sum + item.subtotal, 0)

  let subtotal = standardSubtotal + reducedSubtotal

  // Apply discount proportionally
  let finalStandardSubtotal = standardSubtotal
  let finalReducedSubtotal = reducedSubtotal

  if (discountAmount > 0) {
    const discountRatio = discountAmount / subtotal
    const standardDiscount = standardSubtotal * discountRatio
    const reducedDiscount = reducedSubtotal * discountRatio

    finalStandardSubtotal -= standardDiscount
    finalReducedSubtotal -= reducedDiscount
    subtotal -= discountAmount
  }

  // Calculate VAT
  const vatStandard = calculateVatAmount(finalStandardSubtotal, 'STANDARD')
  const vatReduced = calculateVatAmount(finalReducedSubtotal, 'REDUCED')
  const totalVat = vatStandard + vatReduced

  const total = subtotal + totalVat

  return {
    subtotal: Math.round(subtotal * 100) / 100,
    vatStandard: Math.round(vatStandard * 100) / 100,
    vatReduced: Math.round(vatReduced * 100) / 100,
    totalVat: Math.round(totalVat * 100) / 100,
    total: Math.round(total * 100) / 100,
  }
}
