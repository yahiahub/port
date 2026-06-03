import Link from "next/link"
import { motion } from "framer-motion"
import { Calendar, Clock, ArrowRight } from "lucide-react"
import { Card, CardContent, Badge } from "@/components/ui"
import { formatDate } from "@/lib/utils"
import type { BlogPost } from "@/types"

interface BlogCardProps {
  post: BlogPost
  index?: number
}

export function BlogCard({ post, index = 0 }: BlogCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      <Link href={`/blog/${post.slug}`}>
        <Card className="group overflow-hidden h-full hover:border-primary/30 transition-all duration-300">
          <div className="aspect-video relative overflow-hidden bg-surface">
            {post.featured_image ? (
              <img
                src={post.featured_image}
                alt={post.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            ) : (
              <div className="flex h-full items-center justify-center">
                <span className="font-heading text-5xl font-bold text-primary/20">{post.title[0]}</span>
              </div>
            )}
          </div>
          <CardContent className="p-5">
            <div className="flex items-center gap-3 text-xs text-muted-foreground mb-2">
              <span className="flex items-center gap-1"><Calendar className="h-3 w-3" />{formatDate(post.published_at || post.created_at)}</span>
              <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{post.reading_time} min read</span>
            </div>
            <h3 className="font-heading font-bold group-hover:text-primary transition-colors line-clamp-2">
              {post.title}
            </h3>
            <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{post.excerpt}</p>
            {post.tags && post.tags.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-1">
                {post.tags.slice(0, 3).map((t) => (
                  <Badge key={typeof t === "string" ? t : t.id} variant="secondary" className="text-[10px] px-1.5 py-0">
                    {typeof t === "string" ? t : t.name}
                  </Badge>
                ))}
              </div>
            )}
            <div className="mt-4 flex items-center text-sm text-primary font-medium">
              Read Article <ArrowRight className="ml-1 h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  )
}
