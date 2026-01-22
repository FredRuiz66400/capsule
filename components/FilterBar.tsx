"use client"

import { useState } from 'react'
import type { ClothingFilters, ClothingCategory, ClothingColor } from '@/types'
import { cn } from '@/lib/utils'

interface FilterBarProps {
  filters: ClothingFilters
  onFiltersChange: (filters: ClothingFilters) => void
  className?: string
}

const CATEGORIES: { value: ClothingCategory; label: string }[] = [
  { value: 'tops', label: 'Tops' },
  { value: 'bottoms', label: 'Bottoms' },
  { value: 'dresses', label: 'Dresses' },
  { value: 'outerwear', label: 'Outerwear' },
  { value: 'shoes', label: 'Shoes' },
  { value: 'accessories', label: 'Accessories' },
]

export default function FilterBar({ filters, onFiltersChange, className }: FilterBarProps) {
  const [showAllCategories, setShowAllCategories] = useState(false)

  const toggleCategory = (category: ClothingCategory) => {
    const currentCategories = filters.category || []
    const newCategories = currentCategories.includes(category)
      ? currentCategories.filter((c) => c !== category)
      : [...currentCategories, category]
    
    onFiltersChange({
      ...filters,
      category: newCategories.length > 0 ? newCategories : undefined,
    })
  }

  const clearFilters = () => {
    onFiltersChange({})
  }

  const hasActiveFilters = 
    (filters.category && filters.category.length > 0) ||
    (filters.color && filters.color.length > 0) ||
    filters.favorite !== undefined

  return (
    <div className={cn("space-y-3", className)}>
      {/* Categories */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {CATEGORIES.map((cat) => {
          const isActive = filters.category?.includes(cat.value)
          return (
            <button
              key={cat.value}
              onClick={() => toggleCategory(cat.value)}
              className={cn(
                "px-4 py-2 rounded-full text-sm whitespace-nowrap transition-all",
                isActive
                  ? "bg-sage text-white shadow-sm"
                  : "bg-white border border-gray-light text-gray-dark hover:border-sage hover:text-black"
              )}
            >
              {cat.label}
            </button>
          )
        })}
      </div>

      {/* Quick filters */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => onFiltersChange({ ...filters, favorite: !filters.favorite ? true : undefined })}
          className={cn(
            "px-3 py-1.5 rounded-full text-xs transition-all flex items-center gap-1",
            filters.favorite
              ? "bg-red-50 text-red-600 border border-red-200"
              : "bg-white border border-gray-light text-gray-dark hover:border-gray-medium"
          )}
        >
          <svg className="w-4 h-4" fill={filters.favorite ? "currentColor" : "none"} viewBox="0 0 20 20" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
          Favorites
        </button>

        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="px-3 py-1.5 rounded-full text-xs bg-gray-100 text-gray-dark hover:bg-gray-200 transition-all"
          >
            Clear all
          </button>
        )}
      </div>
    </div>
  )
}
