"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui"
import { createClient } from "@/lib/supabase/client"
import { BarChart3, Eye, MousePointerClick, Globe } from "lucide-react"

export default function AnalyticsPage() {
  const [stats, setStats] = useState({ totalViews: 0, totalProjects: 0, totalPosts: 0, totalMessages: 0 })

  useEffect(() => {
    async function fetch() {
      const supabase = createClient()
      const { count: views } = await supabase.from("page_views").select("*", { count: "exact", head: true })
      const { count: projects } = await supabase.from("projects").select("*", { count: "exact", head: true }).eq("published", true)
      const { count: posts } = await supabase.from("blog_posts").select("*", { count: "exact", head: true }).eq("published", true)
      const { count: messages } = await supabase.from("messages").select("*", { count: "exact", head: true })
      setStats({ totalViews: views || 0, totalProjects: projects || 0, totalPosts: posts || 0, totalMessages: messages || 0 })
    }
    fetch()
  }, [])

  const cards = [
    { label: "Total Page Views", value: stats.totalViews, icon: Eye, color: "text-primary" },
    { label: "Published Projects", value: stats.totalProjects, icon: BarChart3, color: "text-accent" },
    { label: "Published Posts", value: stats.totalPosts, icon: MousePointerClick, color: "text-secondary" },
    { label: "Messages Received", value: stats.totalMessages, icon: Globe, color: "text-green-500" },
  ]

  return (
    <div className="p-6 space-y-6">
      <div><h1 className="font-heading text-2xl font-bold">Analytics</h1><p className="text-sm text-muted-foreground">Site performance and engagement</p></div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => {
          const Icon = card.icon
          return (
            <Card key={card.label}>
              <CardContent className="p-6">
                <Icon className={`h-5 w-5 ${card.color}`} />
                <p className="mt-4 font-heading text-3xl font-extrabold">{card.value}</p>
                <p className="text-sm text-muted-foreground">{card.label}</p>
              </CardContent>
            </Card>
          )
        })}
      </div>
      <Card>
        <CardHeader><CardTitle className="text-lg">Analytics Overview</CardTitle></CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Detailed analytics require Vercel Analytics or a third-party service integration.
            Page view tracking is available via the <code className="text-primary">page_views</code> table.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
