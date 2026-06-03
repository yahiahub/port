"use client"

import { Dialog, DialogContent, DialogTitle } from "@/components/ui"
import type { Project } from "@/types"

interface ProjectModalProps {
  project: Project | null
  onClose: () => void
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  if (!project) return null

  return (
    <Dialog open={!!project} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[85vh] overflow-y-auto">
        <DialogTitle>{project.title}</DialogTitle>
        {project.thumbnail && (
          <img src={project.thumbnail} alt={project.title} className="w-full rounded-lg object-cover aspect-video" />
        )}
        <p className="text-muted-foreground">{project.description}</p>
        {project.technologies && project.technologies.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span key={tech} className="rounded-full bg-primary/10 px-3 py-1 text-xs text-primary">{tech}</span>
            ))}
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
