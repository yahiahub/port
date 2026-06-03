"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { ArrowLeft, Save, Loader2, CheckCircle2 } from "lucide-react"
import { Button, Input, Label, Textarea, Switch } from "@/components/ui"
import { ImageUploader } from "@/components/admin/image-uploader"
import { RichTextEditor } from "@/components/admin/rich-text-editor"
import { SEOMetadata } from "@/components/admin/seo-metadata"
import { createClient } from "@/lib/supabase/client"
import { slugify, calculateReadingTime } from "@/lib/utils"
import Link from "next/link"

export default function NewBlogPostPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [form, setForm] = useState({
    title: "", slug: "", excerpt: "", content: "", featured_image: null as string | null,
    published: false, draft: true, scheduled: false, scheduled_at: "",
  })
  const [seoTitle, setSeoTitle] = useState("")
  const [seoDesc, setSeoDesc] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      const body = {
        title: form.title,
        slug: form.slug || slugify(form.title),
        excerpt: form.excerpt,
        content: form.content,
        featured_image: form.featured_image,
        author_id: user?.id,
        published: form.published,
        draft: form.draft,
        scheduled: form.scheduled,
        scheduled_at: form.scheduled ? form.scheduled_at : null,
        reading_time: calculateReadingTime(form.content),
        published_at: form.published ? new Date().toISOString() : null,
      }
      const { error } = await supabase.from("blog_posts").insert(body)
      if (error) throw error
      setSuccess(true)
      setTimeout(() => router.push("/dashboard/blog"), 1500)
    } catch (err) { console.error(err) } finally { setLoading(false) }
  }

  if (success) return <div className="p-6 flex flex-col items-center justify-center py-24"><CheckCircle2 className="h-12 w-12 text-primary mb-4" /><h2 className="font-heading text-xl font-bold">Post Created!</h2><p className="text-muted-foreground">Redirecting...</p></div>

  return (
    <div className="p-6 max-w-4xl">
      <Link href="/dashboard/blog" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-6 transition-colors"><ArrowLeft className="h-4 w-4" /> Back to Blog</Link>
      <h1 className="font-heading text-2xl font-bold mb-8">New Blog Post</h1>
      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="space-y-2"><Label>Title</Label><Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value, slug: slugify(e.target.value) })} required /></div>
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
        <SEOMetadata title={seoTitle} description={seoDesc} onTitleChange={setSeoTitle} onDescriptionChange={setSeoDesc} slug={form.slug} onSlugChange={(v) => setForm({ ...form, slug: v })} />
        <div className="flex gap-3">
          <Button type="submit" disabled={loading}>{loading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Saving...</> : <><Save className="mr-2 h-4 w-4" /> Save Post</>}</Button>
          <Button type="button" variant="outline" onClick={() => router.push("/dashboard/blog")}>Cancel</Button>
        </div>
      </form>
    </div>
  )
}
