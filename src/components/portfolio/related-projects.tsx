import type { Project } from "@/types"
import { ProjectCard } from "./project-card"

interface RelatedProjectsProps {
  projects: Project[]
}

export function RelatedProjects({ projects }: RelatedProjectsProps) {
  if (!projects.length) return null

  return (
    <section>
      <h2 className="font-heading text-2xl font-bold mb-6">Related Projects</h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </div>
    </section>
  )
}
