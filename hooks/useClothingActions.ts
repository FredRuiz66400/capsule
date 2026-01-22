"use client"

import { useState, useCallback } from 'react'
import { createClient } from '@/lib/supabase/client'
import type { ClothingItem, ClothingItemFormData } from '@/types'

export function useClothingActions() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const supabase = createClient()

  const createItem = useCallback(async (item: ClothingItemFormData): Promise<ClothingItem | null> => {
    try {
      setLoading(true)
      setError(null)

      const { data: { user } } = await supabase.auth.getUser()
      if (!user) throw new Error('User not authenticated')

      const { data, error: createError } = await supabase
        .from('clothing_items')
        .insert({
          ...item,
          user_id: user.id,
          wear_count: 0,
        })
        .select()
        .single()

      if (createError) throw createError

      return data
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create item')
      return null
    } finally {
      setLoading(false)
    }
  }, [])

  const updateItem = useCallback(async (id: string, updates: Partial<ClothingItemFormData>): Promise<boolean> => {
    try {
      setLoading(true)
      setError(null)

      const { error: updateError } = await supabase
        .from('clothing_items')
        .update(updates)
        .eq('id', id)

      if (updateError) throw updateError

      return true
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update item')
      return false
    } finally {
      setLoading(false)
    }
  }, [])

  const deleteItem = useCallback(async (id: string): Promise<boolean> => {
    try {
      setLoading(true)
      setError(null)

      const { error: deleteError } = await supabase
        .from('clothing_items')
        .delete()
        .eq('id', id)

      if (deleteError) throw deleteError

      return true
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete item')
      return false
    } finally {
      setLoading(false)
    }
  }, [])

  const incrementWearCount = useCallback(async (id: string): Promise<boolean> => {
    try {
      setLoading(true)
      setError(null)

      const { error: updateError } = await supabase.rpc('increment_wear_count', {
        item_id: id,
      })

      if (updateError) throw updateError

      return true
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to increment wear count')
      return false
    } finally {
      setLoading(false)
    }
  }, [])

  const toggleFavorite = useCallback(async (id: string, favorite: boolean): Promise<boolean> => {
    return updateItem(id, { favorite })
  }, [updateItem])

  return {
    createItem,
    updateItem,
    deleteItem,
    incrementWearCount,
    toggleFavorite,
    loading,
    error,
  }
}
