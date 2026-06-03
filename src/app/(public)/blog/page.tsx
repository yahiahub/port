import { createServerSupabaseClient } from "@/lib/supabase/server"
import { BlogGrid, BlogFeatured, BlogFilters } from "@/components/blog"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Blog",
  description: "Read articles about robotics, STEM education, programming, and technology.",
}

export default async function BlogPage() {
  const supabase = await createServerSupabaseClient()

  const { data: posts } = await supabase
    .from("blog_posts")
    .select("*, category:blog_categories(*), tags:blog_post_tags(tag:tags(*)), author:users(*)")
    .eq("published", true)
    .eq("draft", false)
    .order("published_at", { ascending: false })

  const { data: categories } = await supabase
    .from("blog_categories")
    .select("*")
    .order("name")

  const featured = posts?.find((p) => true)
  const remaining = posts?.filter((p) => p.id !== featured?.id) || []

  return (
    <div className="pt-20">
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="font-heading text-3xl font-extrabold sm:text-4xl">
              Latest <span className="text-gradient">Articles</span>
            </h1>
            <p className="mt-4 text-muted-foreground">
              Insights on robotics, STEM education, and technology
            </p>
          </div>

          {posts && posts.length > 0 ? (
            <div className="mt-12 space-y-12">
              {featured && <BlogFeatured post={featured} />}
              <BlogGrid posts={remaining} />
            </div>
          ) : (
            <p className="mt-12 text-center text-muted-foreground py-12">
              No articles published yet. Check back soon!
            </p>
          )}
        </div>
      </section>
    </div>
  )
}
