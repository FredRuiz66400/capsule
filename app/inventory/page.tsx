"use client"

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import BottomNav from "@/components/BottomNav"
import ClothingCard from "@/components/ClothingCard"
import FilterBar from "@/components/FilterBar"
import SearchBar from "@/components/SearchBar"
import { EmptyWardrobe, NoResults } from "@/components/EmptyState"
import { ClothingCardSkeleton } from "@/components/LoadingSpinner"
import type { ClothingFilters, ClothingItem } from "@/types"

// Mock data - Will be replaced with real data from Supabase
const MOCK_ITEMS: ClothingItem[] = [
  {
    id: '1',
    user_id: 'user-1',
    name: 'White Cotton T-Shirt',
    category: 'tops',
    color: 'white',
    style: 'casual',
    material: 'cotton',
    season: ['spring', 'summer'],
    brand: 'Uniqlo',
    price: 19.99,
    image_url: '/placeholder-tshirt.jpg',
    wear_count: 12,
    favorite: true,
    tags: ['casual', 'everyday', 'cotton'],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  // Add more mock items as needed
]

export default function InventoryPage() {
  const router = useRouter()
  const [filters, setFilters] = useState<ClothingFilters>({})
  const [searchQuery, setSearchQuery] = useState('')
  
  // In production, use: const { items, loading, error } = useClothingItems({ filters })
  const items = MOCK_ITEMS
  const loading = false

  const handleClearFilters = () => {
    setFilters({})
    setSearchQuery('')
  }

  const filteredItems = items.filter(item => {
    if (searchQuery && !item.name?.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false
    }
    return true
  })

  return (
    <>
      <div className="px-6 pt-12 pb-24">
        {/* Header */}
        <div className="mb-6">
          <h2 className="text-3xl font-light mb-2">Your Wardrobe</h2>
          <p className="text-sm text-gray-dark">{filteredItems.length} items</p>
        </div>

        {/* Search Bar */}
        <SearchBar 
          value={searchQuery}
          onChange={setSearchQuery}
          className="mb-4"
        />

        {/* Filters */}
        <FilterBar 
          filters={filters}
          onFiltersChange={setFilters}
          className="mb-6"
        />

        {/* Content */}
        {loading ? (
          <div className="grid grid-cols-3 gap-4">
            {[...Array(6)].map((_, i) => (
              <ClothingCardSkeleton key={i} />
            ))}
          </div>
        ) : filteredItems.length === 0 ? (
          searchQuery || Object.keys(filters).length > 0 ? (
            <NoResults onClearFilters={handleClearFilters} />
          ) : (
            <EmptyWardrobe onAddItem={() => router.push('/scan')} />
          )
        ) : (
          <div className="grid grid-cols-3 gap-4">
            {filteredItems.map((item) => (
              <ClothingCard
                key={item.id}
                item={item}
                onClick={() => router.push(`/inventory/${item.id}`)}
                showWearCount
              />
            ))}
          </div>
        )}
      </div>
      
      <BottomNav />
    </>
  )
}
