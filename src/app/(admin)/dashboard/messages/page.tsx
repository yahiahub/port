"use client"

import { useEffect, useState } from "react"
import { Badge } from "@/components/ui"
import { DataTable } from "@/components/admin/data-table"
import { createClient } from "@/lib/supabase/client"
import type { Message } from "@/types"

export default function MessagesPage() {
  const [messages, setMessages] = useState<Message[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetch() {
      const supabase = createClient()
      const { data } = await supabase.from("messages").select("*").order("created_at", { ascending: false })
      if (data) setMessages(data)
      setLoading(false)
    }
    fetch()
  }, [])

  const handleMarkRead = async (msg: Message) => {
    const supabase = createClient()
    await supabase.from("messages").update({ read: !msg.read }).eq("id", msg.id)
    setMessages((prev) => prev.map((m) => m.id === msg.id ? { ...m, read: !m.read } : m))
  }

  const columns: { key: string; label: string; sortable?: boolean; render?: (item: any) => React.ReactNode }[] = [
    { key: "name", label: "Name", sortable: true, render: (m) => <span className={m.read ? "" : "font-semibold"}>{m.name}</span> },
    { key: "email", label: "Email" },
    { key: "service", label: "Service", render: (m) => m.service || <span className="text-muted-foreground">-</span> },
    { key: "message", label: "Message", render: (m) => <span className="truncate max-w-[200px] inline-block">{m.message}</span> },
    { key: "read", label: "Status", render: (m) => m.read ? <Badge variant="secondary">Read</Badge> : <Badge>New</Badge> },
    { key: "created_at", label: "Date", sortable: true, render: (m) => new Date(m.created_at).toLocaleDateString() },
  ]

  if (loading) return <div className="p-6"><p className="text-muted-foreground">Loading...</p></div>

  return (
    <div className="p-6 space-y-6">
      <div><h1 className="font-heading text-2xl font-bold">Messages</h1><p className="text-sm text-muted-foreground">Inbox ({messages.filter((m) => !m.read).length} unread)</p></div>
      <DataTable columns={columns} data={messages} searchable={true} onEdit={(m) => handleMarkRead(m as Message)} />
    </div>
  )
}
