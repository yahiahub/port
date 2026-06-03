import { createServerSupabaseClient } from "@/lib/supabase/server"
import { notFound } from "next/navigation"
import { ArrowLeft, Calendar, Clock, Eye } from "lucide-react"
import Link from "next/link"
import { Badge, Separator } from "@/components/ui"
import { ShareButtons } from "@/components/blog/share-buttons"
import { TableOfContents } from "@/components/blog/table-of-contents"
import { NewsletterForm } from "@/components/blog/newsletter-form"
import { formatDate } from "@/lib/utils"
import type { Metadata } from "next"

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const supabase = await createServerSupabaseClient()
  const { data } = await supabase.from("blog_posts").select("seo_title, seo_description, title, excerpt, featured_image").eq("slug", slug).single()
  if (!data) return { title: "Post Not Found" }
  return { title: data.seo_title || data.title, description: data.seo_description || data.excerpt, openGraph: data.featured_image ? { images: [data.featured_image] } : undefined }
}

export default async function BlogArticlePage({ params }: Props) {
  const { slug } = await params
  const supabase = await createServerSupabaseClient()
  const { data: post } = await supabase
    .from("blog_posts")
    .select("*, category:blog_categories(*), tags:blog_post_tags(tag:tags(*)), author:users(*)")
    .eq("slug", slug)
    .single()

  if (!post) notFound()

  const tags = post.tags?.map((t: { tag: { id: string; name: string; slug: string } }) => t.tag) || []

  return (
    <div className="pt-20">
      <article className="py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-8 transition-colors">
            <ArrowLeft className="h-4 w-4" /> Back to Blog
          </Link>

          {post.category && (
            <Badge variant="secondary" className="mb-4">{post.category.name}</Badge>
          )}

          <h1 className="font-heading text-3xl font-extrabold sm:text-4xl mb-4">{post.title}</h1>

          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-8">
            {post.author && <span>By {post.author.name}</span>}
            <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" />{formatDate(post.published_at || post.created_at)}</span>
            <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" />{post.reading_time} min read</span>
            <span className="flex items-center gap-1"><Eye className="h-3.5 w-3.5" />{post.view_count} views</span>
          </div>

          {tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-8">
              {tags.map((tag: { id: string; name: string; slug: string }) => (
                <Link key={tag.id} href={`/blog/tag/${tag.slug}`}>
                  <Badge variant="outline" className="hover:bg-surface cursor-pointer">#{tag.name}</Badge>
                </Link>
              ))}
            </div>
          )}

          {post.featured_image && (
            <div className="aspect-video rounded-xl overflow-hidden mb-8">
              <img src={post.featured_image} alt={post.title} className="h-full w-full object-cover" />
            </div>
          )}

          <div className="lg:grid lg:grid-cols-[1fr_200px] lg:gap-8">
            <div className="prose prose-sm dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: post.content }} />
            <aside className="hidden lg:block">
              <div className="sticky top-24">
                <TableOfContents content={post.content} />
              </div>
            </aside>
          </div>

          <Separator className="my-8" />

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
            <ShareButtons title={post.title} />
          </div>

          <div className="rounded-xl bg-surface border border-border p-6">
            <h3 className="font-heading font-bold text-lg mb-2">Stay Updated</h3>
            <p className="text-sm text-muted-foreground mb-4">Get the latest articles on robotics, STEM education, and technology.</p>
            <NewsletterForm />
          </div>
        </div>
      </article>
    </div>
  )
}
