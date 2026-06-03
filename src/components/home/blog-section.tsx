"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, Calendar, Clock } from "lucide-react"
import { Button, Badge, Card, CardContent } from "@/components/ui"
import { SectionReveal } from "@/components/shared/section-reveal"

const recentPosts = [
  {
    title: "Getting Started with Arduino: A Beginner's Guide",
    excerpt: "Learn the fundamentals of Arduino programming and start building your first robotics project.",
    category: "Robotics",
    readTime: "8 min read",
    date: "Jan 15, 2026",
    color: "from-primary/20 to-accent/10",
  },
  {
    title: "Why STEM Education Matters in the 21st Century",
    excerpt: "Exploring the critical role of STEM education in preparing students for future careers.",
    category: "Education",
    readTime: "6 min read",
    date: "Jan 10, 2026",
    color: "from-accent/20 to-secondary/10",
  },
  {
    title: "Building a Robot Arm with Computer Vision",
    excerpt: "Step-by-step guide to building an AI-powered robot arm using Arduino and Python.",
    category: "AI & Robotics",
    readTime: "12 min read",
    date: "Dec 28, 2025",
    color: "from-secondary/20 to-primary/10",
  },
]

export function BlogSection() {
  return (
    <section id="blog" className="relative py-24 sm:py-32 bg-surface/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div>
              <h2 className="font-heading text-3xl font-extrabold sm:text-4xl">
                Latest from the{" "}
                <span className="text-gradient">Blog</span>
              </h2>
              <p className="mt-2 text-muted-foreground">
                Insights on robotics, STEM education, and technology
              </p>
            </div>
            <Button variant="outline" className="group" asChild>
              <Link href="/blog">
                Read All Articles
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
        </SectionReveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {recentPosts.map((post, i) => (
            <motion.div
              key={post.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -5 }}
            >
              <Card className="group cursor-pointer overflow-hidden border-border/50 hover:border-primary/30 transition-all duration-300 h-full">
                <div
                  className={`aspect-[16/9] w-full bg-gradient-to-br ${post.color} flex items-center justify-center`}
                >
                  <div className="text-center p-4">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/20">
                      <span className="font-heading text-xl font-bold text-primary">MY</span>
                    </div>
                  </div>
                </div>
                <CardContent className="p-5">
                  <div className="mb-3 flex items-center justify-between">
                    <Badge variant="secondary" className="text-[10px] px-2 py-0.5">
                      {post.category}
                    </Badge>
                    <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
                      <Calendar className="h-3 w-3" />
                      {post.date}
                    </div>
                  </div>
                  <h3 className="font-heading font-bold line-clamp-2 group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
                    {post.excerpt}
                  </p>
                  <div className="mt-3 flex items-center text-xs text-muted-foreground">
                    <Clock className="mr-1 h-3 w-3" />
                    {post.readTime}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
