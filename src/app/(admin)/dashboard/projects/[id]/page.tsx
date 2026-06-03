"use client"

import { useEffect, useState } from "react"
import { useRouter, useParams } from "next/navigation"
import { ArrowLeft, Save, Loader2 } from "lucide-react"
import { Button, Input, Label, Textarea, Switch, Badge } from "@/components/ui"
import { ImageUploader } from "@/components/admin/image-uploader"
import { RichTextEditor } from "@/components/admin/rich-text-editor"
import { createClient } from "@/lib/supabase/client"
import { slugify } from "@/lib/utils"
import Link from "next/link"
import type { Project } from "@/types"

export default function EditProjectPage() {
  const router = useRouter()
  const params = useParams()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState({
    title: "", slug: "", description: "", content: "", thumbnail: null as string | null,
    github_link: "", external_link: "", video_demo: "", technologies: [] as string[],
    challenges: "", results: "", featured: false, published: false,
  })
  const [techInput, setTechInput] = useState("")

  useEffect(() => {
    async function fetchProject() {
      const supabase = createClient()
      const { data } = await supabase.from("projects").select("*").eq("id", params.id).single()
      if (data) {
        setForm({
          title: data.title, slug: data.slug, description: data.description, content: data.content || "",
          thumbnail: data.thumbnail, github_link: data.github_link || "", external_link: data.external_link || "",
          video_demo: data.video_demo || "", technologies: data.technologies || [],
          challenges: data.challenges || "", results: data.results || "", featured: data.featured,
          published: data.published,
        })
      }
      setLoading(false)
    }
    fetchProject()
  }, [params.id])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    const supabase = createClient()
    const body = {
      ...form,
      github_link: form.github_link || null,
      external_link: form.external_link || null,
      video_demo: form.video_demo || null,
      challenges: form.challenges || null,
      results: form.results || null,
      published_at: form.published ? new Date().toISOString() : null,
    }
    const { error } = await supabase.from("projects").update(body).eq("id", params.id)
    if (!error) router.push("/dashboard/projects")
    setSaving(false)
  }

  if (loading) return <div className="p-6"><p className="text-muted-foreground">Loading...</p></div>

  return (
    <div className="p-6 max-w-4xl">
      <Link href="/dashboard/projects" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-6 transition-colors">
        <ArrowLeft className="h-4 w-4" /> Back to Projects
      </Link>
      <h1 className="font-heading text-2xl font-bold mb-8">Edit Project</h1>
      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="space-y-2"><Label>Title</Label><Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required /></div>
          <div className="space-y-2"><Label>Slug</Label><Input value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} /></div>
        </div>
        <div className="space-y-2"><Label>Description</Label><Textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={3} required /></div>
        <div className="space-y-2"><Label>Content</Label><RichTextEditor value={form.content} onChange={(v) => setForm({ ...form, content: v })} /></div>
        <div className="space-y-2"><Label>Thumbnail</Label><ImageUploader value={form.thumbnail} onChange={(url) => setForm({ ...form, thumbnail: url })} /></div>
        <div className="grid gap-6 sm:grid-cols-3">
          <div className="space-y-2"><Label>GitHub Link</Label><Input value={form.github_link} onChange={(e) => setForm({ ...form, github_link: e.target.value })} /></div>
          <div className="space-y-2"><Label>Live Demo</Label><Input value={form.external_link} onChange={(e) => setForm({ ...form, external_link: e.target.value })} /></div>
          <div className="space-y-2"><Label>Video Demo</Label><Input value={form.video_demo} onChange={(e) => setForm({ ...form, video_demo: e.target.value })} /></div>
        </div>
        <div className="space-y-2">
          <Label>Technologies</Label>
          <div className="flex gap-2">
            <Input value={techInput} onChange={(e) => setTechInput(e.target.value)} placeholder="Add technology..." onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); if (techInput.trim()) { setForm({ ...form, technologies: [...form.technologies, techInput.trim()] }); setTechInput("") } } }} />
            <Button type="button" variant="outline" onClick={() => { if (techInput.trim()) { setForm({ ...form, technologies: [...form.technologies, techInput.trim()] }); setTechInput("") } }}>Add</Button>
          </div>
          <div className="flex flex-wrap gap-2 mt-2">{form.technologies.map((tech, i) => (<Badge key={i} variant="secondary" className="cursor-pointer" onClick={() => setForm({ ...form, technologies: form.technologies.filter((_, j) => j !== i) })}>{tech} &times;</Badge>))}</div>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="space-y-2"><Label>Challenges</Label><Textarea value={form.challenges} onChange={(e) => setForm({ ...form, challenges: e.target.value })} rows={3} /></div>
          <div className="space-y-2"><Label>Results</Label><Textarea value={form.results} onChange={(e) => setForm({ ...form, results: e.target.value })} rows={3} /></div>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2"><Switch checked={form.featured} onCheckedChange={(v) => setForm({ ...form, featured: v })} /><Label>Featured</Label></div>
          <div className="flex items-center gap-2"><Switch checked={form.published} onCheckedChange={(v) => setForm({ ...form, published: v })} /><Label>Published</Label></div>
        </div>
        <div className="flex gap-3">
          <Button type="submit" disabled={saving}>{saving ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Saving...</> : <><Save className="mr-2 h-4 w-4" /> Update Project</>}</Button>
          <Button type="button" variant="outline" onClick={() => router.push("/dashboard/projects")}>Cancel</Button>
        </div>
      </form>
    </div>
  )
}
