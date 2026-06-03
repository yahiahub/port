import { createServerSupabaseClient } from "@/lib/supabase/server"
import { ProjectGrid, ProjectFilter } from "@/components/portfolio"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Explore robotics, programming, and STEM projects by Mohammed Yahia.",
}

export default async function PortfolioPage() {
  const supabase = await createServerSupabaseClient()

  const { data: projects } = await supabase
    .from("projects")
    .select("*, category:categories(*), tags:project_tags(tag:tags(*))")
    .eq("published", true)
    .order("created_at", { ascending: false })

  const { data: categories } = await supabase
    .from("categories")
    .select("*")
    .eq("type", "project")

  return (
    <div className="pt-20">
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="font-heading text-3xl font-extrabold sm:text-4xl">
              My <span className="text-gradient">Portfolio</span>
            </h1>
            <p className="mt-4 text-muted-foreground">
              Explore my projects in robotics, programming, and STEM education
            </p>
          </div>
          {projects && projects.length > 0 ? (
            <div className="mt-12 space-y-8">
              <ProjectGrid projects={projects} />
            </div>
          ) : (
            <div className="mt-12 text-center text-muted-foreground py-12">
              No projects published yet.
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
