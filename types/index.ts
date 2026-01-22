import { Database } from './database.types'

// Supabase types (will be generated later with `supabase gen types`)
export type { Database }

// ============================================
// CLOTHING TYPES
// ============================================

export type ClothingCategory = 
  | 'tops' 
  | 'bottoms' 
  | 'dresses' 
  | 'outerwear' 
  | 'shoes' 
  | 'accessories'

export type ClothingColor =
  | 'white'
  | 'black'
  | 'gray'
  | 'beige'
  | 'brown'
  | 'red'
  | 'pink'
  | 'orange'
  | 'yellow'
  | 'green'
  | 'blue'
  | 'purple'
  | 'multicolor'

export type ClothingStyle = 
  | 'casual'
  | 'formal'
  | 'sport'
  | 'elegant'
  | 'bohemian'
  | 'minimalist'
  | 'vintage'
  | 'streetwear'

export type ClothingMaterial =
  | 'cotton'
  | 'wool'
  | 'silk'
  | 'polyester'
  | 'linen'
  | 'denim'
  | 'leather'
  | 'synthetic'
  | 'mixed'

export type ClothingSeason = 
  | 'spring'
  | 'summer'
  | 'fall'
  | 'winter'
  | 'all-season'

export interface ClothingItem {
  id: string
  user_id: string
  name?: string
  category: ClothingCategory
  color: ClothingColor
  style: ClothingStyle
  material?: ClothingMaterial
  season: ClothingSeason[]
  brand?: string
  price?: number
  image_url: string
  thumbnail_url?: string
  wear_count: number
  last_worn?: Date | string
  favorite: boolean
  tags: string[]
  notes?: string
  created_at: Date | string
  updated_at: Date | string
}

// ============================================
// OUTFIT TYPES
// ============================================

export type OutfitOccasion = 
  | 'work'
  | 'casual'
  | 'sport'
  | 'formal'
  | 'party'
  | 'travel'
  | 'home'

export interface Outfit {
  id: string
  user_id: string
  name: string
  description?: string
  items: string[] // Array of ClothingItem IDs
  image_url?: string
  occasion: OutfitOccasion[]
  season: ClothingSeason[]
  favorite: boolean
  wear_count: number
  last_worn?: Date | string
  rating?: number // 1-5 stars
  created_at: Date | string
  updated_at: Date | string
}

export interface OutfitWithItems extends Outfit {
  clothing_items: ClothingItem[]
}

// ============================================
// ANALYTICS TYPES
// ============================================

export interface WearAnalytics {
  total_items: number
  total_wears: number
  most_worn_items: ClothingItem[]
  least_worn_items: ClothingItem[]
  wear_by_category: Record<ClothingCategory, number>
  wear_by_color: Record<ClothingColor, number>
  wear_by_season: Record<ClothingSeason, number>
  average_wears_per_item: number
  items_never_worn: number
  cost_per_wear: Record<string, number> // item_id -> cost per wear
}

export interface SustainabilityMetrics {
  wardrobe_value: number
  total_wears: number
  average_cost_per_wear: number
  co2_saved: number // Estimated CO2 saved by not buying new items
  water_saved: number // Liters of water saved
  items_repurposed: number
  sustainability_score: number // 0-100
}

export interface WearTrend {
  date: Date | string
  wear_count: number
  items: string[] // Item IDs worn that day
}

// ============================================
// USER TYPES
// ============================================

export interface UserProfile {
  id: string
  email: string
  full_name?: string
  avatar_url?: string
  style_preferences: ClothingStyle[]
  favorite_colors: ClothingColor[]
  wardrobe_goals?: string
  sustainability_focus: boolean
  created_at: Date | string
  updated_at: Date | string
}

export interface UserSettings {
  theme: 'light' | 'dark' | 'auto'
  language: 'en' | 'fr'
  notifications_enabled: boolean
  wear_reminders: boolean
  sustainability_tracking: boolean
}

// ============================================
// API TYPES
// ============================================

export interface ApiResponse<T> {
  data?: T
  error?: string
  message?: string
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  limit: number
  has_more: boolean
}

// ============================================
// FILTER & SORT TYPES
// ============================================

export interface ClothingFilters {
  category?: ClothingCategory[]
  color?: ClothingColor[]
  style?: ClothingStyle[]
  season?: ClothingSeason[]
  favorite?: boolean
  search?: string
}

export type ClothingSortBy = 
  | 'created_at'
  | 'name'
  | 'wear_count'
  | 'last_worn'
  | 'price'
  | 'color'
  | 'category'

export interface SortOptions {
  sort_by: ClothingSortBy
  order: 'asc' | 'desc'
}

// ============================================
// FORM TYPES
// ============================================

export interface ClothingItemFormData extends Omit<ClothingItem, 'id' | 'user_id' | 'created_at' | 'updated_at' | 'wear_count'> {
  id?: string
}

export interface OutfitFormData extends Omit<Outfit, 'id' | 'user_id' | 'created_at' | 'updated_at' | 'wear_count'> {
  id?: string
}
