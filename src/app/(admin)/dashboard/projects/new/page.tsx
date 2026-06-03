"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { ArrowLeft, Save, Loader2, CheckCircle2 } from "lucide-react"
import { Button, Input, Label, Textarea, Switch, Badge } from "@/components/ui"
import { ImageUploader } from "@/components/admin/image-uploader"
import { RichTextEditor } from "@/components/admin/rich-text-editor"
import { SEOMetadata } from "@/components/admin/seo-metadata"
import { createClient } from "@/lib/supabase/client"
import { slugify } from "@/lib/utils"
import Link from "next/link"

export default function NewProjectPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [form, setForm] = useState({
    title: "", slug: "", description: "", content: "", thumbnail: null as string | null,
    github_link: "", external_link: "", video_demo: "", technologies: [] as string[],
    challenges: "", results: "", featured: false, published: false, category_id: "",
  })
  const [techInput, setTechInput] = useState("")
  const [seoTitle, setSeoTitle] = useState("")
  const [seoDesc, setSeoDesc] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const supabase = createClient()
      const body = {
        title: form.title,
        slug: form.slug || slugify(form.title),
        description: form.description,
        content: form.content,
        thumbnail: form.thumbnail,
        technologies: form.technologies,
        challenges: form.challenges || null,
        results: form.results || null,
        featured: form.featured,
        published: form.published,
        category_id: form.category_id || null,
        github_link: form.github_link || null,
        external_link: form.external_link || null,
        video_demo: form.video_demo || null,
        published_at: form.published ? new Date().toISOString() : null,
      }
      const { error } = await supabase.from("projects").insert(body)
      if (error) throw error
      setSuccess(true)
      setTimeout(() => router.push("/dashboard/projects"), 1500)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return <div className="p-6 flex flex-col items-center justify-center py-24"><CheckCircle2 className="h-12 w-12 text-primary mb-4" /><h2 className="font-heading text-xl font-bold">Project Created!</h2><p className="text-muted-foreground">Redirecting...</p></div>
  }

  return (
    <div className="p-6 max-w-4xl">
      <Link href="/dashboard/projects" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-6 transition-colors">
        <ArrowLeft className="h-4 w-4" /> Back to Projects
      </Link>
      <h1 className="font-heading text-2xl font-bold mb-8">New Project</h1>
      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input id="title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value, slug: slugify(e.target.value) })} required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="slug">Slug</Label>
            <Input id="slug" value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="desc">Description</Label>
          <Textarea id="desc" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={3} required />
        </div>
        <div className="space-y-2">
          <Label>Content</Label>
          <RichTextEditor value={form.content} onChange={(v) => setForm({ ...form, content: v })} />
        </div>
        <div className="space-y-2">
          <Label>Thumbnail</Label>
          <ImageUploader value={form.thumbnail} onChange={(url) => setForm({ ...form, thumbnail: url })} />
        </div>
        <div className="grid gap-6 sm:grid-cols-3">
          <div className="space-y-2">
            <Label htmlFor="github">GitHub Link</Label>
            <Input id="github" value={form.github_link} onChange={(e) => setForm({ ...form, github_link: e.target.value })} placeholder="https://github.com/..." />
          </div>
          <div className="space-y-2">
            <Label htmlFor="demo">Live Demo</Label>
            <Input id="demo" value={form.external_link} onChange={(e) => setForm({ ...form, external_link: e.target.value })} placeholder="https://..." />
          </div>
          <div className="space-y-2">
            <Label htmlFor="video">Video Demo</Label>
            <Input id="video" value={form.video_demo} onChange={(e) => setForm({ ...form, video_demo: e.target.value })} placeholder="https://youtube.com/..." />
          </div>
        </div>
        <div className="space-y-2">
          <Label>Technologies</Label>
          <div className="flex gap-2">
            <Input value={techInput} onChange={(e) => setTechInput(e.target.value)} placeholder="Add technology..." onKeyDown={(e) => {
              if (e.key === "Enter") { e.preventDefault(); if (techInput.trim()) { setForm({ ...form, technologies: [...form.technologies, techInput.trim()] }); setTechInput("") } }
            }} />
            <Button type="button" variant="outline" onClick={() => { if (techInput.trim()) { setForm({ ...form, technologies: [...form.technologies, techInput.trim()] }); setTechInput("") } }}>Add</Button>
          </div>
          <div className="flex flex-wrap gap-2 mt-2">
            {form.technologies.map((tech, i) => (
              <Badge key={i} variant="secondary" className="cursor-pointer" onClick={() => setForm({ ...form, technologies: form.technologies.filter((_, j) => j !== i) })}>
                {tech} &times;
              </Badge>
            ))}
          </div>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="challenges">Challenges</Label>
            <Textarea id="challenges" value={form.challenges} onChange={(e) => setForm({ ...form, challenges: e.target.value })} rows={3} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="results">Results</Label>
            <Textarea id="results" value={form.results} onChange={(e) => setForm({ ...form, results: e.target.value })} rows={3} />
          </div>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <Switch id="featured" checked={form.featured} onCheckedChange={(v) => setForm({ ...form, featured: v })} />
            <Label htmlFor="featured">Featured</Label>
          </div>
          <div className="flex items-center gap-2">
            <Switch id="published" checked={form.published} onCheckedChange={(v) => setForm({ ...form, published: v })} />
            <Label htmlFor="published">Published</Label>
          </div>
        </div>
        <SEOMetadata title={seoTitle} description={seoDesc} onTitleChange={setSeoTitle} onDescriptionChange={setSeoDesc} slug={form.slug} onSlugChange={(v) => setForm({ ...form, slug: v })} />
        <div className="flex gap-3">
          <Button type="submit" disabled={loading}>{loading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Saving...</> : <><Save className="mr-2 h-4 w-4" /> Save Project</>}</Button>
          <Button type="button" variant="outline" onClick={() => router.push("/dashboard/projects")}>Cancel</Button>
        </div>
      </form>
    </div>
  )
}
