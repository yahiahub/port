import Link from "next/link"
import { Calendar, Clock, ArrowRight } from "lucide-react"
import { Badge } from "@/components/ui"
import { formatDate } from "@/lib/utils"
import type { BlogPost } from "@/types"

interface BlogFeaturedProps {
  post: BlogPost
}

export function BlogFeatured({ post }: BlogFeaturedProps) {
  return (
    <Link href={`/blog/${post.slug}`}>
      <div className="group relative overflow-hidden rounded-xl bg-surface border border-border hover:border-primary/30 transition-all duration-300">
        <div className="grid md:grid-cols-2 gap-0">
          <div className="aspect-video md:aspect-auto relative overflow-hidden bg-surface/50">
            {post.featured_image ? (
              <img src={post.featured_image} alt={post.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
            ) : (
              <div className="flex h-full items-center justify-center">
                <span className="font-heading text-6xl font-bold text-primary/20">{post.title[0]}</span>
              </div>
            )}
          </div>
          <div className="p-6 md:p-8 flex flex-col justify-center">
            <div className="flex items-center gap-3 text-xs text-muted-foreground mb-2">
              <span className="flex items-center gap-1"><Calendar className="h-3 w-3" />{formatDate(post.published_at || post.created_at)}</span>
              <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{post.reading_time} min read</span>
            </div>
            <h3 className="font-heading text-xl font-bold group-hover:text-primary transition-colors">{post.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground line-clamp-3">{post.excerpt}</p>
            {post.tags && post.tags.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-1">
                {post.tags.slice(0, 3).map((t) => (
                  <Badge key={typeof t === "string" ? t : t.id} variant="secondary" className="text-xs px-2 py-0.5">
                    {typeof t === "string" ? t : t.name}
                  </Badge>
                ))}
              </div>
            )}
            <div className="mt-4 flex items-center text-sm text-primary font-medium">
              Read Full Article <ArrowRight className="ml-1 h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>
      </div>
    </Link>
  )
}
