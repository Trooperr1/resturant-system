'use client'

import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { usePOSStore, type MenuItem } from '@/lib/store/pos-store'
import { formatCurrency } from '@/lib/utils/currency'
import { cn } from '@/lib/utils'

// Mock menu items (will be fetched from API in production)
const MOCK_MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: 'Margherita Pizza',
    price: 16.00,
    vatRate: 'STANDARD',
    category: '1',
    description: 'Classic tomato, mozzarella, basil',
  },
  {
    id: '2',
    name: 'Quattro Formaggi',
    price: 19.50,
    vatRate: 'STANDARD',
    category: '1',
    description: 'Four cheese pizza',
  },
  {
    id: '3',
    name: 'Prosciutto e Funghi',
    price: 20.00,
    vatRate: 'STANDARD',
    category: '1',
    description: 'Ham and mushrooms',
  },
  {
    id: '4',
    name: 'Caesar Salad',
    price: 18.50,
    vatRate: 'REDUCED',
    category: '3',
    description: 'Romaine, parmesan, croutons, caesar dressing',
  },
  {
    id: '5',
    name: 'Carbonara',
    price: 22.00,
    vatRate: 'STANDARD',
    category: '2',
    description: 'Classic Roman pasta with eggs, bacon, pecorino',
  },
  {
    id: '6',
    name: 'Spaghetti Bolognese',
    price: 20.50,
    vatRate: 'STANDARD',
    category: '2',
    description: 'Traditional meat sauce',
  },
  {
    id: '7',
    name: 'Coca Cola',
    price: 4.50,
    vatRate: 'REDUCED',
    category: '6',
    description: '0.33L bottle',
  },
  {
    id: '8',
    name: 'Sparkling Water',
    price: 3.50,
    vatRate: 'REDUCED',
    category: '6',
    description: '0.5L bottle',
  },
  {
    id: '9',
    name: 'Espresso',
    price: 4.00,
    vatRate: 'STANDARD',
    category: '7',
    description: 'Double shot',
  },
  {
    id: '10',
    name: 'Cappuccino',
    price: 5.50,
    vatRate: 'STANDARD',
    category: '7',
    description: 'Espresso with steamed milk',
  },
  {
    id: '11',
    name: 'Tiramisu',
    price: 8.50,
    vatRate: 'STANDARD',
    category: '5',
    description: 'Classic Italian dessert',
  },
  {
    id: '12',
    name: 'Panna Cotta',
    price: 7.50,
    vatRate: 'STANDARD',
    category: '5',
    description: 'Italian cream dessert with berry sauce',
  },
]

interface MenuItemsGridProps {
  searchQuery?: string
}

export function MenuItemsGrid({ searchQuery = '' }: MenuItemsGridProps) {
  const { selectedCategory, addItem } = usePOSStore()

  // Filter items by category and search
  const filteredItems = MOCK_MENU_ITEMS.filter((item) => {
    const matchesCategory = !selectedCategory || item.category === selectedCategory
    const matchesSearch = !searchQuery ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description?.toLowerCase().includes(searchQuery.toLowerCase())

    return matchesCategory && matchesSearch
  })

  return (
    <div className="flex-1 p-6 overflow-y-auto">
      {/* Search bar */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search menu items..."
          className="w-full h-12 px-4 border border-gray-300 rounded-lg text-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Menu Items Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {filteredItems.map((item) => (
          <Card
            key={item.id}
            className={cn(
              'cursor-pointer hover:shadow-lg transition-all duration-200 hover:scale-105 active:scale-95',
              'min-h-[160px] flex flex-col'
            )}
            onClick={() => addItem(item)}
          >
            <div className="p-4 flex flex-col h-full">
              {/* Item Name */}
              <h3 className="font-semibold text-lg mb-1 line-clamp-2">
                {item.name}
              </h3>

              {/* Description */}
              {item.description && (
                <p className="text-xs text-gray-500 mb-2 line-clamp-2 flex-1">
                  {item.description}
                </p>
              )}

              {/* Price & VAT Badge */}
              <div className="flex items-center justify-between mt-auto">
                <span className="text-xl font-bold text-blue-600">
                  {formatCurrency(item.price)}
                </span>
                <Badge
                  variant={item.vatRate === 'STANDARD' ? 'default' : 'secondary'}
                  className="text-xs"
                >
                  {item.vatRate === 'STANDARD' ? '7.7%' : '2.5%'}
                </Badge>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* No results */}
      {filteredItems.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          <p className="text-lg">No items found</p>
          <p className="text-sm">Try adjusting your filters or search query</p>
        </div>
      )}
    </div>
  )
}
