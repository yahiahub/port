"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import {
  FolderKanban,
  FileText,
  MessageSquare,
  Eye,
  ArrowUpRight,
  Plus,
  Mail,
  Clock,
} from "lucide-react"
import Link from "next/link"
import { Button, Card, CardContent, CardHeader, CardTitle } from "@/components/ui"
import { createClient } from "@/lib/supabase/client"

export default function DashboardPage() {
  const [stats, setStats] = useState({
    projects: 0,
    posts: 0,
    messages: 0,
    unreadMessages: 0,
  })

  useEffect(() => {
    async function fetchStats() {
      const supabase = createClient()

      const { count: projects } = await supabase
        .from("projects")
        .select("*", { count: "exact", head: true })

      const { count: posts } = await supabase
        .from("blog_posts")
        .select("*", { count: "exact", head: true })

      const { count: messages } = await supabase
        .from("messages")
        .select("*", { count: "exact", head: true })

      const { count: unreadMessages } = await supabase
        .from("messages")
        .select("*", { count: "exact", head: true })
        .eq("read", false)

      setStats({
        projects: projects || 0,
        posts: posts || 0,
        messages: messages || 0,
        unreadMessages: unreadMessages || 0,
      })
    }

    fetchStats()
  }, [])

  const statCards = [
    { label: "Projects", value: stats.projects, icon: FolderKanban, href: "/dashboard/projects", color: "text-primary" },
    { label: "Blog Posts", value: stats.posts, icon: FileText, href: "/dashboard/blog", color: "text-accent" },
    { label: "Messages", value: stats.messages, icon: MessageSquare, href: "/dashboard/messages", color: "text-secondary" },
    { label: "Unread", value: stats.unreadMessages, icon: Eye, href: "/dashboard/messages?filter=unread", color: "text-red-500" },
  ]

  return (
    <div className="p-6 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold">Dashboard</h1>
          <p className="text-sm text-muted-foreground">Welcome back, Admin</p>
        </div>
        <div className="flex gap-2">
          <Button size="sm" variant="outline" asChild>
            <Link href="/dashboard/projects/new">
              <Plus className="mr-1 h-4 w-4" />
              New Project
            </Link>
          </Button>
          <Button size="sm" variant="default" asChild>
            <Link href="/dashboard/blog/new">
              <Plus className="mr-1 h-4 w-4" />
              New Post
            </Link>
          </Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((stat, i) => {
          const Icon = stat.icon
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Link href={stat.href}>
                <Card className="hover:border-primary/30 transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <Icon className={`h-5 w-5 ${stat.color}`} />
                      <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <p className="mt-4 font-heading text-3xl font-extrabold">{stat.value}</p>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          )
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {[
              { label: "Create New Project", href: "/dashboard/projects/new", icon: FolderKanban },
              { label: "Write Blog Post", href: "/dashboard/blog/new", icon: FileText },
              { label: "View Messages", href: "/dashboard/messages", icon: Mail },
            ].map((action) => {
              const Icon = action.icon
              return (
                <Button
                  key={action.label}
                  variant="outline"
                  className="w-full justify-start"
                  asChild
                >
                  <Link href={action.href}>
                    <Icon className="mr-2 h-4 w-4" />
                    {action.label}
                  </Link>
                </Button>
              )
            })}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { text: "Dashboard is ready", time: "Just now", icon: Clock },
              ].map((item, i) => {
                const Icon = item.icon
                return (
                  <div key={i} className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                      <Icon className="h-4 w-4 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm">{item.text}</p>
                      <p className="text-xs text-muted-foreground">{item.time}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
