"use client"

import { useState, useCallback } from "react"
import { Upload, X, Loader2, ImageIcon } from "lucide-react"
import { Button } from "@/components/ui"
import { cn } from "@/lib/utils"

interface ImageUploaderProps {
  value: string | null
  onChange: (url: string | null) => void
  className?: string
}

export function ImageUploader({ value, onChange, className }: ImageUploaderProps) {
  const [dragging, setDragging] = useState(false)
  const [uploading, setUploading] = useState(false)

  const handleUpload = useCallback(async (file: File) => {
    setUploading(true)
    try {
      const formData = new FormData()
      formData.append("file", file)
      formData.append("folder", "uploads")

      const res = await fetch("/api/media", { method: "POST", body: formData })
      const result = await res.json()

      if (result.data?.url) onChange(result.data.url)
    } catch {} finally {
      setUploading(false)
    }
  }, [onChange])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setDragging(false)
    const file = e.dataTransfer.files[0]
    if (file?.type.startsWith("image/")) handleUpload(file)
  }, [handleUpload])

  return (
    <div className={className}>
      {value ? (
        <div className="relative group">
          <img src={value} alt="Uploaded" className="rounded-lg object-cover w-full aspect-video" />
          <button
            onClick={() => onChange(null)}
            className="absolute top-2 right-2 flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-white opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ) : (
        <div
          onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          className={cn(
            "flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed p-8 transition-colors",
            dragging ? "border-primary bg-primary/5" : "border-border hover:border-primary/30"
          )}
        >
          {uploading ? (
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          ) : (
            <>
              <ImageIcon className="h-8 w-8 text-muted-foreground mb-2" />
              <p className="text-sm text-muted-foreground mb-1">Drop an image here or click to upload</p>
              <Button
                variant="outline"
                size="sm"
                type="button"
                onClick={() => {
                  const input = document.createElement("input")
                  input.type = "file"
                  input.accept = "image/*"
                  input.onchange = (e) => {
                    const file = (e.target as HTMLInputElement).files?.[0]
                    if (file) handleUpload(file)
                  }
                  input.click()
                }}
              >
                <Upload className="mr-1 h-3 w-3" /> Choose File
              </Button>
            </>
          )}
        </div>
      )}
    </div>
  )
}
