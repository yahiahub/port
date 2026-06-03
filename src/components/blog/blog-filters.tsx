"use client"

import { cn } from "@/lib/utils"

interface BlogFiltersProps {
  categories: { id: string; name: string; slug: string }[]
  activeCategory: string | null
  onCategoryChange: (slug: string | null) => void
}

export function BlogFilters({ categories, activeCategory, onCategoryChange }: BlogFiltersProps) {
  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => onCategoryChange(null)}
        className={cn(
          "rounded-full px-4 py-2 text-sm font-medium transition-all border",
          activeCategory === null
            ? "bg-primary text-white border-primary"
            : "border-border text-muted-foreground hover:text-foreground hover:border-primary/30"
        )}
      >
        All
      </button>
      {categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() => onCategoryChange(cat.slug)}
          className={cn(
            "rounded-full px-4 py-2 text-sm font-medium transition-all border",
            activeCategory === cat.slug
              ? "bg-primary text-white border-primary"
              : "border-border text-muted-foreground hover:text-foreground hover:border-primary/30"
          )}
        >
          {cat.name}
        </button>
      ))}
    </div>
  )
}
