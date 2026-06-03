import { createServerSupabaseClient } from "@/lib/supabase/server"
import { notFound } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { BlogGrid } from "@/components/blog/blog-grid"
import type { Metadata } from "next"

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const supabase = await createServerSupabaseClient()
  const { data } = await supabase.from("tags").select("name").eq("slug", slug).single()
  if (!data) return { title: "Tag Not Found" }
  return { title: `#${data.name} - Blog` }
}

export default async function BlogTagPage({ params }: Props) {
  const { slug } = await params
  const supabase = await createServerSupabaseClient()

  const { data: tag } = await supabase.from("tags").select("*").eq("slug", slug).single()
  if (!tag) notFound()

  const { data: posts } = await supabase
    .from("blog_posts")
    .select("*, category:blog_categories(*), tags:blog_post_tags!inner(tag:tags(*)), author:users(*)")
    .eq("published", true)
    .eq("draft", false)
    .eq("blog_post_tags.tag_id", tag.id)
    .order("published_at", { ascending: false })

  return (
    <div className="pt-20">
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-8 transition-colors">
            <ArrowLeft className="h-4 w-4" /> Back to Blog
          </Link>
          <h1 className="font-heading text-3xl font-extrabold sm:text-4xl mb-8">#{tag.name}</h1>
          {posts && posts.length > 0 ? (
            <BlogGrid posts={posts} />
          ) : (
            <p className="text-center text-muted-foreground py-12">No articles with this tag yet.</p>
          )}
        </div>
      </section>
    </div>
  )
}
