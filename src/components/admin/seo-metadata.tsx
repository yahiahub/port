"use client"

import { Input, Label, Textarea } from "@/components/ui"

interface SEOMetadataProps {
  title: string
  description: string
  onTitleChange: (value: string) => void
  onDescriptionChange: (value: string) => void
  slug?: string
  onSlugChange?: (value: string) => void
}

export function SEOMetadata({ title, description, onTitleChange, onDescriptionChange, slug, onSlugChange }: SEOMetadataProps) {
  return (
    <div className="space-y-4 rounded-lg border border-border p-4">
      <div>
        <h4 className="font-heading font-semibold text-sm mb-3">SEO Metadata</h4>
      </div>
      {onSlugChange !== undefined && (
        <div className="space-y-2">
          <Label htmlFor="seo-slug">URL Slug</Label>
          <Input id="seo-slug" value={slug || ""} onChange={(e) => onSlugChange(e.target.value)} placeholder="my-article-slug" />
        </div>
      )}
      <div className="space-y-2">
        <Label htmlFor="seo-title">SEO Title</Label>
        <Input id="seo-title" value={title} onChange={(e) => onTitleChange(e.target.value)} placeholder="Custom SEO title (optional)" />
        <p className="text-xs text-muted-foreground">{title.length} / 60 characters recommended</p>
      </div>
      <div className="space-y-2">
        <Label htmlFor="seo-desc">Meta Description</Label>
        <Textarea id="seo-desc" value={description} onChange={(e) => onDescriptionChange(e.target.value)} rows={3} placeholder="Brief description for search results" />
        <p className="text-xs text-muted-foreground">{description.length} / 160 characters recommended</p>
      </div>
    </div>
  )
}
