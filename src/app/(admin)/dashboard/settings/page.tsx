"use client"

import { useState, useEffect } from "react"
import { Save, Loader2 } from "lucide-react"
import { Button, Input, Label, Textarea, Card, CardContent, CardHeader, CardTitle } from "@/components/ui"
import { createClient } from "@/lib/supabase/client"

export default function SettingsPage() {
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState({
    site_name: "Mohammed Yahia",
    site_description: "",
    site_url: "",
    email: "hello@mohammedyahia.com",
    github: "", linkedin: "", twitter: "", youtube: "",
  })

  useEffect(() => {
    async function fetch() {
      const supabase = createClient()
      const { data } = await supabase.from("site_settings").select("*")
      if (data) {
        data.forEach((setting: { key: string; value: Record<string, unknown> }) => {
          if (setting.key === "site_info" && typeof setting.value === "object") {
            setForm((prev) => ({ ...prev, ...setting.value }))
          }
        })
      }
      setLoading(false)
    }
    fetch()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    const supabase = createClient()
    await supabase.from("site_settings").upsert({ key: "site_info", value: form }, { onConflict: "key" })
    setSaving(false)
  }

  if (loading) return <div className="p-6"><p className="text-muted-foreground">Loading...</p></div>

  return (
    <div className="p-6 max-w-3xl space-y-8">
      <div><h1 className="font-heading text-2xl font-bold">Settings</h1><p className="text-sm text-muted-foreground">Manage your site configuration</p></div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <Card>
          <CardHeader><CardTitle className="text-lg">Site Information</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2"><Label>Site Name</Label><Input value={form.site_name} onChange={(e) => setForm({ ...form, site_name: e.target.value })} /></div>
            <div className="space-y-2"><Label>Description</Label><Textarea value={form.site_description} onChange={(e) => setForm({ ...form, site_description: e.target.value })} rows={3} /></div>
            <div className="space-y-2"><Label>Site URL</Label><Input value={form.site_url} onChange={(e) => setForm({ ...form, site_url: e.target.value })} /></div>
            <div className="space-y-2"><Label>Contact Email</Label><Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-lg">Social Links</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            {[
              { key: "github", label: "GitHub URL" },
              { key: "linkedin", label: "LinkedIn URL" },
              { key: "twitter", label: "Twitter URL" },
              { key: "youtube", label: "YouTube URL" },
            ].map((social) => (
              <div key={social.key} className="space-y-2">
                <Label>{social.label}</Label>
                <Input
                  value={form[social.key as keyof typeof form] as string}
                  onChange={(e) => setForm({ ...form, [social.key]: e.target.value })}
                  placeholder={`https://${social.key}.com/...`}
                />
              </div>
            ))}
          </CardContent>
        </Card>

        <Button type="submit" disabled={saving}>
          {saving ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Saving...</> : <><Save className="mr-2 h-4 w-4" /> Save Settings</>}
        </Button>
      </form>
    </div>
  )
}
