"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Plus } from "lucide-react"
import { Button, Badge } from "@/components/ui"
import { DataTable } from "@/components/admin/data-table"
import { createClient } from "@/lib/supabase/client"
import type { BlogPost } from "@/types"

export default function BlogListPage() {
  const router = useRouter()
  const [posts, setPosts] = useState<BlogPost[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchPosts() {
      const supabase = createClient()
      const { data } = await supabase.from("blog_posts").select("*, category:blog_categories(*)").order("created_at", { ascending: false })
      if (data) setPosts(data)
      setLoading(false)
    }
    fetchPosts()
  }, [])

  const handleDelete = async (post: BlogPost) => {
    if (!confirm("Delete this post?")) return
    const supabase = createClient()
    const { error } = await supabase.from("blog_posts").delete().eq("id", post.id)
    if (!error) setPosts((prev) => prev.filter((p) => p.id !== post.id))
  }

  const columns: { key: string; label: string; sortable?: boolean; render?: (item: any) => React.ReactNode }[] = [
    { key: "title", label: "Title", sortable: true, render: (p) => <span className="font-medium">{p.title}</span> },
    { key: "category", label: "Category", render: (p) => p.category?.name || <span className="text-muted-foreground">-</span> },
    { key: "status", label: "Status", render: (p) => p.published ? <Badge>Published</Badge> : p.draft ? <Badge variant="secondary">Draft</Badge> : <Badge variant="outline">Scheduled</Badge> },
    { key: "reading_time", label: "Read Time", render: (p) => `${p.reading_time} min` },
    { key: "view_count", label: "Views", render: (p) => p.view_count },
    { key: "created_at", label: "Created", sortable: true, render: (p) => new Date(p.created_at).toLocaleDateString() },
  ]

  if (loading) return <div className="p-6"><p className="text-muted-foreground">Loading...</p></div>

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div><h1 className="font-heading text-2xl font-bold">Blog Posts</h1><p className="text-sm text-muted-foreground">Manage your blog articles</p></div>
        <Button onClick={() => router.push("/dashboard/blog/new")}><Plus className="mr-2 h-4 w-4" /> New Post</Button>
      </div>
      <DataTable columns={columns} data={posts} onEdit={(p) => router.push(`/dashboard/blog/${(p as BlogPost).id}`)} onDelete={(p) => handleDelete(p as BlogPost)} />
    </div>
  )
}
