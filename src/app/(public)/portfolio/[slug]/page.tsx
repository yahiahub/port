import { createServerSupabaseClient } from "@/lib/supabase/server"
import { notFound } from "next/navigation"
import { ArrowLeft, GitFork, ExternalLink, Play, Calendar, Code2 } from "lucide-react"
import Link from "next/link"
import { Badge, Button, Separator } from "@/components/ui"
import { ProjectGallery } from "@/components/portfolio/project-gallery"
import { RelatedProjects } from "@/components/portfolio/related-projects"
import { formatDate } from "@/lib/utils"
import type { Metadata } from "next"

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const supabase = await createServerSupabaseClient()
  const { data } = await supabase.from("projects").select("title, description, thumbnail").eq("slug", slug).single()
  if (!data) return { title: "Project Not Found" }
  return { title: data.title, description: data.description, openGraph: data.thumbnail ? { images: [data.thumbnail] } : undefined }
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params
  const supabase = await createServerSupabaseClient()
  const { data: project } = await supabase
    .from("projects")
    .select("*, category:categories(*), tags:project_tags(tag:tags(*))")
    .eq("slug", slug)
    .single()

  if (!project) notFound()

  const { data: related } = await supabase
    .from("projects")
    .select("*, category:categories(*)")
    .eq("published", true)
    .neq("id", project.id)
    .limit(3)

  return (
    <div className="pt-20">
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Link href="/portfolio" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-8 transition-colors">
            <ArrowLeft className="h-4 w-4" /> Back to Portfolio
          </Link>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 mb-12">
            <div>
              {project.thumbnail && (
                <div className="aspect-video rounded-xl overflow-hidden bg-surface mb-4">
                  <img src={project.thumbnail} alt={project.title} className="h-full w-full object-cover" />
                </div>
              )}
              {project.gallery && project.gallery.length > 0 && <ProjectGallery images={project.gallery} />}
            </div>
            <div>
              <div className="flex items-center gap-2 mb-3">
                {project.category && <Badge variant="secondary">{project.category.name}</Badge>}
                {project.featured && <Badge>Featured</Badge>}
              </div>
              <h1 className="font-heading text-3xl font-extrabold sm:text-4xl mb-4">{project.title}</h1>
              <p className="text-muted-foreground mb-6">{project.description}</p>

              <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
                <span className="flex items-center gap-1"><Calendar className="h-4 w-4" />{formatDate(project.created_at)}</span>
              </div>

              {project.technologies && project.technologies.length > 0 && (
                <div className="mb-6">
                  <h3 className="font-heading font-semibold text-sm mb-2">Technologies Used</h3>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech: string) => (
                      <Badge key={tech} variant="outline">{tech}</Badge>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex flex-wrap gap-3">
                {project.github_link && (
                  <Button variant="outline" asChild>
                    <a href={project.github_link} target="_blank" rel="noopener noreferrer"><Code2 className="mr-2 h-4 w-4" />View Code</a>
                  </Button>
                )}
                {project.external_link && (
                  <Button asChild>
                    <a href={project.external_link} target="_blank" rel="noopener noreferrer"><ExternalLink className="mr-2 h-4 w-4" />Live Demo</a>
                  </Button>
                )}
                {project.video_demo && (
                  <Button variant="secondary" asChild>
                    <a href={project.video_demo} target="_blank" rel="noopener noreferrer"><Play className="mr-2 h-4 w-4" />Watch Demo</a>
                  </Button>
                )}
              </div>
            </div>
          </div>

          {project.content && (
            <>
              <Separator className="my-8" />
              <div className="prose prose-sm dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: project.content }} />
            </>
          )}

          <Separator className="my-8" />

          {related && related.length > 0 && <RelatedProjects projects={related} />}
        </div>
      </section>
    </div>
  )
}
