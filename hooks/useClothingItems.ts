"use client"

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import type { ClothingItem, ClothingFilters, SortOptions } from '@/types'

interface UseClothingItemsOptions {
  filters?: ClothingFilters
  sort?: SortOptions
  limit?: number
}

export function useClothingItems(options: UseClothingItemsOptions = {}) {
  const [items, setItems] = useState<ClothingItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const supabase = createClient()

  useEffect(() => {
    async function fetchItems() {
      try {
        setLoading(true)
        
        let query = supabase
          .from('clothing_items')
          .select('*')

        // Apply filters
        if (options.filters?.category) {
          query = query.in('category', options.filters.category)
        }
        if (options.filters?.color) {
          query = query.in('color', options.filters.color)
        }
        if (options.filters?.style) {
          query = query.in('style', options.filters.style)
        }
        if (options.filters?.favorite !== undefined) {
          query = query.eq('favorite', options.filters.favorite)
        }
        if (options.filters?.search) {
          query = query.ilike('name', `%${options.filters.search}%`)
        }

        // Apply sorting
        if (options.sort) {
          query = query.order(options.sort.sort_by, { 
            ascending: options.sort.order === 'asc' 
          })
        } else {
          query = query.order('created_at', { ascending: false })
        }

        // Apply limit
        if (options.limit) {
          query = query.limit(options.limit)
        }

        const { data, error: fetchError } = await query

        if (fetchError) throw fetchError

        setItems(data || [])
        setError(null)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred')
      } finally {
        setLoading(false)
      }
    }

    fetchItems()
  }, [options.filters, options.sort, options.limit])

  return { items, loading, error }
}
