"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Badge } from "@/components/ui"
import { DataTable } from "@/components/admin/data-table"
import { createClient } from "@/lib/supabase/client"
import type { Service } from "@/types"

export default function ServicesPage() {
  const router = useRouter()
  const [services, setServices] = useState<Service[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetch() {
      const supabase = createClient()
      const { data } = await supabase.from("services").select("*").order("order_index", { ascending: true })
      if (data) setServices(data)
      setLoading(false)
    }
    fetch()
  }, [])

  const handleDelete = async (service: Service) => {
    if (!confirm("Delete this service?")) return
    const supabase = createClient()
    const { error } = await supabase.from("services").delete().eq("id", service.id)
    if (!error) setServices((prev) => prev.filter((s) => s.id !== service.id))
  }

  const columns: { key: string; label: string; sortable?: boolean; render?: (item: any) => React.ReactNode }[] = [
    { key: "title", label: "Title", sortable: true, render: (s) => <span className="font-medium">{s.title}</span> },
    { key: "published", label: "Status", render: (s) => s.published ? <Badge>Published</Badge> : <Badge variant="secondary">Draft</Badge> },
    { key: "order_index", label: "Order", sortable: true },
    { key: "created_at", label: "Created", render: (s) => new Date(s.created_at).toLocaleDateString() },
  ]

  if (loading) return <div className="p-6"><p className="text-muted-foreground">Loading...</p></div>

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div><h1 className="font-heading text-2xl font-bold">Services</h1><p className="text-sm text-muted-foreground">Manage your services</p></div>
      </div>
      <DataTable columns={columns} data={services} onEdit={(s) => router.push(`/dashboard/services/${(s as Service).id}`)} onDelete={(s) => handleDelete(s as Service)} />
    </div>
  )
}
