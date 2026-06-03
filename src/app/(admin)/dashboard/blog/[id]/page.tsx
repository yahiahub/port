"use client"

import { useEffect, useState } from "react"
import { useRouter, useParams } from "next/navigation"
import { ArrowLeft, Save, Loader2 } from "lucide-react"
import { Button, Input, Label, Textarea, Switch } from "@/components/ui"
import { ImageUploader } from "@/components/admin/image-uploader"
import { RichTextEditor } from "@/components/admin/rich-text-editor"
import { createClient } from "@/lib/supabase/client"
import { calculateReadingTime } from "@/lib/utils"
import Link from "next/link"
import type { BlogPost } from "@/types"

export default function EditBlogPostPage() {
  const router = useRouter()
  const params = useParams()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState({
    title: "", slug: "", excerpt: "", content: "", featured_image: null as string | null,
    published: false, draft: true, scheduled: false, scheduled_at: "",
  })

  useEffect(() => {
    async function fetchPost() {
      const supabase = createClient()
      const { data } = await supabase.from("blog_posts").select("*").eq("id", params.id).single()
      if (data) {
        setForm({
          title: data.title, slug: data.slug, excerpt: data.excerpt || "",
          content: data.content || "", featured_image: data.featured_image,
          published: data.published, draft: data.draft, scheduled: data.scheduled,
          scheduled_at: data.scheduled_at || "",
        })
      }
      setLoading(false)
    }
    fetchPost()
  }, [params.id])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    const supabase = createClient()
    const body = {
      ...form,
      scheduled_at: form.scheduled ? form.scheduled_at : null,
      reading_time: calculateReadingTime(form.content),
      published_at: form.published ? new Date().toISOString() : null,
    }
    const { error } = await supabase.from("blog_posts").update(body).eq("id", params.id)
    if (!error) router.push("/dashboard/blog")
    setSaving(false)
  }

  if (loading) return <div className="p-6"><p className="text-muted-foreground">Loading...</p></div>

  return (
    <div className="p-6 max-w-4xl">
      <Link href="/dashboard/blog" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-6 transition-colors"><ArrowLeft className="h-4 w-4" /> Back to Blog</Link>
      <h1 className="font-heading text-2xl font-bold mb-8">Edit Post</h1>
      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="space-y-2"><Label>Title</Label><Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required /></div>
          <div className="space-y-2"><Label>Slug</Label><Input value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} /></div>
        </div>
        <div className="space-y-2"><Label>Excerpt</Label><Textarea value={form.excerpt} onChange={(e) => setForm({ ...form, excerpt: e.target.value })} rows={2} /></div>
        <div className="space-y-2"><Label>Content</Label><RichTextEditor value={form.content} onChange={(v) => setForm({ ...form, content: v })} /></div>
        <div className="space-y-2"><Label>Featured Image</Label><ImageUploader value={form.featured_image} onChange={(url) => setForm({ ...form, featured_image: url })} /></div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2"><Switch checked={form.published} onCheckedChange={(v) => setForm({ ...form, published: v, draft: !v })} /><Label>Published</Label></div>
          <div className="flex items-center gap-2"><Switch checked={form.scheduled} onCheckedChange={(v) => setForm({ ...form, scheduled: v })} /><Label>Schedule</Label></div>
        </div>
        {form.scheduled && <div className="space-y-2"><Label>Schedule Date</Label><Input type="datetime-local" value={form.scheduled_at} onChange={(e) => setForm({ ...form, scheduled_at: e.target.value })} /></div>}
        <div className="flex gap-3">
          <Button type="submit" disabled={saving}>{saving ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Saving...</> : <><Save className="mr-2 h-4 w-4" /> Update Post</>}</Button>
          <Button type="button" variant="outline" onClick={() => router.push("/dashboard/blog")}>Cancel</Button>
        </div>
      </form>
    </div>
  )
}
