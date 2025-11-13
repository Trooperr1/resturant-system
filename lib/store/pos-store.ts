// POS State Management with Zustand
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { OrderType, OrderStatus, VatRate } from '@prisma/client'
import { calculateOrderTotals, type OrderItemWithVat } from '@/lib/utils/vat'

// Types
export interface MenuItem {
  id: string
  name: string
  price: number
  vatRate: VatRate
  category: string
  image?: string
  description?: string
}

export interface OrderItemModifier {
  name: string
  price: number
}

export interface OrderItem {
  id: string
  menuItemId: string
  name: string
  quantity: number
  unitPrice: number
  vatRate: VatRate
  modifiers: OrderItemModifier[]
  notes?: string
  subtotal: number
}

export interface CurrentOrder {
  items: OrderItem[]
  tableId?: string
  tableNumber?: string
  orderType: OrderType
  notes?: string
  customerName?: string
  customerPhone?: string
}

interface POSState {
  // Current order
  currentOrder: CurrentOrder

  // Selected category
  selectedCategory: string | null

  // UI state
  isOnline: boolean

  // Actions
  addItem: (menuItem: MenuItem, quantity?: number) => void
  removeItem: (itemId: string) => void
  updateItemQuantity: (itemId: string, quantity: number) => void
  addModifier: (itemId: string, modifier: OrderItemModifier) => void
  addItemNotes: (itemId: string, notes: string) => void
  clearOrder: () => void
  setOrderType: (type: OrderType) => void
  setTable: (tableId: string, tableNumber: string) => void
  setCustomerInfo: (name?: string, phone?: string) => void
  setCategory: (categoryId: string | null) => void
  setOnlineStatus: (status: boolean) => void

  // Computed
  getOrderTotals: () => {
    subtotal: number
    vatStandard: number
    vatReduced: number
    totalVat: number
    total: number
    itemCount: number
  }
}

const initialOrder: CurrentOrder = {
  items: [],
  orderType: 'DINE_IN',
}

export const usePOSStore = create<POSState>()(
  persist(
    (set, get) => ({
      currentOrder: initialOrder,
      selectedCategory: null,
      isOnline: true,

      addItem: (menuItem, quantity = 1) => {
        set((state) => {
          // Check if item already exists (same item, no modifiers)
          const existingItemIndex = state.currentOrder.items.findIndex(
            (item) => item.menuItemId === menuItem.id && item.modifiers.length === 0
          )

          if (existingItemIndex !== -1) {
            // Update quantity
            const updatedItems = [...state.currentOrder.items]
            const item = updatedItems[existingItemIndex]
            item.quantity += quantity
            item.subtotal = item.quantity * item.unitPrice

            return {
              currentOrder: {
                ...state.currentOrder,
                items: updatedItems,
              },
            }
          } else {
            // Add new item
            const newItem: OrderItem = {
              id: `item-${Date.now()}-${Math.random()}`,
              menuItemId: menuItem.id,
              name: menuItem.name,
              quantity,
              unitPrice: menuItem.price,
              vatRate: menuItem.vatRate,
              modifiers: [],
              subtotal: menuItem.price * quantity,
            }

            return {
              currentOrder: {
                ...state.currentOrder,
                items: [...state.currentOrder.items, newItem],
              },
            }
          }
        })
      },

      removeItem: (itemId) => {
        set((state) => ({
          currentOrder: {
            ...state.currentOrder,
            items: state.currentOrder.items.filter((item) => item.id !== itemId),
          },
        }))
      },

      updateItemQuantity: (itemId, quantity) => {
        set((state) => {
          if (quantity <= 0) {
            // Remove item if quantity is 0 or less
            return {
              currentOrder: {
                ...state.currentOrder,
                items: state.currentOrder.items.filter((item) => item.id !== itemId),
              },
            }
          }

          const updatedItems = state.currentOrder.items.map((item) => {
            if (item.id === itemId) {
              const modifiersTotal = item.modifiers.reduce((sum, mod) => sum + mod.price, 0)
              const unitPrice = item.unitPrice + modifiersTotal
              return {
                ...item,
                quantity,
                subtotal: unitPrice * quantity,
              }
            }
            return item
          })

          return {
            currentOrder: {
              ...state.currentOrder,
              items: updatedItems,
            },
          }
        })
      },

      addModifier: (itemId, modifier) => {
        set((state) => {
          const updatedItems = state.currentOrder.items.map((item) => {
            if (item.id === itemId) {
              const newModifiers = [...item.modifiers, modifier]
              const modifiersTotal = newModifiers.reduce((sum, mod) => sum + mod.price, 0)
              const unitPrice = item.unitPrice + modifiersTotal
              return {
                ...item,
                modifiers: newModifiers,
                subtotal: unitPrice * item.quantity,
              }
            }
            return item
          })

          return {
            currentOrder: {
              ...state.currentOrder,
              items: updatedItems,
            },
          }
        })
      },

      addItemNotes: (itemId, notes) => {
        set((state) => {
          const updatedItems = state.currentOrder.items.map((item) =>
            item.id === itemId ? { ...item, notes } : item
          )

          return {
            currentOrder: {
              ...state.currentOrder,
              items: updatedItems,
            },
          }
        })
      },

      clearOrder: () => {
        set({ currentOrder: initialOrder })
      },

      setOrderType: (type) => {
        set((state) => ({
          currentOrder: {
            ...state.currentOrder,
            orderType: type,
            // Clear table if switching to counter/takeaway
            ...(type !== 'DINE_IN' && { tableId: undefined, tableNumber: undefined }),
          },
        }))
      },

      setTable: (tableId, tableNumber) => {
        set((state) => ({
          currentOrder: {
            ...state.currentOrder,
            tableId,
            tableNumber,
            orderType: 'DINE_IN',
          },
        }))
      },

      setCustomerInfo: (name, phone) => {
        set((state) => ({
          currentOrder: {
            ...state.currentOrder,
            customerName: name,
            customerPhone: phone,
          },
        }))
      },

      setCategory: (categoryId) => {
        set({ selectedCategory: categoryId })
      },

      setOnlineStatus: (status) => {
        set({ isOnline: status })
      },

      getOrderTotals: () => {
        const state = get()
        const items = state.currentOrder.items

        if (items.length === 0) {
          return {
            subtotal: 0,
            vatStandard: 0,
            vatReduced: 0,
            totalVat: 0,
            total: 0,
            itemCount: 0,
          }
        }

        const itemsWithVat: OrderItemWithVat[] = items.map((item) => ({
          subtotal: item.subtotal,
          vatRate: item.vatRate,
        }))

        const totals = calculateOrderTotals(itemsWithVat)
        const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)

        return {
          ...totals,
          itemCount,
        }
      },
    }),
    {
      name: 'pos-storage',
      partialPersist: (state) => ({
        currentOrder: state.currentOrder,
      }),
    }
  )
)
