'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import Link from 'next/link'
import {
  ShoppingCart,
  ChefHat,
  Settings,
  BarChart3,
  Users,
  Package,
} from 'lucide-react'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            🍽️ Restaurant POS System
          </h1>
          <p className="text-xl text-gray-600">
            Complete Point of Sale Solution for Swiss Restaurants
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Table Service • Counter Service • Kitchen Display • Inventory • Reports
          </p>
        </div>

        {/* Main Modules */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {/* POS System */}
          <Link href="/pos">
            <Card className="cursor-pointer hover:shadow-xl transition-all duration-200 hover:scale-105 border-2 border-blue-200">
              <CardHeader>
                <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-4">
                  <ShoppingCart className="w-6 h-6 text-white" />
                </div>
                <CardTitle>POS Terminal</CardTitle>
                <CardDescription>
                  Take orders, manage tables, process payments
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full" size="lg">
                  Open POS
                </Button>
              </CardContent>
            </Card>
          </Link>

          {/* Kitchen Display */}
          <Link href="/kitchen">
            <Card className="cursor-pointer hover:shadow-xl transition-all duration-200 hover:scale-105 border-2 border-green-200">
              <CardHeader>
                <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center mb-4">
                  <ChefHat className="w-6 h-6 text-white" />
                </div>
                <CardTitle>Kitchen Display</CardTitle>
                <CardDescription>
                  View orders, mark items as prepared, manage queue
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full bg-green-600 hover:bg-green-700" size="lg">
                  Open Kitchen
                </Button>
              </CardContent>
            </Card>
          </Link>

          {/* Admin Panel */}
          <Link href="/admin">
            <Card className="cursor-pointer hover:shadow-xl transition-all duration-200 hover:scale-105 border-2 border-purple-200">
              <CardHeader>
                <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center mb-4">
                  <Settings className="w-6 h-6 text-white" />
                </div>
                <CardTitle>Admin Panel</CardTitle>
                <CardDescription>
                  Manage menu, users, settings, and configuration
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full bg-purple-600 hover:bg-purple-700" size="lg">
                  Open Admin
                </Button>
              </CardContent>
            </Card>
          </Link>

          {/* Reports */}
          <Link href="/reports">
            <Card className="cursor-pointer hover:shadow-xl transition-all duration-200 hover:scale-105 border-2 border-orange-200">
              <CardHeader>
                <div className="w-12 h-12 bg-orange-600 rounded-lg flex items-center justify-center mb-4">
                  <BarChart3 className="w-6 h-6 text-white" />
                </div>
                <CardTitle>Reports & Analytics</CardTitle>
                <CardDescription>
                  Sales reports, insights, and performance metrics
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full bg-orange-600 hover:bg-orange-700" size="lg">
                  View Reports
                </Button>
              </CardContent>
            </Card>
          </Link>

          {/* Inventory */}
          <Link href="/inventory">
            <Card className="cursor-pointer hover:shadow-xl transition-all duration-200 hover:scale-105 border-2 border-cyan-200">
              <CardHeader>
                <div className="w-12 h-12 bg-cyan-600 rounded-lg flex items-center justify-center mb-4">
                  <Package className="w-6 h-6 text-white" />
                </div>
                <CardTitle>Inventory</CardTitle>
                <CardDescription>
                  Stock management, suppliers, purchase orders
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full bg-cyan-600 hover:bg-cyan-700" size="lg">
                  Manage Stock
                </Button>
              </CardContent>
            </Card>
          </Link>

          {/* Staff Management */}
          <Link href="/staff">
            <Card className="cursor-pointer hover:shadow-xl transition-all duration-200 hover:scale-105 border-2 border-pink-200">
              <CardHeader>
                <div className="w-12 h-12 bg-pink-600 rounded-lg flex items-center justify-center mb-4">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <CardTitle>Staff & Shifts</CardTitle>
                <CardDescription>
                  Manage staff, shifts, performance tracking
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full bg-pink-600 hover:bg-pink-700" size="lg">
                  Manage Staff
                </Button>
              </CardContent>
            </Card>
          </Link>
        </div>

        {/* Quick Stats (placeholder) */}
        <Card className="bg-white">
          <CardHeader>
            <CardTitle>Today&apos;s Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">CHF 0.00</div>
                <div className="text-sm text-gray-500">Total Sales</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">0</div>
                <div className="text-sm text-gray-500">Orders</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600">0/15</div>
                <div className="text-sm text-gray-500">Tables Occupied</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-600">CHF 0.00</div>
                <div className="text-sm text-gray-500">Avg Order Value</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center mt-12 text-gray-500 text-sm">
          <p>Restaurant POS System v1.0 • Swiss Market Compliant • VAT Ready</p>
          <p className="mt-2">
            Multi-language (DE/FR/IT/EN) • TWINT • Cash • Cards • Offline Mode
          </p>
        </div>
      </div>
    </div>
  )
}
