'use client'

import { POSHeader } from '@/components/pos/pos-header'
import { MenuCategories } from '@/components/pos/menu-categories'
import { MenuItemsGrid } from '@/components/pos/menu-items-grid'
import { CurrentOrder } from '@/components/pos/current-order'

export default function POSPage() {
  return (
    <div className="h-screen flex flex-col overflow-hidden bg-gray-50">
      {/* Header */}
      <POSHeader />

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar - Categories */}
        <MenuCategories />

        {/* Center - Menu Items */}
        <MenuItemsGrid />

        {/* Right Sidebar - Current Order */}
        <CurrentOrder />
      </div>
    </div>
  )
}
