'use client'

import { Badge } from '@/components/ui/badge'
import { usePOSStore } from '@/lib/store/pos-store'
import { formatCurrency } from '@/lib/utils/currency'
import { formatTime } from '@/lib/utils'
import { useEffect, useState } from 'react'
import { Wifi, WifiOff } from 'lucide-react'

export function POSHeader() {
  const { currentOrder, isOnline, getOrderTotals } = usePOSStore()
  const [currentTime, setCurrentTime] = useState(new Date())
  const totals = getOrderTotals()

  // Update time every minute
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date())
    }, 60000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="bg-blue-600 text-white px-6 py-4 flex items-center justify-between shadow-md">
      <div className="flex items-center gap-4">
        <h1 className="text-2xl font-bold">Restaurant POS</h1>

        {/* Online/Offline Status */}
        <div className="flex items-center gap-2">
          {isOnline ? (
            <>
              <Wifi className="w-5 h-5 text-green-400" />
              <span className="text-sm text-green-400">Online</span>
            </>
          ) : (
            <>
              <WifiOff className="w-5 h-5 text-yellow-400" />
              <span className="text-sm text-yellow-400">Offline Mode</span>
            </>
          )}
        </div>
      </div>

      <div className="flex items-center gap-6">
        {/* Table or Order Type */}
        <div>
          {currentOrder.tableNumber ? (
            <Badge variant="secondary" className="text-lg px-4 py-2">
              Table {currentOrder.tableNumber}
            </Badge>
          ) : (
            <Badge variant="secondary" className="text-lg px-4 py-2">
              {currentOrder.orderType === 'COUNTER' ? '🛒 Counter' :
               currentOrder.orderType === 'TAKEAWAY' ? '📦 Takeaway' : '🍽️ Dine In'}
            </Badge>
          )}
        </div>

        {/* Current User (placeholder) */}
        <div className="text-right">
          <div className="text-sm opacity-90">Waiter</div>
          <div className="font-semibold">John Doe</div>
        </div>

        {/* Total */}
        <div className="text-right bg-white/10 px-4 py-2 rounded-lg min-w-[120px]">
          <div className="text-sm opacity-90">Total</div>
          <div className="text-2xl font-bold">{formatCurrency(totals.total)}</div>
        </div>

        {/* Time */}
        <div className="text-right">
          <div className="text-sm opacity-90">Time</div>
          <div className="font-semibold text-lg">{formatTime(currentTime)}</div>
        </div>
      </div>
    </div>
  )
}
