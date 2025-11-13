'use client'

import { useState, useEffect } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { formatTime, getMinutesDifference } from '@/lib/utils'
import { Clock, AlertTriangle } from 'lucide-react'

// Mock order data (will be fetched from API/WebSocket in production)
const MOCK_ORDERS = [
  {
    id: '1',
    orderNumber: '#0001',
    table: 'Table 5',
    status: 'NEW' as const,
    createdAt: new Date(Date.now() - 2 * 60000), // 2 minutes ago
    items: [
      { id: '1', name: 'Margherita Pizza', quantity: 2, notes: 'Extra basil', allergens: [] },
      { id: '2', name: 'Caesar Salad', quantity: 1, notes: '', allergens: [] },
    ],
  },
  {
    id: '2',
    orderNumber: '#0002',
    table: 'Table 12',
    status: 'NEW' as const,
    createdAt: new Date(Date.now() - 5 * 60000), // 5 minutes ago
    items: [
      { id: '3', name: 'Carbonara', quantity: 1, notes: '', allergens: ['GLUTEN', 'DAIRY'] },
      { id: '4', name: 'Burger', quantity: 2, notes: 'No onions', allergens: ['GLUTEN'] },
    ],
  },
  {
    id: '3',
    orderNumber: '#0003',
    table: 'Counter',
    status: 'PREPARING' as const,
    createdAt: new Date(Date.now() - 8 * 60000), // 8 minutes ago
    items: [
      { id: '5', name: 'Spaghetti Bolognese', quantity: 1, notes: '', allergens: ['GLUTEN'] },
      { id: '6', name: 'Tiramisu', quantity: 2, notes: '', allergens: ['GLUTEN', 'DAIRY', 'EGGS'] },
    ],
  },
  {
    id: '4',
    orderNumber: '#0004',
    table: 'Table 8',
    status: 'PREPARING' as const,
    createdAt: new Date(Date.now() - 12 * 60000), // 12 minutes ago
    items: [
      { id: '7', name: 'Quattro Formaggi', quantity: 1, notes: '', allergens: ['GLUTEN', 'DAIRY'] },
    ],
  },
  {
    id: '5',
    orderNumber: '#0005',
    table: 'Table 3',
    status: 'READY' as const,
    createdAt: new Date(Date.now() - 15 * 60000), // 15 minutes ago
    items: [
      { id: '8', name: 'Greek Salad', quantity: 2, notes: '', allergens: [] },
    ],
  },
]

type OrderStatus = 'NEW' | 'PREPARING' | 'READY'

export default function KitchenDisplayPage() {
  const [orders, setOrders] = useState(MOCK_ORDERS)
  const [currentTime, setCurrentTime] = useState(new Date())

  // Update time every second
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  // Auto-refresh orders (simulate real-time updates)
  useEffect(() => {
    const interval = setInterval(() => {
      // In production, fetch new orders from API or WebSocket
      console.log('Refreshing orders...')
    }, 5000) // Every 5 seconds
    return () => clearInterval(interval)
  }, [])

  const updateOrderStatus = (orderId: string, newStatus: OrderStatus) => {
    setOrders(prevOrders =>
      prevOrders.map(order =>
        order.id === orderId ? { ...order, status: newStatus } : order
      )
    )

    // In production, send to API
    console.log(`Order ${orderId} status changed to ${newStatus}`)
  }

  const getOrdersByStatus = (status: OrderStatus) => {
    return orders.filter(order => order.status === status)
  }

  const getTimeColor = (createdAt: Date) => {
    const minutes = getMinutesDifference(createdAt, currentTime)
    if (minutes > 15) return 'text-red-600'
    if (minutes > 10) return 'text-yellow-600'
    return 'text-gray-600'
  }

  const StatusColumn = ({ status, title, count, bgColor }: {
    status: OrderStatus
    title: string
    count: number
    bgColor: string
  }) => {
    const orderList = getOrdersByStatus(status)

    return (
      <div className="flex-1 flex flex-col min-w-0">
        <div className={`${bgColor} text-white p-4 rounded-t-lg`}>
          <h2 className="text-xl font-bold">
            {title} ({count})
          </h2>
        </div>

        <div className="flex-1 bg-gray-50 p-4 space-y-4 overflow-y-auto rounded-b-lg">
          {orderList.length === 0 ? (
            <div className="text-center text-gray-400 py-8">
              <p>No orders</p>
            </div>
          ) : (
            orderList.map((order) => {
              const minutes = getMinutesDifference(order.createdAt, currentTime)
              const isUrgent = minutes > 10

              return (
                <Card
                  key={order.id}
                  className={`${isUrgent ? 'border-red-500 border-2 shadow-lg' : ''}`}
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-lg">{order.table}</CardTitle>
                        <p className="text-sm text-gray-500">{order.orderNumber}</p>
                      </div>

                      <div className="text-right">
                        <div className={`flex items-center gap-1 text-sm font-semibold ${getTimeColor(order.createdAt)}`}>
                          <Clock className="w-4 h-4" />
                          {minutes}m
                        </div>
                        {isUrgent && (
                          <div className="flex items-center gap-1 text-red-600 text-xs mt-1">
                            <AlertTriangle className="w-3 h-3" />
                            URGENT
                          </div>
                        )}
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-3">
                    {/* Order Items */}
                    {order.items.map((item) => (
                      <div key={item.id} className="border-l-4 border-blue-500 pl-3 py-2">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="font-semibold text-lg">
                              {item.quantity}x {item.name}
                            </div>

                            {item.notes && (
                              <div className="text-sm text-blue-600 mt-1 italic">
                                📝 {item.notes}
                              </div>
                            )}

                            {item.allergens.length > 0 && (
                              <div className="mt-2 flex items-center gap-2">
                                <AlertTriangle className="w-4 h-4 text-red-600" />
                                <div className="flex gap-1 flex-wrap">
                                  {item.allergens.map((allergen) => (
                                    <Badge
                                      key={allergen}
                                      variant="destructive"
                                      className="text-xs"
                                    >
                                      {allergen}
                                    </Badge>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}

                    {/* Action Buttons */}
                    <div className="pt-2 flex gap-2">
                      {status === 'NEW' && (
                        <Button
                          className="w-full bg-yellow-500 hover:bg-yellow-600"
                          size="lg"
                          onClick={() => updateOrderStatus(order.id, 'PREPARING')}
                        >
                          Start Cooking
                        </Button>
                      )}

                      {status === 'PREPARING' && (
                        <Button
                          className="w-full bg-green-600 hover:bg-green-700"
                          size="lg"
                          onClick={() => updateOrderStatus(order.id, 'READY')}
                        >
                          Mark Ready
                        </Button>
                      )}

                      {status === 'READY' && (
                        <Button
                          className="w-full bg-gray-600 hover:bg-gray-700"
                          size="lg"
                          onClick={() => {
                            // Remove from kitchen display (served)
                            setOrders(prev => prev.filter(o => o.id !== order.id))
                          }}
                        >
                          Served
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              )
            })
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="h-screen flex flex-col bg-gray-900">
      {/* Header */}
      <div className="bg-gray-800 text-white px-6 py-4 flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-4">
          <h1 className="text-3xl font-bold">🍳 Kitchen Display System</h1>
          <Badge variant="success" className="text-lg px-4 py-1">
            ONLINE
          </Badge>
        </div>

        <div className="text-right">
          <div className="text-sm opacity-75">Current Time</div>
          <div className="text-2xl font-bold">{formatTime(currentTime)}</div>
        </div>
      </div>

      {/* Order Columns */}
      <div className="flex-1 flex gap-4 p-4 overflow-hidden">
        <StatusColumn
          status="NEW"
          title="NEW ORDERS"
          count={getOrdersByStatus('NEW').length}
          bgColor="bg-red-600"
        />

        <StatusColumn
          status="PREPARING"
          title="COOKING"
          count={getOrdersByStatus('PREPARING').length}
          bgColor="bg-yellow-600"
        />

        <StatusColumn
          status="READY"
          title="READY TO SERVE"
          count={getOrdersByStatus('READY').length}
          bgColor="bg-green-600"
        />
      </div>
    </div>
  )
}
