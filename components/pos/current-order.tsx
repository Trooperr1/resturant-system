'use client'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { usePOSStore } from '@/lib/store/pos-store'
import { formatCurrency } from '@/lib/utils/currency'
import { Minus, Plus, Trash2, Send, Clock, Ban, DollarSign, Split } from 'lucide-react'
import { cn } from '@/lib/utils'

export function CurrentOrder() {
  const {
    currentOrder,
    removeItem,
    updateItemQuantity,
    clearOrder,
    getOrderTotals,
  } = usePOSStore()

  const totals = getOrderTotals()

  return (
    <div className="w-96 bg-white border-l border-gray-200 flex flex-col">
      {/* Order Header */}
      <div className="p-4 border-b border-gray-200">
        <h2 className="text-xl font-bold">Current Order</h2>
        {currentOrder.items.length > 0 && (
          <p className="text-sm text-gray-500 mt-1">
            {totals.itemCount} item{totals.itemCount !== 1 ? 's' : ''}
          </p>
        )}
      </div>

      {/* Order Items */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {currentOrder.items.length === 0 ? (
          <div className="text-center py-12 text-gray-400">
            <p className="text-lg mb-2">No items in order</p>
            <p className="text-sm">Select items from the menu to start</p>
          </div>
        ) : (
          currentOrder.items.map((item) => (
            <Card key={item.id} className="p-3">
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <h4 className="font-semibold">{item.name}</h4>
                  {item.modifiers.length > 0 && (
                    <div className="text-xs text-gray-500 mt-1">
                      {item.modifiers.map((mod) => (
                        <div key={mod.name}>
                          + {mod.name} ({formatCurrency(mod.price)})
                        </div>
                      ))}
                    </div>
                  )}
                  {item.notes && (
                    <div className="text-xs text-blue-600 mt-1 italic">
                      Note: {item.notes}
                    </div>
                  )}
                </div>

                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-red-500 hover:text-red-700 hover:bg-red-50"
                  onClick={() => removeItem(item.id)}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>

              <div className="flex items-center justify-between">
                {/* Quantity Controls */}
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => updateItemQuantity(item.id, item.quantity - 1)}
                  >
                    <Minus className="w-4 h-4" />
                  </Button>

                  <span className="w-8 text-center font-semibold">
                    {item.quantity}
                  </span>

                  <Button
                    variant="outline"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => updateItemQuantity(item.id, item.quantity + 1)}
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>

                {/* Item Total */}
                <div className="text-right">
                  <div className="text-sm text-gray-500">
                    {formatCurrency(item.unitPrice)} × {item.quantity}
                  </div>
                  <div className="font-bold text-lg">
                    {formatCurrency(item.subtotal)}
                  </div>
                </div>
              </div>
            </Card>
          ))
        )}
      </div>

      {/* Order Summary */}
      {currentOrder.items.length > 0 && (
        <div className="border-t border-gray-200 p-4 space-y-2">
          {/* Subtotal */}
          <div className="flex justify-between text-sm">
            <span>Subtotal</span>
            <span>{formatCurrency(totals.subtotal)}</span>
          </div>

          {/* VAT Breakdown */}
          {totals.vatStandard > 0 && (
            <div className="flex justify-between text-sm text-gray-600">
              <span>VAT 7.7%</span>
              <span>{formatCurrency(totals.vatStandard)}</span>
            </div>
          )}
          {totals.vatReduced > 0 && (
            <div className="flex justify-between text-sm text-gray-600">
              <span>VAT 2.5%</span>
              <span>{formatCurrency(totals.vatReduced)}</span>
            </div>
          )}

          {/* Total */}
          <div className="flex justify-between text-xl font-bold pt-2 border-t border-gray-300">
            <span>TOTAL</span>
            <span className="text-blue-600">{formatCurrency(totals.total)}</span>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      {currentOrder.items.length > 0 && (
        <div className="p-4 border-t border-gray-200 space-y-2">
          {/* Primary Actions */}
          <div className="grid grid-cols-3 gap-2 mb-2">
            <Button
              variant="success"
              className="h-14 flex-col gap-1"
              onClick={() => alert('Send to Kitchen')}
            >
              <Send className="w-5 h-5" />
              <span className="text-xs">Send</span>
            </Button>

            <Button
              variant="warning"
              className="h-14 flex-col gap-1"
              onClick={() => alert('Hold Order')}
            >
              <Clock className="w-5 h-5" />
              <span className="text-xs">Hold</span>
            </Button>

            <Button
              variant="destructive"
              className="h-14 flex-col gap-1"
              onClick={() => {
                if (confirm('Cancel this order?')) {
                  clearOrder()
                }
              }}
            >
              <Ban className="w-5 h-5" />
              <span className="text-xs">Cancel</span>
            </Button>
          </div>

          {/* Secondary Actions */}
          <div className="grid grid-cols-2 gap-2">
            <Button variant="outline" className="h-12" onClick={() => alert('Split Bill')}>
              <Split className="w-4 h-4 mr-2" />
              Split Bill
            </Button>

            <Button
              variant="default"
              className="h-12 bg-green-600 hover:bg-green-700"
              onClick={() => alert('Process Payment')}
            >
              <DollarSign className="w-4 h-4 mr-2" />
              Pay Now
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
