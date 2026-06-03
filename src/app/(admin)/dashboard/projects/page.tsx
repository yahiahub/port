"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Plus } from "lucide-react"
import { Button, Badge } from "@/components/ui"
import { DataTable } from "@/components/admin/data-table"
import { createClient } from "@/lib/supabase/client"
import type { Project } from "@/types"

export default function ProjectsPage() {
  const router = useRouter()
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchProjects() {
      const supabase = createClient()
      const { data } = await supabase.from("projects").select("*, category:categories(*)").order("created_at", { ascending: false })
      if (data) setProjects(data)
      setLoading(false)
    }
    fetchProjects()
  }, [])

  const handleDelete = async (project: Project) => {
    if (!confirm("Delete this project?")) return
    const supabase = createClient()
    const { error } = await supabase.from("projects").delete().eq("id", project.id)
    if (!error) setProjects((prev) => prev.filter((p) => p.id !== project.id))
  }

  const columns: { key: string; label: string; sortable?: boolean; render?: (item: any) => React.ReactNode }[] = [
    { key: "title", label: "Title", sortable: true, render: (p) => <span className="font-medium">{p.title}</span> },
    { key: "category", label: "Category", render: (p) => p.category?.name || <span className="text-muted-foreground">-</span> },
    { key: "published", label: "Status", render: (p) => p.published ? <Badge>Published</Badge> : <Badge variant="secondary">Draft</Badge> },
    { key: "featured", label: "Featured", render: (p) => p.featured ? <Badge variant="outline">Featured</Badge> : "-" },
    { key: "created_at", label: "Created", sortable: true, render: (p) => new Date(p.created_at).toLocaleDateString() },
  ]

  if (loading) return <div className="p-6"><p className="text-muted-foreground">Loading...</p></div>

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold">Projects</h1>
          <p className="text-sm text-muted-foreground">Manage your portfolio projects</p>
        </div>
        <Button onClick={() => router.push("/dashboard/projects/new")}>
          <Plus className="mr-2 h-4 w-4" /> New Project
        </Button>
      </div>
      <DataTable columns={columns} data={projects} onEdit={(p) => router.push(`/dashboard/projects/${(p as Project).id}`)} onDelete={(p) => handleDelete(p as Project)} />
    </div>
  )
}
