import Image from 'next/image'
import type { ClothingItem } from '@/types'
import { cn } from '@/lib/utils'

interface ClothingCardProps {
  item: ClothingItem
  onClick?: () => void
  selected?: boolean
  showWearCount?: boolean
  className?: string
}

export default function ClothingCard({
  item,
  onClick,
  selected = false,
  showWearCount = false,
  className,
}: ClothingCardProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        "bg-white rounded-lg overflow-hidden shadow-sm transition-all cursor-pointer group",
        "hover:shadow-md hover:-translate-y-1",
        selected && "ring-2 ring-sage shadow-md",
        className
      )}
    >
      {/* Image */}
      <div className="aspect-square bg-beige relative overflow-hidden">
        {item.image_url ? (
          <Image
            src={item.thumbnail_url || item.image_url}
            alt={item.name || `${item.category} ${item.color}`}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-200"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-medium">
            <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        )}
        
        {/* Favorite badge */}
        {item.favorite && (
          <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm rounded-full p-1.5 shadow-sm">
            <svg className="w-4 h-4 text-red-500" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
            </svg>
          </div>
        )}

        {/* Wear count badge */}
        {showWearCount && item.wear_count > 0 && (
          <div className="absolute bottom-2 right-2 bg-black/70 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-full">
            {item.wear_count}x
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-3">
        <p className="text-sm font-medium truncate">
          {item.name || `${item.category} ${item.color}`}
        </p>
        <div className="flex items-center gap-2 mt-1">
          <span className="text-xs text-gray-dark capitalize">{item.category}</span>
          {item.brand && (
            <>
              <span className="text-gray-light">•</span>
              <span className="text-xs text-gray-dark">{item.brand}</span>
            </>
          )}
        </div>
        
        {/* Tags */}
        {item.tags.length > 0 && (
          <div className="flex gap-1 mt-2 flex-wrap">
            {item.tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="text-xs px-2 py-0.5 bg-beige text-gray-dark rounded-full"
              >
                {tag}
              </span>
            ))}
            {item.tags.length > 2 && (
              <span className="text-xs text-gray-medium">+{item.tags.length - 2}</span>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
