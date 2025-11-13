'use client'

import { Button } from '@/components/ui/button'
import { usePOSStore } from '@/lib/store/pos-store'
import { cn } from '@/lib/utils'

// Mock categories (will be fetched from API in production)
const MOCK_CATEGORIES = [
  { id: '1', name: 'Pizza', icon: '🍕' },
  { id: '2', name: 'Pasta', icon: '🍝' },
  { id: '3', name: 'Salads', icon: '🥗' },
  { id: '4', name: 'Burgers', icon: '🍔' },
  { id: '5', name: 'Desserts', icon: '🍰' },
  { id: '6', name: 'Drinks', icon: '🍷' },
  { id: '7', name: 'Hot Drinks', icon: '☕' },
  { id: '8', name: 'Appetizers', icon: '🥙' },
]

interface MenuCategoriesProps {
  onCategorySelect?: (categoryId: string) => void
}

export function MenuCategories({ onCategorySelect }: MenuCategoriesProps) {
  const { selectedCategory, setCategory } = usePOSStore()

  const handleCategoryClick = (categoryId: string) => {
    setCategory(categoryId)
    onCategorySelect?.(categoryId)
  }

  return (
    <div className="w-48 bg-gray-100 border-r border-gray-200 p-4 flex flex-col gap-2 overflow-y-auto">
      <div className="mb-2">
        <h2 className="text-sm font-semibold text-gray-600 uppercase mb-2">
          Menu Categories
        </h2>
      </div>

      {/* All Items */}
      <Button
        variant={selectedCategory === null ? 'default' : 'ghost'}
        className={cn(
          'w-full justify-start text-left h-14 text-base',
          selectedCategory === null && 'bg-blue-600 text-white hover:bg-blue-700'
        )}
        onClick={() => handleCategoryClick(null as any)}
      >
        <span className="mr-2 text-xl">📋</span>
        All Items
      </Button>

      {/* Categories */}
      {MOCK_CATEGORIES.map((category) => (
        <Button
          key={category.id}
          variant={selectedCategory === category.id ? 'default' : 'ghost'}
          className={cn(
            'w-full justify-start text-left h-14 text-base',
            selectedCategory === category.id && 'bg-blue-600 text-white hover:bg-blue-700'
          )}
          onClick={() => handleCategoryClick(category.id)}
        >
          <span className="mr-2 text-xl">{category.icon}</span>
          {category.name}
        </Button>
      ))}
    </div>
  )
}
