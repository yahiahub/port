"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface ProjectFilterProps {
  categories: { id: string; name: string; slug: string }[]
  activeCategory: string | null
  onCategoryChange: (slug: string | null) => void
}

export function ProjectFilter({ categories, activeCategory, onCategoryChange }: ProjectFilterProps) {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      <button
        onClick={() => onCategoryChange(null)}
        className={cn(
          "relative rounded-full px-4 py-2 text-sm font-medium transition-all duration-200",
          activeCategory === null
            ? "text-white"
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        {activeCategory === null && (
          <motion.div
            layoutId="filter-pill"
            className="absolute inset-0 rounded-full bg-primary"
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          />
        )}
        <span className="relative z-10">All</span>
      </button>
      {categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() => onCategoryChange(cat.slug)}
          className={cn(
            "relative rounded-full px-4 py-2 text-sm font-medium transition-all duration-200",
            activeCategory === cat.slug
              ? "text-white"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          {activeCategory === cat.slug && (
            <motion.div
              layoutId="filter-pill"
              className="absolute inset-0 rounded-full bg-primary"
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            />
          )}
          <span className="relative z-10">{cat.name}</span>
        </button>
      ))}
    </div>
  )
}
