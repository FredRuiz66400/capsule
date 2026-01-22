import { cn } from '@/lib/utils'

interface EmptyStateProps {
  icon?: React.ReactNode
  title: string
  description?: string
  action?: {
    label: string
    onClick: () => void
  }
  className?: string
}

export default function EmptyState({
  icon,
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div className={cn("flex flex-col items-center justify-center py-12 px-6 text-center", className)}>
      {icon && (
        <div className="w-20 h-20 mb-4 text-gray-light flex items-center justify-center">
          {icon}
        </div>
      )}
      
      <h3 className="text-xl font-medium mb-2">{title}</h3>
      
      {description && (
        <p className="text-gray-dark max-w-sm mb-6">{description}</p>
      )}
      
      {action && (
        <button
          onClick={action.onClick}
          className="btn btn-primary"
        >
          {action.label}
        </button>
      )}
    </div>
  )
}

// Preset empty states
export function EmptyWardrobe({ onAddItem }: { onAddItem: () => void }) {
  return (
    <EmptyState
      icon={
        <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-full h-full">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      }
      title="Your wardrobe is empty"
      description="Start building your capsule wardrobe by scanning your first clothing item."
      action={{
        label: "Scan your first item",
        onClick: onAddItem,
      }}
    />
  )
}

export function NoResults({ onClearFilters }: { onClearFilters?: () => void }) {
  return (
    <EmptyState
      icon={
        <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-full h-full">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      }
      title="No items found"
      description="Try adjusting your filters or search query."
      action={onClearFilters ? {
        label: "Clear filters",
        onClick: onClearFilters,
      } : undefined}
    />
  )
}

export function EmptyOutfits({ onCreate }: { onCreate: () => void }) {
  return (
    <EmptyState
      icon={
        <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-full h-full">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
        </svg>
      }
      title="No outfits yet"
      description="Create your first outfit combination to get started."
      action={{
        label: "Create outfit",
        onClick: onCreate,
      }}
    />
  )
}
