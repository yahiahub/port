"use client"

import { MediaLibrary } from "@/components/admin/media-library"
import { useRouter } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function MediaPage() {
  const router = useRouter()
  return (
    <div className="p-6 space-y-6">
      <div><h1 className="font-heading text-2xl font-bold">Media Library</h1><p className="text-sm text-muted-foreground">Manage your uploaded images and files</p></div>
      <MediaLibrary />
    </div>
  )
}
