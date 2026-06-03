"use client"

import { useState, useEffect } from "react"
import { Loader2, Trash2, ImageIcon } from "lucide-react"
import { Button } from "@/components/ui"
import { createClient } from "@/lib/supabase/client"
import type { MediaItem } from "@/types"

interface MediaLibraryProps {
  onSelect?: (url: string) => void
}

export function MediaLibrary({ onSelect }: MediaLibraryProps) {
  const [items, setItems] = useState<MediaItem[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchMedia() {
      const supabase = createClient()
      const { data } = await supabase.from("media").select("*").order("created_at", { ascending: false })
      if (data) setItems(data)
      setLoading(false)
    }
    fetchMedia()
  }, [])

  const handleDelete = async (id: string) => {
    const supabase = createClient()
    const { error } = await supabase.from("media").delete().eq("id", id)
    if (!error) setItems((prev) => prev.filter((item) => item.id !== id))
  }

  if (loading) return <div className="flex justify-center py-12"><Loader2 className="h-6 w-6 animate-spin" /></div>

  if (!items.length) {
    return <div className="flex flex-col items-center py-12 text-muted-foreground"><ImageIcon className="h-8 w-8 mb-2" /><p className="text-sm">No media uploaded yet</p></div>
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
      {items.map((item) => (
        <div key={item.id} className="group relative aspect-square rounded-lg overflow-hidden bg-surface border border-border">
          {item.type.startsWith("image/") ? (
            <img src={item.url} alt={item.name} className="h-full w-full object-cover cursor-pointer" onClick={() => onSelect?.(item.url)} />
          ) : (
            <div className="flex h-full items-center justify-center text-muted-foreground text-xs p-2 text-center break-all">{item.name}</div>
          )}
          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
            {onSelect && (
              <Button size="sm" variant="secondary" onClick={() => onSelect(item.url)}>Select</Button>
            )}
            <Button size="sm" variant="destructive" onClick={() => handleDelete(item.id)}>
              <Trash2 className="h-3 w-3" />
            </Button>
          </div>
        </div>
      ))}
    </div>
  )
}
