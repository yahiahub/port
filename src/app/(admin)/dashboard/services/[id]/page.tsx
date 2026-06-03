"use client"

import { useEffect, useState } from "react"
import { useRouter, useParams } from "next/navigation"
import { ArrowLeft, Save, Loader2 } from "lucide-react"
import { Button, Input, Label, Textarea, Switch } from "@/components/ui"
import { createClient } from "@/lib/supabase/client"
import { slugify } from "@/lib/utils"
import Link from "next/link"

export default function EditServicePage() {
  const router = useRouter()
  const params = useParams()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState({ title: "", slug: "", description: "", content: "", icon_name: "Briefcase", order_index: 0, published: false })

  useEffect(() => {
    async function fetch() {
      const supabase = createClient()
      const { data } = await supabase.from("services").select("*").eq("id", params.id).single()
      if (data) setForm({ title: data.title, slug: data.slug, description: data.description, content: data.content || "", icon_name: data.icon_name, order_index: data.order_index, published: data.published })
      setLoading(false)
    }
    fetch()
  }, [params.id])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    const supabase = createClient()
    await supabase.from("services").update(form).eq("id", params.id)
    router.push("/dashboard/services")
    setSaving(false)
  }

  if (loading) return <div className="p-6"><p className="text-muted-foreground">Loading...</p></div>

  return (
    <div className="p-6 max-w-3xl">
      <Link href="/dashboard/services" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-6 transition-colors"><ArrowLeft className="h-4 w-4" /> Back</Link>
      <h1 className="font-heading text-2xl font-bold mb-8">Edit Service</h1>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="space-y-2"><Label>Title</Label><Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required /></div>
          <div className="space-y-2"><Label>Slug</Label><Input value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} /></div>
        </div>
        <div className="space-y-2"><Label>Description</Label><Textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={3} required /></div>
        <div className="space-y-2"><Label>Content</Label><Textarea value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} rows={5} /></div>
        <div className="grid gap-6 sm:grid-cols-3">
          <div className="space-y-2"><Label>Icon Name</Label><Input value={form.icon_name} onChange={(e) => setForm({ ...form, icon_name: e.target.value })} /></div>
          <div className="space-y-2"><Label>Order Index</Label><Input type="number" value={form.order_index} onChange={(e) => setForm({ ...form, order_index: parseInt(e.target.value) || 0 })} /></div>
          <div className="space-y-2 flex items-end pb-2"><div className="flex items-center gap-2"><Switch checked={form.published} onCheckedChange={(v) => setForm({ ...form, published: v })} /><Label>Published</Label></div></div>
        </div>
        <div className="flex gap-3">
          <Button type="submit" disabled={saving}>{saving ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Saving...</> : <><Save className="mr-2 h-4 w-4" /> Update Service</>}</Button>
          <Button type="button" variant="outline" onClick={() => router.push("/dashboard/services")}>Cancel</Button>
        </div>
      </form>
    </div>
  )
}
