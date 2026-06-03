"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, FolderKanban } from "lucide-react"
import { Button, Badge } from "@/components/ui"
import { SectionReveal } from "@/components/shared/section-reveal"
import { Card, CardContent } from "@/components/ui"

const featuredProjects = [
  {
    title: "Smart Robot Arm",
    tags: ["Arduino", "Robotics", "AI"],
    description: "Arduino-based robotic arm with computer vision and automated control system.",
    color: "from-primary/20 to-accent/10",
  },
  {
    title: "STEM Curriculum Suite",
    tags: ["Education", "Curriculum", "STEM"],
    description: "Comprehensive K-12 STEM curriculum with hands-on projects and assessments.",
    color: "from-accent/20 to-secondary/10",
  },
  {
    title: "Autonomous Drone",
    tags: ["Drone", "IoT", "Programming"],
    description: "DIY autonomous drone with GPS navigation and obstacle avoidance.",
    color: "from-secondary/20 to-primary/10",
  },
]

export function PortfolioSection() {
  return (
    <section id="portfolio" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div>
              <h2 className="font-heading text-3xl font-extrabold sm:text-4xl">
                Featured{" "}
                <span className="text-gradient">Projects</span>
              </h2>
              <p className="mt-2 text-muted-foreground">
                Showcasing innovation in robotics and STEM
              </p>
            </div>
            <Button variant="outline" className="group" asChild>
              <Link href="/portfolio">
                View All Projects
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
        </SectionReveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -5 }}
            >
              <Card className="group cursor-pointer overflow-hidden border-border/50 hover:border-primary/30 transition-all duration-300">
                <div
                  className={`aspect-video w-full bg-gradient-to-br ${project.color} flex items-center justify-center`}
                >
                  <FolderKanban className="h-12 w-12 text-primary/40 group-hover:scale-110 transition-transform duration-300" />
                </div>
                <CardContent className="p-5">
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="default" className="text-[10px] px-2 py-0.5">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <h3 className="font-heading font-bold">{project.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
                    {project.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
