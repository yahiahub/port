import Link from "next/link"
import { motion } from "framer-motion"
import { ExternalLink, GitFork, ArrowRight } from "lucide-react"
import { Badge, Card, CardContent } from "@/components/ui"
import type { Project } from "@/types"

interface ProjectCardProps {
  project: Project
  index?: number
}

export function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      <Link href={`/portfolio/${project.slug}`}>
        <Card className="group overflow-hidden hover:border-primary/30 transition-all duration-500 h-full">
          <div className="aspect-video relative overflow-hidden bg-surface">
            {project.thumbnail ? (
              <img
                src={project.thumbnail}
                alt={project.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            ) : (
              <div className="flex h-full items-center justify-center text-muted-foreground">
                <span className="font-heading text-4xl font-bold text-primary/20">
                  {project.title[0]}
                </span>
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute bottom-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              {project.github_link && (
                <a
                  href={project.github_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 backdrop-blur text-white hover:bg-white/30"
                  onClick={(e) => e.stopPropagation()}
                >
                  <GitFork className="h-4 w-4" />
                </a>
              )}
              {project.external_link && (
                <a
                  href={project.external_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 backdrop-blur text-white hover:bg-white/30"
                  onClick={(e) => e.stopPropagation()}
                >
                  <ExternalLink className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-2">
              {project.category && (
                <span className="text-xs text-primary font-medium">{project.category.name}</span>
              )}
            </div>
            <h3 className="font-heading font-bold group-hover:text-primary transition-colors line-clamp-1">
              {project.title}
            </h3>
            <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
              {project.description}
            </p>
            {project.technologies && project.technologies.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-1">
                {project.technologies.slice(0, 4).map((tech) => (
                  <Badge key={tech} variant="secondary" className="text-[10px] px-1.5 py-0">
                    {tech}
                  </Badge>
                ))}
                {project.technologies.length > 4 && (
                  <span className="text-[10px] text-muted-foreground self-center ml-1">
                    +{project.technologies.length - 4}
                  </span>
                )}
              </div>
            )}
            <div className="mt-4 flex items-center text-sm text-primary font-medium">
              View Project <ArrowRight className="ml-1 h-3.5 w-3.5" />
            </div>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  )
}
